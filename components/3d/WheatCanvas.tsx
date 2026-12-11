"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { useReducedMotion } from "framer-motion";
import { FarmScene } from "./FarmScene";

function hasWebGL() {
  try {
    return !!document.createElement("canvas").getContext("webgl2");
  } catch {
    return false;
  }
}

export default function WheatCanvas() {
  const box = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const [supported] = useState(hasWebGL);
  const [small] = useState(() => window.innerWidth < 768);
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);
  const still = useReducedMotion() ?? false;

  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer.current = { x: (e.clientX / window.innerWidth) * 2 - 1, y: (e.clientY / window.innerHeight) * 2 - 1 };
    };
    const seen = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    if (box.current) seen.observe(box.current);
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      seen.disconnect();
      window.removeEventListener("pointermove", move);
    };
  }, []);

  if (!supported) return null;

  return (
    <div ref={box} className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}>
      <Canvas
        flat
        dpr={[1, 1.5]}
        camera={{ fov: 40, near: 0.1, far: 130 }}
        gl={{ powerPreference: "high-performance" }}
        frameloop={still ? "demand" : visible ? "always" : "never"}
        onCreated={() => setReady(true)}
      >
        <FarmScene count={small ? 1100 : 2600} animate={!still} pointer={pointer} />
      </Canvas>
    </div>
  );
}
