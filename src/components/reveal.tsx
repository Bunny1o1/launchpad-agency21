"use client";

import { motion } from "framer-motion";

const fade = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: "easeOut" as const },
  }),
};

/**
 * Fades its children in when they scroll into view.
 * Lets a page stay a Server Component: only this small wrapper ships as client JS.
 * Use it for below-the-fold content only. Hero text should render without it,
 * so the largest paint does not wait for JavaScript.
 */
export function Reveal({
  children,
  className,
  custom = 0,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  custom?: number;
  id?: string;
}) {
  return (
    <motion.div
      id={id}
      className={className}
      variants={fade}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      custom={custom}
    >
      {children}
    </motion.div>
  );
}
