import { motion, useReducedMotion } from "framer-motion";

interface BotanicalStemProps {
  className?: string;
  flip?: boolean;
}

/**
 * Enlarged fine-art botanical branch with veined leaves and two opening buds.
 */
export function BotanicalStem({
  className = "",
  flip = false,
}: BotanicalStemProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <svg viewBox="0 0 220 300" fill="none" className="stem-drift h-full w-full">
        {/* Primary sweeping stem */}
        <motion.path
          d="M28 290C42 222 74 152 132 88C156 62 182 40 206 24"
          stroke="#9E6376"
          strokeOpacity="0.48"
          strokeWidth="1.25"
          strokeLinecap="round"
          initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Lower left veined leaf */}
        <motion.g
          initial={
            prefersReduced
              ? { opacity: 1, scale: 1 }
              : { opacity: 0, scale: 0.82 }
          }
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, delay: 0.4 }}
        >
          <path
            d="M58 214C41 190 40 162 51 142C69 156 73 186 58 214Z"
            stroke="#9E6376"
            strokeOpacity="0.4"
            fill="#F2D7E0"
            fillOpacity="0.46"
            strokeWidth="1"
          />
          <path
            d="M57 208C53 186 52 167 52 148"
            stroke="#9E6376"
            strokeOpacity="0.34"
            strokeWidth="0.75"
          />
        </motion.g>

        {/* Mid right veined leaf */}
        <motion.g
          initial={
            prefersReduced
              ? { opacity: 1, scale: 1 }
              : { opacity: 0, scale: 0.82 }
          }
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, delay: 0.58 }}
        >
          <path
            d="M94 146C122 142 148 150 162 166C139 175 113 166 94 146Z"
            stroke="#9E6376"
            strokeOpacity="0.4"
            fill="#F2D7E0"
            fillOpacity="0.42"
            strokeWidth="1"
          />
          <path
            d="M99 148C121 151 139 156 155 163"
            stroke="#9E6376"
            strokeOpacity="0.34"
            strokeWidth="0.75"
          />
        </motion.g>

        {/* Upper left leaf */}
        <motion.path
          d="M126 98C118 76 123 54 139 40C148 60 144 83 126 98Z"
          stroke="#9E6376"
          strokeOpacity="0.42"
          fill="#EAC5D0"
          fillOpacity="0.48"
          strokeWidth="1"
          initial={
            prefersReduced
              ? { opacity: 1, scale: 1 }
              : { opacity: 0, scale: 0.8 }
          }
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, delay: 0.74 }}
        />

        {/* Secondary lower bud */}
        <motion.g
          initial={
            prefersReduced
              ? { opacity: 1, scale: 1 }
              : { opacity: 0, scale: 0.7 }
          }
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, delay: 0.88 }}
        >
          <path
            d="M150 72C164 68 178 72 186 82C173 88 158 84 150 72Z"
            fill="#E3B2C2"
            fillOpacity="0.58"
            stroke="#9E6376"
            strokeOpacity="0.42"
            strokeWidth="0.9"
          />
        </motion.g>

        {/* Terminal opening blossom */}
        <motion.g
          initial={
            prefersReduced
              ? { opacity: 1, scale: 1 }
              : { opacity: 0, scale: 0.65 }
          }
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, delay: 1.0 }}
        >
          <path
            d="M204 26C191 19 183 8 188 -2C197 1 203 12 204 26Z"
            fill="#DF9FB4"
            fillOpacity="0.65"
            stroke="#9E6376"
            strokeOpacity="0.4"
            strokeWidth="0.85"
          />
          <path
            d="M204 26C215 16 220 3 213 -5C205 2 202 14 204 26Z"
            fill="#EAC5D0"
            fillOpacity="0.72"
            stroke="#9E6376"
            strokeOpacity="0.4"
            strokeWidth="0.85"
          />
          <circle cx="204" cy="18" r="2.2" fill="#A6536E" fillOpacity="0.65" />
        </motion.g>
      </svg>
    </div>
  );
}
