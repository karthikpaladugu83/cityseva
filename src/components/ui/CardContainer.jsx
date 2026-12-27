// Adapted from Aceternity UI CardContainer, ui.aceternity.com/components/3d-card
import { useRef } from "react";
import { useReducedMotion } from "motion/react";
export function CardContainer({ children, index }) {
  const containerRef = useRef(null);
  const reduced = useReducedMotion();
  function handleMouseMove(e) {
    const node = containerRef.current;
    if (!node || reduced || e.pointerType === "touch") return;
    const { left, top, width, height } = node.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;
    node.style.setProperty("--yaw", x * 22 + "deg");
    node.style.setProperty("--pitch", -y * 20 + "deg");
    node.style.setProperty(
      "--spot",
      50 + x * 100 + "% " + (50 + y * 100) + "%",
    );
  }
  function reset() {
    const node = containerRef.current;
    if (node)
      for (const key of ["--yaw", "--pitch", "--spot"])
        node.style.removeProperty(key);
  }
  return (
    <div
      ref={containerRef}
      className="tilt"
      style={{ animationDelay: index * 85 + "ms" }}
      onPointerMove={handleMouseMove}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      {children}
    </div>
  );
}
