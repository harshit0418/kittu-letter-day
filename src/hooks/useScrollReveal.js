import { useReducedMotion } from "framer-motion";

export function useScrollReveal() {
  const reduced = useReducedMotion();
  return reduced
    ? {}
    : {
        initial: { opacity: 0, y: 14 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.12 },
        transition: { duration: 0.45 },
      };
}
