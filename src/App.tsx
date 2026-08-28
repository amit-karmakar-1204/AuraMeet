import React, { useState } from "react";
import { Navbar } from "./components/Navbar";
import { SchedulerForm } from "./components/SchedulerForm";
import { MeetingList } from "./components/MeetingList";
import { ConfirmationModal } from "./components/ConfirmationModal";
import { ReminderModal } from "./components/ReminderModal";
import { ToastContainer } from "./components/ToastContainer";
import { useReminderSystem } from "./hooks/useReminderSystem";
import { useMeetingContext } from "./context/MeetingContext";
import { CalendarPlus, LayoutDashboard, Sparkles, ShieldCheck, Volume2 } from "lucide-react";
import { soundEngine } from "./utils/soundEngine";

export const App: React.FC = () => {
  useReminderSystem();
  const { editingMeeting } = useMeetingContext();
  const [mobileTab, setMobileTab] = useState<"form" | "list">("form");

  return (
    <div className="min-h-screen bg-[#E0E5EC] dark:bg-[#24272C] text-slate-700 dark:text-slate-200 transition-colors duration-300 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      <Navbar />

      {/* Main Container with generous responsive padding */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 flex flex-col gap-8">
        
        {/* Mobile View Toggle */}
        <div className="lg:hidden flex p-2 rounded-2xl bg-[#E0E5EC] dark:bg-[#24272C] shadow-neu-inset dark:shadow-neu-dark-inset gap-2">
          <button
            type="button"
            onClick={() => { soundEngine.playHapticClick(); setMobileTab("form"); }}
            className={`flex-1 py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 min-h-[44px] transition-all ${
              mobileTab === "form"
                ? "bg-[#E0E5EC] dark:bg-[#24272C] text-indigo-600 dark:text-indigo-400 shadow-neu-raised dark:shadow-neu-dark-raised"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            <CalendarPlus className="w-4 h-4 shrink-0" />
            <span>{editingMeeting ? "Edit Meeting" : "Schedule Meeting"}</span>
          </button>
          <button
            type="button"
            onClick={() => { soundEngine.playHapticClick(); setMobileTab("list"); }}
            className={`flex-1 py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 min-h-[44px] transition-all ${
              mobileTab === "list"
                ? "bg-[#E0E5EC] dark:bg-[#24272C] text-indigo-600 dark:text-indigo-400 shadow-neu-raised dark:shadow-neu-dark-raised"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            <LayoutDashboard className="w-4 h-4 shrink-0" />
            <span>Dashboard & Timeline</span>
          </button>
        </div>

        {/* 2-Column Responsive Layout for Desktop with generous gaps */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-start">
          
          {/* Left Column: Core Scheduler Form */}
          <section className={`lg:col-span-6 xl:col-span-5 ${mobileTab === "form" ? "block" : "hidden lg:block"}`}>
            <SchedulerForm />
          </section>

          {/* Right Column: Dashboard, Stats & Scheduled Timeline */}
          <section className={`lg:col-span-6 xl:col-span-7 ${mobileTab === "list" ? "block" : "hidden lg:block"}`}>
            <MeetingList />
          </section>

        </div>

      </main>

      {/* Tactile Neumorphic Footer */}
      <footer className="w-full py-8 mt-12 bg-[#E0E5EC]/90 dark:bg-[#24272C]/90 border-t border-slate-300/30 dark:border-slate-800/40 text-center text-xs text-slate-500 dark:text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-ping shrink-0" />
            <span className="font-bold text-slate-700 dark:text-slate-200">AuraMeet Soft UI</span>
            <span>— Precision Neumorphic Design System</span>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <span className="flex items-center gap-1.5"><Volume2 className="w-3.5 h-3.5 text-indigo-500 shrink-0" /> Web Audio Synthesis</span>
            <span className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" /> Real-Time Alert Engine</span>
            <span className="flex items-center gap-1.5"><Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" /> Soft Tactile Shadows</span>
          </div>
        </div>
      </footer>

      {/* Modals & Overlays */}
      <ConfirmationModal />
      <ReminderModal />
      <ToastContainer />
    </div>
  );
};
