import React from "react";
import { CalendarDays, Video, MapPin, Zap } from "lucide-react";
import { Meeting } from "../types/meeting";

interface StatsOverviewProps {
  meetings: Meeting[];
}

export const StatsOverview: React.FC<StatsOverviewProps> = ({ meetings }) => {
  const total = meetings.length;
  const onlineCount = meetings.filter((m) => m.type === "online").length;
  const offlineCount = meetings.filter((m) => m.type === "offline").length;

  const todayStr = new Date().toISOString().split("T")[0];
  const todayCount = meetings.filter((m) => m.dateTime.startsWith(todayStr)).length;

  const stats = [
    {
      label: "Total Meetups",
      value: total,
      icon: CalendarDays,
      color: "text-indigo-600 dark:text-indigo-400",
      bg: "bg-indigo-500/10",
    },
    {
      label: "Online Rooms",
      value: onlineCount,
      icon: Video,
      color: "text-blue-600 dark:text-blue-400",
      bg: "bg-blue-500/10",
    },
    {
      label: "In-Person",
      value: offlineCount,
      icon: MapPin,
      color: "text-teal-600 dark:text-teal-400",
      bg: "bg-teal-500/10",
    },
    {
      label: "Today's Agenda",
      value: todayCount,
      icon: Zap,
      color: "text-amber-600 dark:text-amber-400",
      bg: "bg-amber-500/10",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {stats.map((stat, idx) => {
        const Icon = stat.icon;
        return (
          <div
            key={idx}
            className="p-5 sm:p-6 rounded-3xl bg-[#E0E5EC] dark:bg-[#24272C] shadow-neu-raised dark:shadow-neu-dark-raised border border-slate-300/30 dark:border-slate-800/30 flex items-center gap-3.5 transition-transform hover:scale-[1.02] min-h-[96px]"
          >
            <div className={`flex items-center justify-center w-12 h-12 rounded-2xl ${stat.bg} ${stat.color} shadow-neu-raised-sm dark:shadow-neu-dark-raised-sm shrink-0`}>
              <Icon className="w-5 h-5" />
            </div>
            <div className="flex flex-col gap-0.5 min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 truncate">
                {stat.label}
              </p>
              <p className="text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-slate-100 font-mono">
                {stat.value}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};
