"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

export function Banner() {
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], still ? ["0%", "0%"] : ["-7%", "7%"]);

  return (
    <section ref={ref} className="relative flex min-h-[38rem] items-end overflow-hidden bg-forest lg:min-h-[46rem] lg:items-center">
      <motion.div style={{ y }} className="absolute inset-x-0 -inset-y-[9%]">
        <Image src="/images/paddy.jpg" alt="A hand holding a heavy bunch of ripe paddy over the field it was cut from" fill sizes="100vw" className="object-cover object-[28%_50%] lg:object-[0%_50%]" />
      </motion.div>
      <div aria-hidden className="absolute inset-0 bg-linear-to-t from-forest via-forest/75 to-transparent to-75% lg:bg-linear-to-l lg:via-forest/65 lg:via-45% lg:to-80%" />
      <div className="wrap relative grid py-16 lg:grid-cols-2">
        <div className="lg:col-start-2">
          <h2 className="text-[clamp(2.75rem,5.6vw,5rem)]! text-ivory!">Good Business Begins at the Source.</h2>
          <p className="mt-5 text-xl text-ivory">Let&apos;s build a dependable supply connection.</p>
          <Link href="/#contact" className="btn btn-gold mt-8">Discuss Your Requirements <ArrowRight size={18} aria-hidden /></Link>
        </div>
      </div>
    </section>
  );
}
