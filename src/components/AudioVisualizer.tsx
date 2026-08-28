import React from "react";

interface AudioVisualizerProps {
  isPlaying: boolean;
  levels?: number[];
  color?: string;
  className?: string;
}

export const AudioVisualizer: React.FC<AudioVisualizerProps> = ({
  isPlaying,
  levels = [0, 0, 0, 0, 0],
  color = "bg-indigo-500",
  className = "",
}) => {
  return (
    <div
      className={`flex items-end justify-center gap-1.5 h-7 px-3 py-1 rounded-full bg-[#E0E5EC] dark:bg-[#24272C] shadow-neu-inset-sm dark:shadow-neu-dark-inset-sm ${className}`}
      title={isPlaying ? "Playing Audio Soundtrack" : "Audio Idle"}
    >
      {levels.map((lvl, index) => {
        const height = isPlaying ? Math.max(4, (lvl / 100) * 20) : 4;
        return (
          <span
            key={index}
            className={`w-1 rounded-full transition-all duration-75 ${color} ${
              isPlaying ? "opacity-90 shadow-sm" : "opacity-35"
            }`}
            style={{
              height: `${height}px`,
              transition: "height 0.08s ease-out, opacity 0.2s ease",
            }}
          />
        );
      })}
    </div>
  );
};
