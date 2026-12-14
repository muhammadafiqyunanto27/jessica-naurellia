import { useRef, type CSSProperties } from "react";
import { useInView } from "framer-motion";

interface WildflowerSprigProps {
  variant?: "rose" | "blush" | "ivory";
  size?: number;
  flip?: boolean;
  immediate?: boolean;
  swayDuration?: number;
  swayDelay?: number;
  className?: string;
}

const PALETTES = {
  rose: {
    stem: "#9A6978",
    leaf: "#D3A9B7",
    petal: "#E7B4C5",
    petalInner: "#DF9FB5",
    core: "#A6536E",
  },
  blush: {
    stem: "#A77B89",
    leaf: "#E1C1CC",
    petal: "#F1CFD9",
    petalInner: "#E8B6C7",
    core: "#B86B82",
  },
  ivory: {
    stem: "#AC8592",
    leaf: "#E6D2D8",
    petal: "#F8ECF0",
    petalInner: "#EED5DE",
    core: "#C27D93",
  },
};

/**
 * Second botanical species: slender S-curved wildflower sprig with twin 5-petal cosmos blossoms and narrow leaves.
 */
export function WildflowerSprig({
  variant = "blush",
  size = 136,
  flip = false,
  immediate = false,
  swayDuration = 9.4,
  swayDelay = 2.3,
  className = "",
}: WildflowerSprigProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.16 });
  const shouldBloom = immediate || inView;

  const palette = PALETTES[variant];

  const petalStyle = (
    delay: string,
    startRot: string,
    breatheDuration: string,
    breatheRot: string
  ): CSSProperties =>
    ({
      "--petal-delay": delay,
      "--petal-start-rot": startRot,
      "--breathe-duration": breatheDuration,
      "--breathe-rot": breatheRot,
    }) as CSSProperties;

  const svgStyle = {
    "--sway-duration": `${swayDuration}s`,
    "--sway-delay": `${swayDelay}s`,
  } as CSSProperties;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      style={{
        width: size,
        height: Math.round(size * 1.5),
        transform: flip ? "scaleX(-1)" : undefined,
      }}
    >
      <svg
        viewBox="0 0 160 240"
        fill="none"
        style={svgStyle}
        className={`bloom-flower h-full w-full ${
          shouldBloom ? "is-blooming" : ""
        }`}
      >
        {/* Slender S-curved main stem */}
        <path
          d="M78 234C70 192 86 140 76 74"
          stroke={palette.stem}
          strokeWidth="1.35"
          strokeLinecap="round"
          className="bloom-stem"
        />

        {/* Upper side blossom stem */}
        <path
          d="M78 148C98 134 114 114 122 92"
          stroke={palette.stem}
          strokeOpacity="0.82"
          strokeWidth="1.1"
          strokeLinecap="round"
          className="bloom-bud-stem"
        />

        {/* Lower narrow lanceolate leaf */}
        <path
          d="M75 186C54 176 40 161 36 146C53 151 67 166 75 186Z"
          fill={palette.leaf}
          fillOpacity="0.46"
          stroke={palette.stem}
          strokeOpacity="0.48"
          strokeWidth="0.9"
          className="bloom-leaf-low"
        />

        {/* Mid narrow leaf */}
        <path
          d="M79 160C96 154 112 146 122 135C105 137 90 146 79 160Z"
          fill={palette.leaf}
          fillOpacity="0.44"
          stroke={palette.stem}
          strokeOpacity="0.46"
          strokeWidth="0.9"
          className="bloom-leaf-right"
        />

        {/* Upper left leaf */}
        <path
          d="M76 122C58 112 48 98 48 84C62 92 71 106 76 122Z"
          fill={palette.leaf}
          fillOpacity="0.45"
          stroke={palette.stem}
          strokeOpacity="0.46"
          strokeWidth="0.9"
          className="bloom-leaf-left"
        />

        {/* Top 5-petal Cosmos Blossom */}
        <g transform="translate(76 62)">
          {[0, 72, 144, 216, 288].map((deg, idx) => (
            <g key={deg} transform={`rotate(${deg})`}>
              <path
                d="M0 0C-9 -12 -10 -28 0 -34C10 -28 9 -12 0 0Z"
                fill={idx % 2 === 0 ? palette.petal : palette.petalInner}
                fillOpacity="0.82"
                stroke={palette.stem}
                strokeOpacity="0.38"
                strokeWidth="0.85"
                className="bloom-petal"
                style={petalStyle(
                  `${0.95 + idx * 0.08}s`,
                  "-14deg",
                  `${6.8 + idx * 0.5}s`,
                  idx % 2 === 0 ? "1.6deg" : "-1.4deg"
                )}
              />
            </g>
          ))}
          <circle
            cx="0"
            cy="0"
            r="4.5"
            fill={palette.core}
            fillOpacity="0.72"
            className="bloom-petal"
            style={petalStyle("1.42s", "0deg", "7.4s", "1deg")}
          />
        </g>

        {/* Secondary Side 5-petal Cosmos Blossom */}
        <g transform="translate(122 86) scale(0.72)">
          {[18, 90, 162, 234, 306].map((deg, idx) => (
            <g key={deg} transform={`rotate(${deg})`}>
              <path
                d="M0 0C-9 -12 -10 -28 0 -34C10 -28 9 -12 0 0Z"
                fill={idx % 2 === 0 ? palette.petalInner : palette.petal}
                fillOpacity="0.8"
                stroke={palette.stem}
                strokeOpacity="0.38"
                strokeWidth="0.85"
                className="bloom-petal"
                style={petalStyle(
                  `${1.15 + idx * 0.07}s`,
                  "14deg",
                  `${7.2 + idx * 0.4}s`,
                  idx % 2 === 0 ? "-1.5deg" : "1.5deg"
                )}
              />
            </g>
          ))}
          <circle
            cx="0"
            cy="0"
            r="4.5"
            fill={palette.core}
            fillOpacity="0.7"
            className="bloom-petal"
            style={petalStyle("1.52s", "0deg", "8s", "-1deg")}
          />
        </g>
      </svg>
    </div>
  );
}
