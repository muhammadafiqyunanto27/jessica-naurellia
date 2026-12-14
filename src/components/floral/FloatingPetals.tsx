import type { CSSProperties } from "react";
import { useReducedMotion } from "framer-motion";

interface PetalSpec {
  id: number;
  left: string;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
  direction: "left" | "right";
  color: string;
  plane: "near" | "far";
  shape: "rose" | "sakura";
}

const PETALS: PetalSpec[] = [
  // Near-field larger petals (varied teardrop rose & notched sakura shapes)
  { id: 1, left: "6%", size: 25, duration: 15, delay: 0, opacity: 0.48, direction: "right", color: "#E6B6C6", plane: "near", shape: "rose" },
  { id: 2, left: "86%", size: 27, duration: 14, delay: 2.1, opacity: 0.5, direction: "left", color: "#DF9FB4", plane: "near", shape: "sakura" },
  { id: 3, left: "39%", size: 22, duration: 16.5, delay: 4.4, opacity: 0.44, direction: "right", color: "#EAC3D0", plane: "near", shape: "sakura" },
  { id: 4, left: "71%", size: 23, duration: 15.2, delay: 6.9, opacity: 0.46, direction: "left", color: "#E6B6C6", plane: "near", shape: "rose" },
  { id: 5, left: "16%", size: 20, duration: 17, delay: 9.2, opacity: 0.4, direction: "right", color: "#DF9FB4", plane: "near", shape: "sakura" },
  // Background smaller petals for atmospheric depth
  { id: 6, left: "24%", size: 14, duration: 21, delay: 1.4, opacity: 0.28, direction: "left", color: "#F1D6DF", plane: "far", shape: "rose" },
  { id: 7, left: "58%", size: 13, duration: 23.5, delay: 3.7, opacity: 0.25, direction: "right", color: "#EAC5D0", plane: "far", shape: "sakura" },
  { id: 8, left: "93%", size: 15, duration: 22, delay: 5.9, opacity: 0.28, direction: "left", color: "#F1D6DF", plane: "far", shape: "rose" },
  { id: 9, left: "48%", size: 12, duration: 24.5, delay: 8.1, opacity: 0.22, direction: "left", color: "#E8C3CF", plane: "far", shape: "sakura" },
];

interface FloatingPetalsProps {
  count?: number;
  className?: string;
}

/**
 * Depth-layered falling petals (teardrop rose & notched sakura shapes) kept subtly behind editorial content.
 */
export function FloatingPetals({
  count = 9,
  className = "",
}: FloatingPetalsProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return null;
  }

  const activePetals = PETALS.slice(0, count);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {activePetals.map((petal) => {
        const style: CSSProperties & Record<string, string | number> = {
          left: petal.left,
          top: "-34px",
          width: `${petal.size}px`,
          height: `${Math.round(petal.size * 1.28)}px`,
          animationDuration: `${petal.duration}s`,
          animationDelay: `${petal.delay}s`,
          "--petal-opacity": petal.opacity,
        };

        return (
          <svg
            key={petal.id}
            viewBox="0 0 28 36"
            fill="none"
            style={style}
            className={`floral-petal absolute ${
              petal.direction === "left"
                ? "floral-petal--left"
                : "floral-petal--right"
            } ${petal.plane === "far" ? "blur-[0.5px]" : ""}`}
          >
            {petal.shape === "sakura" ? (
              <path
                d="M14 6.5C11.2 2.2 6.8 1.5 5.2 4.8C3.2 9.2 4.6 19.5 11.4 31.2C12.8 33.6 15.2 33.6 16.6 31.2C23.4 19.5 24.8 9.2 22.8 4.8C21.2 1.5 16.8 2.2 14 6.5Z"
                fill={petal.color}
                fillOpacity="0.9"
              />
            ) : (
              <path
                d="M14 1.5C21 7.5 26 16.5 23.2 25.5C21 31.8 16.5 34.5 14 34.5C11.5 34.5 7 31.8 4.8 25.5C2 16.5 7 7.5 14 1.5Z"
                fill={petal.color}
                fillOpacity="0.92"
              />
            )}
            <path
              d="M14 7.5C14.4 14 14.1 22 14 30"
              stroke="#B46D83"
              strokeOpacity="0.3"
              strokeWidth="0.75"
              strokeLinecap="round"
            />
          </svg>
        );
      })}
    </div>
  );
}
