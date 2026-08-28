import React, { useState, useMemo } from "react";
import { Search, CalendarX } from "lucide-react";
import { useMeetingContext } from "../context/MeetingContext";
import { MeetingCard } from "./MeetingCard";
import { StatsOverview } from "./StatsOverview";
import { soundEngine } from "../utils/soundEngine";

type FilterTab = "all" | "online" | "offline" | "today" | "urgent";

export const MeetingList: React.FC = () => {
  const { meetings } = useMeetingContext();
  const [activeTab, setActiveTab] = useState<FilterTab>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredMeetings = useMemo(() => {
    return meetings.filter((m) => {
      if (activeTab === "online" && m.type !== "online") return false;
      if (activeTab === "offline" && m.type !== "offline") return false;
      if (activeTab === "urgent" && m.priority !== "urgent" && m.priority !== "high") return false;
      if (activeTab === "today") {
        const todayStr = new Date().toISOString().split("T")[0];
        if (!m.dateTime.startsWith(todayStr)) return false;
      }

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchTitle = m.title.toLowerCase().includes(q);
        const matchCategory = m.category.toLowerCase().includes(q);
        const matchDesc = m.description.toLowerCase().includes(q);
        const matchLocation = (m.locationName || "").toLowerCase().includes(q);
        const matchAttendees = m.attendees.some((a) => a.name.toLowerCase().includes(q) || a.email.toLowerCase().includes(q));
        if (!matchTitle && !matchCategory && !matchDesc && !matchLocation && !matchAttendees) {
          return false;
        }
      }

      return true;
    });
  }, [meetings, activeTab, searchQuery]);

  const tabs: { id: FilterTab; label: string; count?: number }[] = [
    { id: "all", label: "All Meetups", count: meetings.length },
    { id: "online", label: "Online", count: meetings.filter((m) => m.type === "online").length },
    { id: "offline", label: "In-Person", count: meetings.filter((m) => m.type === "offline").length },
    { id: "today", label: "Today", count: meetings.filter((m) => m.dateTime.startsWith(new Date().toISOString().split("T")[0])).length },
    { id: "urgent", label: "Priority", count: meetings.filter((m) => m.priority === "urgent" || m.priority === "high").length },
  ];

  return (
    <div className="w-full flex flex-col gap-6">
      <StatsOverview meetings={meetings} />

      <div className="rounded-3xl bg-[#E0E5EC] dark:bg-[#24272C] p-5 sm:p-6 shadow-neu-raised dark:shadow-neu-dark-raised border border-slate-300/30 dark:border-slate-800/30">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          
          {/* Segmented Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-[#E0E5EC] dark:bg-[#24272C] shadow-neu-inset-sm dark:shadow-neu-dark-inset-sm">
            {tabs.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playHapticClick();
                    setActiveTab(tab.id);
                  }}
                  className={`text-xs font-bold px-3.5 py-2.5 rounded-xl transition-all flex items-center gap-2 min-h-[38px] ${
                    isSelected
                      ? "bg-[#E0E5EC] dark:bg-[#24272C] text-indigo-600 dark:text-indigo-400 shadow-neu-raised-sm dark:shadow-neu-dark-raised-sm scale-[0.98]"
                      : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
                  }`}
                >
                  <span>{tab.label}</span>
                  {tab.count !== undefined && (
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono font-bold ${
                      isSelected ? "bg-indigo-500/15 text-indigo-600 dark:text-indigo-400" : "bg-slate-300/50 dark:bg-slate-700/50"
                    }`}>
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Search Box */}
          <div className="w-full md:w-72 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search meetings, attendees..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-[#E0E5EC] dark:bg-[#24272C] text-slate-800 dark:text-slate-100 placeholder-slate-400 shadow-neu-inset-sm dark:shadow-neu-dark-inset-sm outline-none focus:ring-2 focus:ring-indigo-500/40 text-xs font-medium transition-all min-h-[44px]"
            />
          </div>
        </div>
      </div>

      {/* Grid of Meeting Cards with generous gap */}
      {filteredMeetings.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredMeetings.map((meeting) => (
            <MeetingCard key={meeting.id} meeting={meeting} />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl bg-[#E0E5EC] dark:bg-[#24272C] p-10 sm:p-12 shadow-neu-inset dark:shadow-neu-dark-inset border border-slate-300/30 dark:border-slate-800/30 text-center flex flex-col items-center justify-center gap-3">
          <div className="flex items-center justify-center w-16 h-16 rounded-3xl bg-[#E0E5EC] dark:bg-[#24272C] shadow-neu-raised dark:shadow-neu-dark-raised text-slate-400">
            <CalendarX className="w-8 h-8" />
          </div>
          <h4 className="text-base sm:text-lg font-bold text-slate-700 dark:text-slate-200">
            No Meetups Found
          </h4>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-sm break-words">
            {searchQuery
              ? `No meetings match the search term "${searchQuery}". Try clearing filters.`
              : "No meetings scheduled under this view. Use the scheduler form to create one!"}
          </p>
          {searchQuery && (
            <button
              type="button"
              onClick={() => { soundEngine.playHapticClick(); setSearchQuery(""); setActiveTab("all"); }}
              className="mt-2 px-5 py-2.5 rounded-2xl bg-[#E0E5EC] dark:bg-[#24272C] shadow-neu-raised-sm dark:shadow-neu-dark-raised-sm hover:text-indigo-600 text-xs font-bold min-h-[40px]"
            >
              Clear Search Filter
            </button>
          )}
        </div>
      )}
    </div>
  );
};
