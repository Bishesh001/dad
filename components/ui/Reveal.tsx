"use client";

import { motion, useReducedMotion } from "framer-motion";

type Props = { children: React.ReactNode; className?: string; delay?: number; mask?: boolean };

/** Scroll reveal. `mask` unveils an image from the bottom up; otherwise content lifts into place. */
export function Reveal({ children, className, delay = 0, mask }: Props) {
  const still = useReducedMotion();
  const hide = mask ? { clipPath: "inset(100% 0% 0% 0%)" } : { opacity: 0, y: 26 };
  const show = mask ? { clipPath: "inset(0% 0% 0% 0%)" } : { opacity: 1, y: 0 };
  // The outer element is observed; clipping it directly would stop it ever intersecting.
  return (
    <motion.div className={className} initial="hide" whileInView="show" viewport={{ once: true, amount: 0.15 }}>
      <motion.div
        data-reveal
        className="h-full"
        variants={{ hide, show }}
        transition={{ duration: still ? 0 : mask ? 1.3 : 0.9, delay: still ? 0 : delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
