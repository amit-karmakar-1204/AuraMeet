import React from "react";
import { 
  BellRing, 
  Video, 
  MapPin, 
  ExternalLink, 
  RotateCcw, 
  Check, 
  Radio, 
  Users, 
  FileAudio
} from "lucide-react";
import { useMeetingContext } from "../context/MeetingContext";
import { SOUNDTRACKS, PLATFORM_CONFIGS } from "../types/meeting";
import { AudioVisualizer } from "./AudioVisualizer";
import { soundEngine } from "../utils/soundEngine";

export const ReminderModal: React.FC = () => {
  const { 
    activeAlarmMeeting, 
    dismissAlarm, 
    snoozeAlarm, 
    visualizerLevels 
  } = useMeetingContext();

  if (!activeAlarmMeeting) return null;

  const meeting = activeAlarmMeeting;
  const isCustomTrack = meeting.soundtrackId === "custom";
  const trackName = isCustomTrack 
    ? (meeting.customAudioName || "Custom Audio")
    : (SOUNDTRACKS.find((s) => s.id === meeting.soundtrackId)?.name || "Zen Harmony");
  const trackCategory = isCustomTrack 
    ? "Uploaded Audio" 
    : (SOUNDTRACKS.find((s) => s.id === meeting.soundtrackId)?.category || "Calm");

  const handleJoin = () => {
    soundEngine.playHapticClick();
    if (meeting.type === "online" && meeting.meetingLink) {
      window.open(meeting.meetingLink, "_blank", "noopener,noreferrer");
    }
    dismissAlarm();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/65 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg rounded-3xl bg-[#E0E5EC] dark:bg-[#24272C] p-6 sm:p-8 lg:p-9 shadow-neu-raised-lg dark:shadow-neu-dark-raised-lg border-2 border-indigo-500/40 animate-scaleUp overflow-hidden flex flex-col gap-6">
        
        {/* Pulsating Ring Header */}
        <div className="flex flex-col items-center text-center gap-2">
          <div className="relative flex items-center justify-center w-20 h-20 rounded-full bg-[#E0E5EC] dark:bg-[#24272C] shadow-neu-raised dark:shadow-neu-dark-raised mb-1 shrink-0">
            <span className="absolute inset-0 rounded-full bg-indigo-500/20 animate-ping opacity-75" />
            <span className="absolute -inset-2 rounded-full border border-indigo-500/40 animate-pulse" />
            <BellRing className="w-10 h-10 text-indigo-600 dark:text-indigo-400 animate-bounce" />
          </div>

          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500"></span>
            </span>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
              Meeting Starting Now!
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-slate-100 break-words leading-tight">
            {meeting.title}
          </h2>
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {meeting.category} • {meeting.durationMinutes} Minutes
          </p>
        </div>

        {/* Audio Banner */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-[#E0E5EC] dark:bg-[#24272C] shadow-neu-inset dark:shadow-neu-dark-inset min-h-[52px]">
          <div className="flex items-center gap-2 text-xs truncate max-w-[260px]">
            {isCustomTrack ? <FileAudio className="w-4 h-4 text-emerald-500 shrink-0" /> : <Radio className="w-4 h-4 text-indigo-500 animate-pulse shrink-0" />}
            <span className="text-slate-600 dark:text-slate-300 truncate">
              Playing <strong>{trackName}</strong> ({trackCategory})
            </span>
          </div>
          <AudioVisualizer isPlaying={true} levels={visualizerLevels} color={isCustomTrack ? "bg-emerald-500" : "bg-indigo-500"} />
        </div>

        {/* Meeting Information */}
        <div className="p-5 rounded-3xl bg-[#E0E5EC] dark:bg-[#24272C] shadow-neu-inset dark:shadow-neu-dark-inset flex flex-col gap-3.5 text-xs sm:text-sm">
          {meeting.type === "online" ? (
            <div className="flex items-start gap-3">
              <Video className="w-4 h-4 text-indigo-500 mt-0.5 shrink-0" />
              <div className="flex-1 min-w-0 flex flex-col gap-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-slate-800 dark:text-slate-100">
                    {PLATFORM_CONFIGS[meeting.onlinePlatform || "other"].name}
                  </span>
                  {meeting.passcode && (
                    <span className="text-[11px] font-mono font-semibold text-slate-600 dark:text-slate-300 bg-slate-300/40 dark:bg-slate-700/40 px-2 py-0.5 rounded shrink-0">
                      Passcode: {meeting.passcode}
                    </span>
                  )}
                </div>
                <p className="text-xs text-indigo-600 dark:text-indigo-400 font-mono break-all">
                  {meeting.meetingLink}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-teal-500 mt-0.5 shrink-0" />
              <div className="flex flex-col gap-0.5">
                <p className="font-bold text-slate-800 dark:text-slate-100 break-words">
                  {meeting.locationName} <span className="text-xs font-mono opacity-75">({meeting.roomNumber})</span>
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 break-words">{meeting.address}</p>
              </div>
            </div>
          )}

          {meeting.description && (
            <div className="pt-3 border-t border-slate-300/40 dark:border-slate-700/40">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                Agenda Summary
              </p>
              <p className="text-xs text-slate-700 dark:text-slate-300 line-clamp-3 italic break-words">
                "{meeting.description}"
              </p>
            </div>
          )}

          {meeting.attendees.length > 0 && (
            <div className="pt-3 border-t border-slate-300/40 dark:border-slate-700/40 flex items-center gap-2.5">
              <Users className="w-4 h-4 text-indigo-500 shrink-0" />
              <div className="flex flex-wrap gap-1.5">
                {meeting.attendees.map((a) => (
                  <span
                    key={a.id}
                    className="text-[11px] px-2.5 py-1 rounded-full bg-white/50 dark:bg-black/20 text-slate-700 dark:text-slate-200 font-medium break-words"
                  >
                    {a.name}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Action Controls */}
        <div className="flex flex-col gap-3.5">
          {meeting.type === "online" && meeting.meetingLink ? (
            <button
              type="button"
              onClick={handleJoin}
              className="w-full py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm sm:text-base shadow-neu-raised dark:shadow-neu-dark-raised flex items-center justify-center gap-2 transition-all transform active:scale-98 min-h-[50px]"
            >
              <ExternalLink className="w-4 h-4 shrink-0" />
              <span>Launch Video Conference Now</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={dismissAlarm}
              className="w-full py-4 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm sm:text-base shadow-neu-raised dark:shadow-neu-dark-raised flex items-center justify-center gap-2 transition-all transform active:scale-98 min-h-[50px]"
            >
              <Check className="w-4 h-4 shrink-0" />
              <span>Check Into Meeting Room</span>
            </button>
          )}

          <div className="grid grid-cols-2 gap-3.5">
            <button
              type="button"
              onClick={() => snoozeAlarm(5)}
              className="py-3.5 px-4 rounded-2xl bg-[#E0E5EC] dark:bg-[#24272C] text-amber-600 dark:text-amber-400 shadow-neu-raised-sm dark:shadow-neu-dark-raised-sm hover:text-amber-700 active:shadow-neu-inset-sm font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all min-h-[44px]"
            >
              <RotateCcw className="w-4 h-4 shrink-0" />
              <span>Snooze (5 Mins)</span>
            </button>

            <button
              type="button"
              onClick={dismissAlarm}
              className="py-3.5 px-4 rounded-2xl bg-[#E0E5EC] dark:bg-[#24272C] text-slate-600 dark:text-slate-400 shadow-neu-raised-sm dark:shadow-neu-dark-raised-sm hover:text-rose-500 active:shadow-neu-inset-sm font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all min-h-[44px]"
            >
              <Check className="w-4 h-4 shrink-0" />
              <span>Dismiss Alert</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
