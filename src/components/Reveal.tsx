import { motion, useReducedMotion } from "framer-motion";
import type { CSSProperties, ReactNode } from "react";

const DELAYS = { 0: 0, 1: 0.05, 2: 0.1, 3: 0.15 } as const;

/** Shared whileInView animation config, exported so components that need a
 * `motion.create(CustomComponent)` (e.g. router `Link`, which isn't a plain
 * HTML tag and can't go through `Reveal`'s `as` prop) can reuse the exact
 * same reveal timing instead of re-deriving it. */
export function revealMotionProps(delay: 0 | 1 | 2 | 3 = 0) {
  return {
    initial: { opacity: 0, y: 14 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -8% 0px", amount: 0.15 },
    transition: {
      duration: 0.3,
      delay: DELAYS[delay],
      ease: [0.03, 0.4, 0.1, 1],
    },
  } as const;
}

export default function Reveal({
  children,
  delay = 0,
  as: Component = "div",
  className,
  style,
}: {
  children: ReactNode;
  delay?: 0 | 1 | 2 | 3;
  as?: keyof typeof motion;
  className?: string;
  style?: CSSProperties;
}) {
  const reduceMotion = useReducedMotion();
  const MotionComponent = motion[Component] as typeof motion.div;

  if (reduceMotion) {
    const Plain = Component as unknown as "div";
    return (
      <Plain className={className} style={style}>
        {children}
      </Plain>
    );
  }

  return (
    <MotionComponent
      className={className}
      style={style}
      {...revealMotionProps(delay)}
    >
      {children}
    </MotionComponent>
  );
}
