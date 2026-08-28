import React, { useState } from "react";
import { MapPin, Navigation, Compass, Building } from "lucide-react";
import { VENUE_PRESETS } from "../types/meeting";
import { soundEngine } from "../utils/soundEngine";

interface MiniMapProps {
  selectedLocation: string;
  selectedRoom: string;
  onSelectVenue?: (venue: typeof VENUE_PRESETS[0]) => void;
}

export const MiniMap: React.FC<MiniMapProps> = ({
  selectedLocation,
  selectedRoom,
  onSelectVenue,
}) => {
  const [viewMode, setViewMode] = useState<"floorplan" | "campus">("floorplan");

  const handleVenueClick = (venue: typeof VENUE_PRESETS[0]) => {
    soundEngine.playHapticClick();
    onSelectVenue?.(venue);
  };

  return (
    <div className="rounded-3xl bg-[#E0E5EC] dark:bg-[#24272C] p-4 sm:p-5 shadow-neu-inset dark:shadow-neu-dark-inset border border-slate-300/30 dark:border-slate-700/30 flex flex-col gap-4">
      
      {/* Header controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
          <Compass className="w-4 h-4 text-indigo-500 animate-spin" style={{ animationDuration: "12s" }} />
          <span>Interactive Venue & Floorplan</span>
        </div>
        <div className="flex items-center gap-1.5 text-xs">
          <button
            type="button"
            onClick={() => { soundEngine.playHapticClick(); setViewMode("floorplan"); }}
            className={`px-3 py-1 rounded-xl font-semibold transition-all ${
              viewMode === "floorplan"
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-500 hover:text-slate-700 dark:text-slate-400"
            }`}
          >
            Floorplan
          </button>
          <button
            type="button"
            onClick={() => { soundEngine.playHapticClick(); setViewMode("campus"); }}
            className={`px-3 py-1 rounded-xl font-semibold transition-all ${
              viewMode === "campus"
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-500 hover:text-slate-700 dark:text-slate-400"
            }`}
          >
            Campus Map
          </button>
        </div>
      </div>

      {/* Vector Canvas Container */}
      <div className="relative w-full min-h-[190px] rounded-2xl overflow-hidden bg-gradient-to-br from-[#d9dfe8] to-[#e4e9f0] dark:from-[#1e2125] dark:to-[#262a30] border border-slate-300/40 dark:border-slate-700/40 shadow-inner flex items-center justify-center select-none p-3">
        <div 
          className="absolute inset-0 opacity-25 dark:opacity-20 pointer-events-none" 
          style={{
            backgroundImage: "radial-gradient(circle, #6366f1 1px, transparent 1px)",
            backgroundSize: "18px 18px"
          }}
        />

        {viewMode === "floorplan" ? (
          <div className="relative w-full h-full flex flex-col justify-between gap-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {VENUE_PRESETS.slice(0, 3).map((preset, idx) => {
                const isSelected = selectedLocation.includes(preset.name) || selectedRoom === preset.room;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleVenueClick(preset)}
                    className={`relative rounded-xl p-3 text-left transition-all flex flex-col justify-between gap-2 border min-h-[72px] ${
                      isSelected
                        ? "bg-indigo-500/15 dark:bg-indigo-500/25 border-indigo-500 shadow-neu-raised-sm dark:shadow-neu-dark-raised-sm"
                        : "bg-white/50 dark:bg-black/20 border-slate-300/40 dark:border-slate-700/40 hover:border-indigo-400"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-bold text-slate-500 dark:text-slate-400">
                        {preset.room}
                      </span>
                      {isSelected && (
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-600"></span>
                        </span>
                      )}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-700 dark:text-slate-200 line-clamp-1 leading-tight break-words">
                        {preset.name.split(" ")[0]} {preset.name.split(" ")[1]}
                      </p>
                      <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5">Capacity: 12-20</p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-1.5 bg-slate-300/40 dark:bg-slate-800/50 rounded-xl text-xs text-slate-600 dark:text-slate-300 font-mono">
              <span className="flex items-center gap-1.5">
                <Building className="w-3.5 h-3.5 text-indigo-500" />
                <span>Wing B Elevators</span>
              </span>
              <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-bold">
                <Navigation className="w-3 h-3 rotate-45" /> Active Route
              </span>
            </div>
          </div>
        ) : (
          <div className="relative w-full h-full flex flex-col items-center justify-center p-4 text-center gap-2">
            <div className="relative flex items-center justify-center w-12 h-12 rounded-2xl bg-[#E0E5EC] dark:bg-[#24272C] shadow-neu-raised dark:shadow-neu-dark-raised text-indigo-600 dark:text-indigo-400 shrink-0">
              <MapPin className="w-6 h-6 animate-bounce" />
            </div>
            <div className="flex flex-col gap-0.5">
              <p className="text-xs font-bold text-slate-800 dark:text-slate-100 break-words">
                {selectedLocation || "Innovation Campus Tower 1"}
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                37.7749° N, 122.4194° W • GPS Calibrated
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Quick Preset Venue Buttons */}
      <div className="flex flex-col gap-2">
        <label className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
          Quick Venue Presets
        </label>
        <div className="flex flex-wrap gap-2">
          {VENUE_PRESETS.map((v, i) => {
            const isMatch = selectedLocation === v.name;
            return (
              <button
                key={i}
                type="button"
                onClick={() => handleVenueClick(v)}
                className={`text-xs px-3 py-2 rounded-xl font-medium transition-all flex items-center gap-1.5 min-h-[36px] ${
                  isMatch
                    ? "bg-indigo-600 text-white shadow-sm scale-[0.98]"
                    : "bg-[#E0E5EC] dark:bg-[#24272C] text-slate-600 dark:text-slate-300 shadow-neu-raised-sm dark:shadow-neu-dark-raised-sm hover:text-indigo-600 dark:hover:text-indigo-400 active:shadow-neu-inset-sm"
                }`}
              >
                <MapPin className={`w-3.5 h-3.5 shrink-0 ${isMatch ? "text-white" : "text-indigo-500"}`} />
                <span className="break-words">{v.name}</span>
                <span className="opacity-70 text-[10px]">({v.room})</span>
              </button>
            );
          })}
        </div>
      </div>

    </div>
  );
};
