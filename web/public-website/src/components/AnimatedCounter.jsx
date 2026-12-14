import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

export default function AnimatedCounter({
  value = 0,
  suffix = "",
  duration = 1500,
}) {
  const ref = useRef(null);

  const isInView = useInView(ref, {
    once: true,
  });

  const reducedMotion = useReducedMotion();

  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    if (reducedMotion) {
      setCount(value);
      return;
    }

    let frame;
    let startTime;

    function animate(timestamp) {
      if (!startTime) {
        startTime = timestamp;
      }

      const progress = Math.min(
        (timestamp - startTime) / duration,
        1
      );

      const easedProgress =
        1 - Math.pow(1 - progress, 3);

      setCount(
        Math.floor(easedProgress * value)
      );

      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      }
    }

    frame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frame);
  }, [isInView, value, duration, reducedMotion]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}
