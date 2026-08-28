import React from "react";
import { Zap, Clock, Calendar } from "lucide-react";
import { soundEngine } from "../utils/soundEngine";

interface PresetTimePickerProps {
  onSelectPreset: (dateStr: string, timeStr: string, label: string) => void;
}

export const PresetTimePicker: React.FC<PresetTimePickerProps> = ({ onSelectPreset }) => {
  const pad = (n: number) => n.toString().padStart(2, "0");

  const getFormattedDateTime = (d: Date) => {
    const year = d.getFullYear();
    const month = pad(d.getMonth() + 1);
    const day = pad(d.getDate());
    const hours = pad(d.getHours());
    const minutes = pad(d.getMinutes());
    return {
      date: `${year}-${month}-${day}`,
      time: `${hours}:${minutes}`,
    };
  };

  const handlePreset = (offsetMinutes: number, label: string) => {
    soundEngine.playHapticClick();
    const d = new Date(Date.now() + offsetMinutes * 60 * 1000);
    const { date, time } = getFormattedDateTime(d);
    onSelectPreset(date, time, label);
  };

  const handleTomorrowMorning = () => {
    soundEngine.playHapticClick();
    const d = new Date();
    d.setDate(d.getDate() + 1);
    d.setHours(10, 0, 0, 0);
    const { date, time } = getFormattedDateTime(d);
    onSelectPreset(date, time, "Tomorrow 10:00 AM");
  };

  const handleImmediateDemoAlarm = () => {
    soundEngine.playHapticClick();
    const d = new Date(Date.now() + 3000);
    const { date, time } = getFormattedDateTime(d);
    onSelectPreset(date, time, "? Instant Demo Alarm");
  };

  return (
    <div className="flex flex-wrap items-center gap-2.5 pt-2">
      <span className="text-xs font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1.5 mr-1">
        <Clock className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
        <span>Quick Presets:</span>
      </span>
      <button
        type="button"
        onClick={() => handlePreset(15, "In 15 Mins")}
        className="text-xs px-3.5 py-2 rounded-xl bg-[#E0E5EC] dark:bg-[#24272C] shadow-neu-raised-sm dark:shadow-neu-dark-raised-sm hover:text-indigo-600 dark:hover:text-indigo-400 active:shadow-neu-inset-sm font-semibold transition-all min-h-[36px]"
      >
        +15 Mins
      </button>
      <button
        type="button"
        onClick={() => handlePreset(60, "In 1 Hour")}
        className="text-xs px-3.5 py-2 rounded-xl bg-[#E0E5EC] dark:bg-[#24272C] shadow-neu-raised-sm dark:shadow-neu-dark-raised-sm hover:text-indigo-600 dark:hover:text-indigo-400 active:shadow-neu-inset-sm font-semibold transition-all min-h-[36px]"
      >
        +1 Hour
      </button>
      <button
        type="button"
        onClick={handleTomorrowMorning}
        className="text-xs px-3.5 py-2 rounded-xl bg-[#E0E5EC] dark:bg-[#24272C] shadow-neu-raised-sm dark:shadow-neu-dark-raised-sm hover:text-indigo-600 dark:hover:text-indigo-400 active:shadow-neu-inset-sm font-semibold transition-all flex items-center gap-1.5 min-h-[36px]"
      >
        <Calendar className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
        <span>Tomorrow 10 AM</span>
      </button>
      <button
        type="button"
        onClick={handleImmediateDemoAlarm}
        title="Schedule for right now to immediately test the ringing modal and custom soundtrack!"
        className="text-xs px-3.5 py-2 rounded-xl bg-amber-500/10 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/30 shadow-neu-raised-sm dark:shadow-neu-dark-raised-sm hover:bg-amber-500 hover:text-white active:shadow-neu-inset-sm font-bold transition-all flex items-center gap-1.5 min-h-[36px] ml-auto"
      >
        <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-500 shrink-0" />
        <span>Test Alarm (Now)</span>
      </button>
    </div>
  );
};
