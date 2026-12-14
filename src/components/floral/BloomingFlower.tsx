import { useRef, type CSSProperties } from "react";
import { useInView } from "framer-motion";

interface BloomingFlowerProps {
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
    outerPetal: "#EAC0CE",
    midPetal: "#DF9FB5",
    innerPetal: "#CE829B",
    budPetal: "#E5B4C4",
    core: "#A6536E",
  },
  blush: {
    stem: "#A77B89",
    leaf: "#E1C1CC",
    outerPetal: "#F3D6E0",
    midPetal: "#EAB9C9",
    innerPetal: "#DB9AB0",
    budPetal: "#EFC8D5",
    core: "#B86B82",
  },
  ivory: {
    stem: "#AC8592",
    leaf: "#E6D2D8",
    outerPetal: "#FAF0F3",
    midPetal: "#F2DCE3",
    innerPetal: "#E4BFCF",
    budPetal: "#F4E2E8",
    core: "#C27D93",
  },
};

/**
 * Enlarged fine-art botanical blossom that unfolds organically from stem and leaves to layered petals.
 */
export function BloomingFlower({
  variant = "rose",
  size = 195,
  flip = false,
  immediate = false,
  swayDuration = 8.8,
  swayDelay = 2.1,
  className = "",
}: BloomingFlowerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, amount: 0.16 });
  const shouldBloom = immediate || inView;

  const palette = PALETTES[variant];

  const petalDelayStyle = (
    delay: string,
    startRot: string,
    breatheDuration = "7.4s",
    breatheRot = "1.5deg"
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
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      style={{
        width: size,
        height: Math.round(size * 1.4),
        transform: flip ? "scaleX(-1)" : undefined,
      }}
    >
      <svg
        viewBox="0 0 180 252"
        fill="none"
        style={svgStyle}
        className={`bloom-flower h-full w-full ${
          shouldBloom ? "is-blooming" : ""
        }`}
      >
        {/* Main curved botanical stem */}
        <path
          d="M92 246C88 202 84 156 92 98"
          stroke={palette.stem}
          strokeWidth="1.6"
          strokeLinecap="round"
          className="bloom-stem"
        />

        {/* Secondary bud branch */}
        <path
          d="M89 170C106 154 123 141 136 126"
          stroke={palette.stem}
          strokeOpacity="0.82"
          strokeWidth="1.2"
          strokeLinecap="round"
          className="bloom-bud-stem"
        />

        {/* Lower left sculpted leaf + vein */}
        <g className="bloom-leaf-low">
          <path
            d="M89 194C64 188 46 174 41 156C61 156 79 171 89 194Z"
            fill={palette.leaf}
            fillOpacity="0.48"
            stroke={palette.stem}
            strokeOpacity="0.52"
            strokeWidth="1"
          />
          <path
            d="M86 190C71 180 58 171 46 161"
            stroke={palette.stem}
            strokeOpacity="0.4"
            strokeWidth="0.75"
            strokeLinecap="round"
          />
        </g>

        {/* Mid left leaf + vein */}
        <g className="bloom-leaf-left">
          <path
            d="M88 150C62 141 47 124 44 104C64 107 79 124 88 150Z"
            fill={palette.leaf}
            fillOpacity="0.5"
            stroke={palette.stem}
            strokeOpacity="0.52"
            strokeWidth="1"
          />
          <path
            d="M84 146C70 134 58 122 49 110"
            stroke={palette.stem}
            strokeOpacity="0.4"
            strokeWidth="0.75"
            strokeLinecap="round"
          />
        </g>

        {/* Mid right leaf + vein */}
        <g className="bloom-leaf-right">
          <path
            d="M90 134C116 126 134 110 140 90C120 92 102 108 90 134Z"
            fill={palette.leaf}
            fillOpacity="0.46"
            stroke={palette.stem}
            strokeOpacity="0.52"
            strokeWidth="1"
          />
          <path
            d="M94 130C109 119 122 107 134 95"
            stroke={palette.stem}
            strokeOpacity="0.4"
            strokeWidth="0.75"
            strokeLinecap="round"
          />
        </g>

        {/* Secondary opening bud */}
        <g
          className="bloom-petal"
          style={petalDelayStyle("1.15s", "16deg")}
        >
          <path
            d="M136 126C128 112 132 94 144 86C149 101 146 116 136 126Z"
            fill={palette.budPetal}
            fillOpacity="0.82"
            stroke={palette.stem}
            strokeOpacity="0.45"
            strokeWidth="0.9"
          />
          <path
            d="M136 126C146 117 154 104 150 91C141 99 137 112 136 126Z"
            fill={palette.midPetal}
            fillOpacity="0.72"
            stroke={palette.stem}
            strokeOpacity="0.4"
            strokeWidth="0.8"
          />
        </g>

        {/* Outer Wide Blossom Petals (Back Layer) */}
        <path
          d="M92 98C60 90 38 66 44 40C64 41 82 64 92 98Z"
          fill={palette.outerPetal}
          fillOpacity="0.78"
          stroke={palette.stem}
          strokeOpacity="0.4"
          strokeWidth="0.9"
          className="bloom-petal"
          style={petalDelayStyle("0.98s", "-24deg")}
        />
        <path
          d="M92 98C124 90 146 66 140 40C120 41 102 64 92 98Z"
          fill={palette.outerPetal}
          fillOpacity="0.78"
          stroke={palette.stem}
          strokeOpacity="0.4"
          strokeWidth="0.9"
          className="bloom-petal"
          style={petalDelayStyle("1.08s", "24deg")}
        />

        {/* Lower Side Sepal Petals */}
        <path
          d="M92 100C65 104 45 92 42 74C60 72 78 82 92 100Z"
          fill={palette.outerPetal}
          fillOpacity="0.7"
          stroke={palette.stem}
          strokeOpacity="0.36"
          strokeWidth="0.8"
          className="bloom-petal"
          style={petalDelayStyle("1.16s", "-20deg")}
        />
        <path
          d="M92 100C119 104 139 92 142 74C124 72 106 82 92 100Z"
          fill={palette.outerPetal}
          fillOpacity="0.7"
          stroke={palette.stem}
          strokeOpacity="0.36"
          strokeWidth="0.8"
          className="bloom-petal"
          style={petalDelayStyle("1.22s", "20deg")}
        />

        {/* Central Upright Crown Petal */}
        <path
          d="M92 98C74 72 74 36 92 18C110 36 110 72 92 98Z"
          fill={palette.midPetal}
          fillOpacity="0.88"
          stroke={palette.stem}
          strokeOpacity="0.42"
          strokeWidth="0.9"
          className="bloom-petal"
          style={petalDelayStyle("1.3s", "0deg")}
        />

        {/* Inner Cupped Rose Petals */}
        <path
          d="M92 99C71 91 61 72 68 54C80 60 88 76 92 99Z"
          fill={palette.innerPetal}
          fillOpacity="0.78"
          stroke={palette.stem}
          strokeOpacity="0.34"
          strokeWidth="0.8"
          className="bloom-petal"
          style={petalDelayStyle("1.42s", "-14deg")}
        />
        <path
          d="M92 99C113 91 123 72 116 54C104 60 96 76 92 99Z"
          fill={palette.innerPetal}
          fillOpacity="0.78"
          stroke={palette.stem}
          strokeOpacity="0.34"
          strokeWidth="0.8"
          className="bloom-petal"
          style={petalDelayStyle("1.5s", "14deg")}
        />

        {/* Floral Stamen Center & Radiating Filaments */}
        <g className="bloom-petal" style={petalDelayStyle("1.64s", "0deg")}>
          <path
            d="M92 84L85 68M92 84L92 64M92 84L99 68"
            stroke={palette.core}
            strokeOpacity="0.65"
            strokeWidth="0.9"
            strokeLinecap="round"
          />
          <circle cx="85" cy="67" r="2" fill={palette.core} fillOpacity="0.75" />
          <circle cx="92" cy="63" r="2.3" fill={palette.core} fillOpacity="0.82" />
          <circle cx="99" cy="67" r="2" fill={palette.core} fillOpacity="0.75" />
          <circle cx="92" cy="83" r="4.5" fill={palette.core} fillOpacity="0.68" />
        </g>
      </svg>
    </div>
  );
}
