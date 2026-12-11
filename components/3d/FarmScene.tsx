"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

// Seeded so the field grows the same way on every visit (and matches the poster image).
function random(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** One wheat stalk about 1.25 units tall: stem, leaves, kernels and awns in a single vertex-coloured geometry. */
function wheatGeometry() {
  const pos: number[] = [], nor: number[] = [], col: number[] = [];
  const a = new THREE.Vector3(), b = new THREE.Vector3(), n = new THREE.Vector3();
  const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
  // With `center`, normals point away from it so a kernel shades as a rounded grain, not flat facets.
  const tri = (p: THREE.Vector3, q: THREE.Vector3, r: THREE.Vector3, cs: THREE.Color[], center?: THREE.Vector3) => {
    n.crossVectors(a.subVectors(q, p), b.subVectors(r, p)).normalize();
    [p, q, r].forEach((w, i) => {
      if (center) n.subVectors(w, center).normalize();
      pos.push(w.x, w.y, w.z);
      nor.push(n.x, n.y, n.z);
      col.push(cs[i].r, cs[i].g, cs[i].b);
    });
  };
  const [base, straw, tip, grain, leaf] = ["#5d5a24", "#b98a35", "#f6dc9a", "#cf9638", "#8f8339"].map((c) => new THREE.Color(c));

  tri(v(-0.011, 0, 0), v(0.011, 0, 0), v(0, 0.95, 0), [base, base, straw]);
  tri(v(0, 0, -0.011), v(0, 0, 0.011), v(0, 0.95, 0), [base, base, straw]);
  tri(v(0, 0.28, 0), v(0.012, 0.31, 0.006), v(0.22, 0.6, 0.05), [leaf, leaf, straw]);
  tri(v(0, 0.45, 0), v(-0.01, 0.48, 0.006), v(-0.18, 0.7, -0.06), [leaf, leaf, straw]);

  for (let row = 0; row < 11; row++) {
    const y = 0.84 + row * 0.036;
    const fat = 0.021 * Math.sin(((row + 1.8) / 13) * Math.PI) + 0.004;
    for (let k = 0; k < 3; k++) {
      const ang = (k / 3) * Math.PI * 2 + row * 1.05;
      const ox = Math.cos(ang), oz = Math.sin(ang);
      const cx = ox * fat * 0.85, cz = oz * fat * 0.85;
      const top = v(ox * fat * 1.7, y + 0.062, oz * fat * 1.7), bottom = v(0, y - 0.024, 0), center = v(cx * 0.6, y + 0.012, cz * 0.6);
      const ring = [
        v(cx + ox * fat * 0.7, y, cz + oz * fat * 0.7),
        v(cx - oz * fat * 0.65, y, cz + ox * fat * 0.65),
        v(cx + oz * fat * 0.65, y, cz - ox * fat * 0.65),
      ];
      for (let i = 0; i < 3; i++) {
        const q = ring[i], r = ring[(i + 1) % 3];
        tri(q, r, top, [grain, grain, tip], center);
        tri(r, q, bottom, [grain, grain, base], center);
      }
      if (row > 2 && k !== row % 3) {
        const spread = 0.05 + row * 0.004;
        tri(v(top.x - 0.0022, top.y, top.z), v(top.x + 0.0022, top.y, top.z), v(ox * spread, y + 0.26, oz * spread), [grain, grain, tip]);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  return g;
}

const wheatVertex = /* glsl */ `
  uniform float uTime;
  varying vec3 vNorm, vCol; varying float vDist, vH;
  void main() {
    vec4 wp = instanceMatrix * vec4(position, 1.0);
    float h = position.y;
    float wind = sin(uTime * 1.1 + wp.x * 0.45 + wp.z * 0.35) * 0.6 + sin(uTime * 2.4 + wp.x * 1.8 - wp.z) * 0.22;
    wp.x += (wind * 0.13 + 0.09) * h * h;
    wp.z += wind * 0.05 * h * h;
    wp.y -= abs(wind) * 0.025 * h * h;
    vec4 mv = modelViewMatrix * wp;
    vNorm = normalize(mat3(instanceMatrix) * normal);
    vCol = color.rgb * instanceColor; vDist = -mv.z; vH = h;
    gl_Position = projectionMatrix * mv;
  }`;

const wheatFragment = /* glsl */ `
  uniform vec3 uFog;
  varying vec3 vNorm, vCol; varying float vDist, vH;
  void main() {
    vec3 sun = normalize(vec3(0.55, 0.5, -0.65));
    float d = abs(dot(normalize(vNorm), sun));
    vec3 c = vCol * (0.55 + 0.75 * d) * mix(0.22, 1.1, smoothstep(0.1, 1.05, vH));
    c += vec3(1.0, 0.78, 0.35) * 0.16 * pow(d, 3.0) * smoothstep(0.7, 1.2, vH);
    gl_FragColor = vec4(mix(c, uFog, smoothstep(3.0, 32.0, vDist) * 0.85), 1.0);
    #include <colorspace_fragment>
  }`;

const skyVertex = /* glsl */ `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.9999, 1.0); }`;

const skyFragment = /* glsl */ `
  varying vec2 vUv; uniform float uAspect; uniform vec3 uFog;
  vec3 lin(float r, float g, float b) { return pow(vec3(r, g, b), vec3(2.2)); }
  void main() {
    vec3 c = mix(lin(0.97, 0.95, 0.88), lin(0.83, 0.89, 0.86), smoothstep(0.62, 1.0, vUv.y));
    c = mix(uFog, c, smoothstep(0.34, 0.66, vUv.y));
    float r = length(vec2((vUv.x - 0.79) * uAspect, vUv.y - 0.53));
    c = mix(c, lin(1.0, 0.86, 0.52), 0.85 * exp(-r * 3.4));
    c = mix(c, lin(1.0, 0.98, 0.9), smoothstep(0.064, 0.058, r));
    gl_FragColor = vec4(min(c, 1.0), 1.0);
    #include <colorspace_fragment>
  }`;

const groundVertex = /* glsl */ `
  varying vec2 vUv; varying float vDist;
  void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.0); vDist = -mv.z; gl_Position = projectionMatrix * mv; }`;

const groundFragment = /* glsl */ `
  varying vec2 vUv; varying float vDist; uniform vec3 uFog;
  void main() {
    float rows = sin(vUv.x * 900.0) * 0.5 + 0.5;
    vec3 c = mix(vec3(0.22, 0.15, 0.04), vec3(0.42, 0.28, 0.07), rows * 0.5);
    c = mix(c, vec3(0.72, 0.46, 0.12), smoothstep(6.0, 20.0, vDist));
    gl_FragColor = vec4(mix(c, uFog, smoothstep(8.0, 60.0, vDist) * 0.85), 1.0);
    #include <colorspace_fragment>
  }`;

const moteVertex = /* glsl */ `
  uniform float uTime; attribute float seed; varying float vA;
  void main() {
    vec3 p = position;
    p.y += mod(seed * 3.0 + uTime * 0.09, 3.0);
    p.x += sin(uTime * 0.3 + seed * 20.0) * 0.4;
    vA = smoothstep(0.4, 1.0, p.y) * smoothstep(3.4, 1.8, p.y);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = 34.0 / -mv.z;
    gl_Position = projectionMatrix * mv;
  }`;

const moteFragment = /* glsl */ `
  varying float vA;
  void main() {
    gl_FragColor = vec4(1.0, 0.93, 0.68, smoothstep(0.5, 0.0, length(gl_PointCoord - 0.5)) * vA * 0.75);
    #include <colorspace_fragment>
  }`;

function ridgeGeometry(seed: number, height: number) {
  const shape = new THREE.Shape().moveTo(-90, -4);
  for (let x = -90; x <= 90; x += 1.5)
    shape.lineTo(x, height * (0.55 + 0.28 * Math.sin(x * 0.07 + seed) + 0.14 * Math.sin(x * 0.19 + seed * 2.3) + 0.05 * Math.sin(x * 0.53 + seed)));
  shape.lineTo(90, -4);
  return new THREE.ShapeGeometry(shape);
}

function buildField(count: number) {
  const uniforms = { uTime: { value: 0 }, uFog: { value: new THREE.Color("#f2dfab") }, uAspect: { value: 1.6 } };
  const rand = random(7);

  const wheat = new THREE.InstancedMesh(
    wheatGeometry(),
    new THREE.ShaderMaterial({ uniforms, vertexShader: wheatVertex, fragmentShader: wheatFragment, vertexColors: true, side: THREE.DoubleSide }),
    count,
  );
  wheat.frustumCulled = false;
  const o = new THREE.Object3D(), tint = new THREE.Color();
  for (let i = 0; i < count; i++) {
    // Log-spaced depth keeps on-screen density even from foreground to horizon.
    const d = 2.3 * Math.exp(rand() * Math.log(34 / 2.3));
    o.position.set((rand() - 0.5) * (d * 1.75 + 1.4), 0, 8 - d);
    o.rotation.set((rand() - 0.5) * 0.18, rand() * Math.PI * 2, (rand() - 0.5) * 0.22);
    o.scale.setScalar(0.86 + rand() * 0.34);
    o.updateMatrix();
    wheat.setMatrixAt(i, o.matrix);
    wheat.setColorAt(i, tint.setHSL(0.105 + rand() * 0.035, 0.25 + rand() * 0.3, 0.74 + rand() * 0.2));
  }

  const motePos: number[] = [], moteSeed: number[] = [];
  for (let i = 0; i < 70; i++) {
    motePos.push((rand() - 0.3) * 9, 0.4, 5 - rand() * 8);
    moteSeed.push(rand());
  }
  const moteGeometry = new THREE.BufferGeometry();
  moteGeometry.setAttribute("position", new THREE.Float32BufferAttribute(motePos, 3));
  moteGeometry.setAttribute("seed", new THREE.Float32BufferAttribute(moteSeed, 1));
  const motes = new THREE.Points(
    moteGeometry,
    new THREE.ShaderMaterial({ uniforms, vertexShader: moteVertex, fragmentShader: moteFragment, transparent: true, depthWrite: false }),
  );
  motes.frustumCulled = false;

  const sky = new THREE.Mesh(
    new THREE.PlaneGeometry(2, 2),
    new THREE.ShaderMaterial({ uniforms, vertexShader: skyVertex, fragmentShader: skyFragment, depthWrite: false }),
  );
  sky.frustumCulled = false;
  sky.renderOrder = -1;

  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(200, 100, 1, 40),
    new THREE.ShaderMaterial({ uniforms, vertexShader: groundVertex, fragmentShader: groundFragment }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.z = -38;

  const ridges = ([[3, 6.2, -92, "#dfdcb4"], [1.2, 4.4, -78, "#cdcf9f"], [5, 2.6, -62, "#b4bc86"]] as const).map(([seed, height, z, color]) => {
    const mesh = new THREE.Mesh(ridgeGeometry(seed, height), new THREE.MeshBasicMaterial({ color }));
    mesh.position.z = z;
    return mesh;
  });

  return { uniforms, objects: [sky, ...ridges, ground, wheat, motes] };
}

type Props = { count: number; animate: boolean; pointer: React.RefObject<{ x: number; y: number }> };

export function FarmScene({ count, animate, pointer }: Props) {
  const { uniforms, objects } = useMemo(() => buildField(count), [count]);
  const drift = useRef(new THREE.Vector2());

  useFrame(({ camera, size }, delta) => {
    uniforms.uAspect.value = size.width / size.height;
    if (animate) {
      uniforms.uTime.value += Math.min(delta, 0.05);
      drift.current.lerp(pointer.current, 1 - Math.exp(-delta * 2));
    }
    camera.position.set(drift.current.x * 0.4, 1.46 - drift.current.y * 0.08, 8);
    camera.rotation.set(0.075, -drift.current.x * 0.025, 0);
  });

  return objects.map((o) => <primitive key={o.uuid} object={o} />);
}
