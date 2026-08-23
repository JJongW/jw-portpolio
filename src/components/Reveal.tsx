import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

const DELAYS = { 0: 0, 1: 0.05, 2: 0.1, 3: 0.15 } as const;

export default function Reveal({
  children,
  delay = 0,
  as: Component = "div",
  className,
}: {
  children: ReactNode;
  delay?: 0 | 1 | 2 | 3;
  as?: keyof typeof motion;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const MotionComponent = motion[Component] as typeof motion.div;

  if (reduceMotion) {
    const Plain = Component as unknown as "div";
    return <Plain className={className}>{children}</Plain>;
  }

  return (
    <MotionComponent
      className={className}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px", amount: 0.15 }}
      transition={{ duration: 0.3, delay: DELAYS[delay], ease: [0.03, 0.4, 0.1, 1] }}
    >
      {children}
    </MotionComponent>
  );
}
