import React, { useMemo, useRef } from "react";

interface Props {
  available: number;
  used: number;
  secondColor: string;
}

const CircleChart: React.FC<Props> = ({ available, used, secondColor }) => {
  // Colors array and previous index reference
  const colors = ["#f87171", "#22c55e", "#3b82f6", "#facc15"]; // Tailwind color hex values
  const previousIndexRef = useRef<number | null>(null);

  // Generate a random color, avoiding repetition
  const firstColor = useMemo(() => {
    let randomIndex: number;

    do {
      randomIndex = Math.floor(Math.random() * colors.length);
    } while (randomIndex === previousIndexRef.current);

    previousIndexRef.current = randomIndex;
    return colors[randomIndex];
  }, []);

  const total = available + used;
  const usedPercentage = (used / total) * 100; // Calculate used percentage dynamically
  const availablePercentage = 100 - usedPercentage;

  return (
    <div className="flex items-center gap-2 text-xs font-medium">
      {/* Circular Border Chart */}
      <div
        className="relative w-16 h-16 rounded-full"
        style={{
          background: `conic-gradient(${firstColor} ${usedPercentage}%, ${secondColor} ${availablePercentage}% 100%)`,
        }}
      >
        {/* Inner White Circle */}
        <div className="absolute inset-1 bg-white rounded-full flex items-center justify-center">
          <div className="flex flex-col items-center text-xs">
            <span>
              {available} / {used}
            </span>
          </div>
        </div>
      </div>

      {/* Labels */}
      <div className="flex flex-col text-xs">
        <span>Available: {available}</span>
        <span>Used: {used}</span>
      </div>
    </div>
  );
};

export default CircleChart;
