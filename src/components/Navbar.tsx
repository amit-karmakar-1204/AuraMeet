import React, { useState, useEffect } from "react";
import { 
  Clock, 
  Sun, 
  Moon, 
  Volume2, 
  VolumeX, 
  Bell, 
  CalendarCheck,
  Radio
} from "lucide-react";
import { useMeetingContext } from "../context/MeetingContext";
import { soundEngine } from "../utils/soundEngine";
import { AudioVisualizer } from "./AudioVisualizer";

export const Navbar: React.FC = () => {
  const { 
    theme, 
    toggleTheme, 
    soundVolume, 
    setSoundVolume, 
    meetings, 
    visualizerLevels,
    previewingSoundtrack,
    activeAlarmMeeting
  } = useMeetingContext();

  const [currentTime, setCurrentTime] = useState<string>("");
  const [currentDate, setCurrentDate] = useState<string>("");
  const [showVolumePopup, setShowVolumePopup] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", second: "2-digit", hour12: true })
      );
      setCurrentDate(
        now.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })
      );
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const upcomingCount = meetings.filter((m) => m.status === "scheduled" && !m.reminded).length;

  return (
    <header className="sticky top-0 z-30 w-full px-4 sm:px-8 py-4 bg-[#E0E5EC]/95 dark:bg-[#24272C]/95 backdrop-blur-md transition-colors duration-300 border-b border-slate-300/30 dark:border-slate-800/40">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 sm:gap-6 min-h-[56px]">
        
        {/* Brand Logo & Title */}
        <div className="flex items-center gap-3.5 min-w-[200px]">
          <div className="relative flex items-center justify-center w-12 h-12 rounded-2xl bg-[#E0E5EC] dark:bg-[#24272C] shadow-neu-raised dark:shadow-neu-dark-raised text-indigo-600 dark:text-indigo-400 group cursor-pointer transition-transform active:scale-95 shrink-0">
            <CalendarCheck className="w-6 h-6 transition-transform group-hover:rotate-12 text-indigo-600 dark:text-indigo-400" />
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-500 shadow-[0_0_10px_#10B981] animate-pulse" />
          </div>
          <div className="flex flex-col gap-0.5">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-600 via-purple-600 to-teal-500 bg-clip-text text-transparent font-['Plus_Jakarta_Sans',sans-serif]">
                AuraMeet
              </h1>
              <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 shadow-neu-inset-sm dark:shadow-neu-dark-inset-sm">
                SOFT UI v2.5
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block break-words">
              Tactile Neumorphic Scheduler & Soundscapes
            </p>
          </div>
        </div>

        {/* Live Audio Visualizer Banner (Spacious Flex Pill) */}
        {(previewingSoundtrack || activeAlarmMeeting) && (
          <div className="flex items-center gap-3 px-4 py-2 rounded-2xl bg-[#E0E5EC] dark:bg-[#24272C] shadow-neu-raised-sm dark:shadow-neu-dark-raised-sm border border-indigo-500/30 min-h-[44px]">
            <Radio className="w-4 h-4 text-indigo-600 animate-pulse shrink-0" />
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 whitespace-nowrap">
              {activeAlarmMeeting ? "Alarm Ringing" : "Sound Preview"}
            </span>
            <AudioVisualizer isPlaying={true} levels={visualizerLevels} color="bg-indigo-500" />
          </div>
        )}

        {/* Right Tools: Live Clock, Volume, Theme Toggle */}
        <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
          
          {/* Live Clock Pill */}
          <div className="hidden md:flex items-center gap-2.5 px-4 py-2 rounded-2xl bg-[#E0E5EC] dark:bg-[#24272C] shadow-neu-inset-sm dark:shadow-neu-dark-inset-sm text-slate-600 dark:text-slate-300 font-mono text-xs min-h-[44px]">
            <Clock className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
            <span>{currentDate}</span>
            <span className="font-bold text-slate-800 dark:text-slate-100">{currentTime}</span>
          </div>

          {/* Pending Alerts Counter */}
          <div 
            className="relative flex items-center justify-center w-11 h-11 rounded-2xl bg-[#E0E5EC] dark:bg-[#24272C] shadow-neu-raised dark:shadow-neu-dark-raised text-slate-600 dark:text-slate-300 shrink-0"
            title={`${upcomingCount} upcoming meetings scheduled`}
          >
            <Bell className="w-4 h-4" />
            {upcomingCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex items-center justify-center min-w-[20px] h-[20px] px-1.5 rounded-full bg-rose-500 text-white text-[10px] font-bold shadow-md animate-bounce">
                {upcomingCount}
              </span>
            )}
          </div>

          {/* Master Sound Volume */}
          <div className="relative shrink-0">
            <button
              type="button"
              onClick={() => {
                soundEngine.playHapticClick();
                setShowVolumePopup((prev) => !prev);
              }}
              className="flex items-center justify-center w-11 h-11 rounded-2xl bg-[#E0E5EC] dark:bg-[#24272C] shadow-neu-raised dark:shadow-neu-dark-raised hover:text-indigo-600 dark:hover:text-indigo-400 active:shadow-neu-inset transition-all text-slate-600 dark:text-slate-300"
              title="Master Audio Settings"
            >
              {soundVolume === 0 ? (
                <VolumeX className="w-4 h-4 text-rose-500" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
            </button>

            {/* Volume Popover */}
            {showVolumePopup && (
              <div className="absolute right-0 mt-3 w-64 p-4 rounded-3xl bg-[#E0E5EC] dark:bg-[#24272C] shadow-neu-raised-lg dark:shadow-neu-dark-raised-lg border border-slate-300/40 dark:border-slate-700/40 z-50 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-200">Alert Volume</span>
                  <span className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400">
                    {Math.round(soundVolume * 100)}%
                  </span>
                </div>
                <div className="p-3 rounded-2xl bg-[#E0E5EC] dark:bg-[#24272C] shadow-neu-inset-sm dark:shadow-neu-dark-inset-sm">
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={soundVolume}
                    onChange={(e) => setSoundVolume(parseFloat(e.target.value))}
                    className="w-full h-2 accent-indigo-600 cursor-pointer"
                  />
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-slate-300/30 dark:border-slate-700/30 text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      setSoundVolume(soundVolume === 0 ? 0.8 : 0);
                      soundEngine.playHapticClick();
                    }}
                    className="text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium"
                  >
                    {soundVolume === 0 ? "Unmute" : "Mute All"}
                  </button>
                  <button
                    type="button"
                    onClick={() => soundEngine.playSoundtrack("zen-chime", soundVolume)}
                    className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline"
                  >
                    Test Tone
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Theme Sliding Switch */}
          <button
            type="button"
            onClick={toggleTheme}
            className="relative flex items-center justify-between w-20 h-11 px-2.5 rounded-full bg-[#E0E5EC] dark:bg-[#24272C] shadow-neu-inset dark:shadow-neu-dark-inset cursor-pointer transition-all duration-300 shrink-0"
            title={`Switch to ${theme === "light" ? "Soft Dark" : "Soft Light"} Mode`}
          >
            <div
              className={`absolute top-1.5 w-8 h-8 rounded-full bg-[#E0E5EC] dark:bg-[#24272C] shadow-neu-raised dark:shadow-neu-dark-raised flex items-center justify-center text-slate-700 dark:text-amber-400 transition-all duration-300 transform ${
                theme === "dark" ? "left-[calc(100%-2.4rem)] rotate-180" : "left-1.5 rotate-0"
              }`}
            >
              {theme === "dark" ? (
                <Moon className="w-4 h-4 text-indigo-400" />
              ) : (
                <Sun className="w-4 h-4 text-amber-500" />
              )}
            </div>
            
            <div className="w-full flex items-center justify-between px-1 pointer-events-none opacity-40 text-xs">
              <Sun className="w-3.5 h-3.5 text-amber-600" />
              <Moon className="w-3.5 h-3.5 text-indigo-300" />
            </div>
          </button>

        </div>
      </div>
    </header>
  );
};
