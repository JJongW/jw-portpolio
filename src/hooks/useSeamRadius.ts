import { useScroll, useVelocity, useSpring, useTransform } from "framer-motion";

const DEFAULT_MAX_RADIUS = 48;

export function useSeamRadius(maxRadius: number = DEFAULT_MAX_RADIUS) {
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const springVelocity = useSpring(velocity, { stiffness: 300, damping: 40 });
  const radius = useTransform(springVelocity, (v) =>
    Math.min(maxRadius, Math.abs(v) * 0.12),
  );
  return useTransform(radius, (r) => `0 0 ${r.toFixed(1)}px ${r.toFixed(1)}px`);
}
