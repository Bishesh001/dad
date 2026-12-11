"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useInView } from "framer-motion";

const WheatCanvas = dynamic(() => import("./WheatCanvas"), { ssr: false });

/** Still frame of the 3D wheat field; the live scene loads over it as the visitor scrolls near. */
export function WheatField() {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { once: true, margin: "600px" });
  return (
    <div ref={ref} aria-hidden className="absolute inset-0 bg-cream">
      <Image src="/images/wheat-field.jpg" alt="" fill sizes="100vw" className="object-cover" />
      {near && <WheatCanvas />}
    </div>
  );
}
