import React, { useState } from "react";
import { 
  CheckCircle2, 
  Calendar, 
  Clock, 
  Video, 
  MapPin, 
  Download, 
  Copy, 
  Check, 
  ExternalLink, 
  Bell, 
  X, 
  Music, 
  Users, 
  ShieldAlert,
  FileAudio
} from "lucide-react";
import { useMeetingContext } from "../context/MeetingContext";
import { downloadICSFile, getGoogleCalendarUrl, generateInviteSummaryText } from "../utils/calendarExport";
import { SOUNDTRACKS, PLATFORM_CONFIGS } from "../types/meeting";
import { soundEngine } from "../utils/soundEngine";

export const ConfirmationModal: React.FC = () => {
  const { 
    latestScheduledMeeting, 
    closeConfirmationModal, 
    triggerAlarmForMeeting, 
    showToast 
  } = useMeetingContext();

  const [copiedSummary, setCopiedSummary] = useState(false);

  if (!latestScheduledMeeting) return null;

  const meeting = latestScheduledMeeting;
  const dateObj = new Date(meeting.dateTime);
  const formattedDate = dateObj.toLocaleDateString("en-US", { 
    weekday: "long", 
    month: "short", 
    day: "numeric", 
    year: "numeric" 
  });
  const formattedTime = dateObj.toLocaleTimeString("en-US", { 
    hour: "numeric", 
    minute: "2-digit", 
    hour12: true 
  });

  const isCustomTrack = meeting.soundtrackId === "custom";
  const trackName = isCustomTrack 
    ? (meeting.customAudioName || "Custom Audio")
    : (SOUNDTRACKS.find((s) => s.id === meeting.soundtrackId)?.name || "Zen Harmony");

  const handleCopySummary = () => {
    soundEngine.playHapticClick();
    const text = generateInviteSummaryText(meeting);
    navigator.clipboard.writeText(text);
    setCopiedSummary(true);
    showToast("Meeting invitation copied to clipboard!", "success");
    setTimeout(() => setCopiedSummary(false), 2500);
  };

  const handleDownloadICS = () => {
    soundEngine.playHapticClick();
    downloadICSFile(meeting);
    showToast("Downloaded .ICS calendar file", "success");
  };

  const handleTestAlarm = () => {
    soundEngine.playHapticClick();
    closeConfirmationModal();
    triggerAlarmForMeeting(meeting);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/45 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-xl rounded-3xl bg-[#E0E5EC] dark:bg-[#24272C] p-6 sm:p-8 lg:p-9 shadow-neu-raised-lg dark:shadow-neu-dark-raised-lg border border-slate-300/50 dark:border-slate-700/50 transform transition-all animate-scaleUp max-h-[92vh] overflow-y-auto flex flex-col gap-6">
        
        {/* Close Button */}
        <button
          type="button"
          onClick={closeConfirmationModal}
          className="absolute top-6 right-6 p-2 rounded-2xl bg-[#E0E5EC] dark:bg-[#24272C] shadow-neu-raised-sm dark:shadow-neu-dark-raised-sm hover:text-rose-500 active:shadow-neu-inset-sm transition-all text-slate-500"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Success Header */}
        <div className="flex flex-col items-center text-center gap-2 pb-5 border-b border-slate-300/40 dark:border-slate-700/40">
          <div className="flex items-center justify-center w-16 h-16 rounded-3xl bg-[#E0E5EC] dark:bg-[#24272C] shadow-neu-raised dark:shadow-neu-dark-raised text-emerald-500 mb-1 animate-bounce">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-3.5 py-1 rounded-full border border-emerald-500/20 shadow-neu-inset-sm dark:shadow-neu-dark-inset-sm">
            Confirmed & Scheduled
          </span>
          <h3 className="text-xl sm:text-2xl font-extrabold text-slate-800 dark:text-slate-100 break-words mt-1">
            {meeting.title}
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 break-words">
            Your meeting has been saved with synchronized alert audio.
          </p>
        </div>

        {/* Details Inset Box */}
        <div className="p-5 rounded-3xl bg-[#E0E5EC] dark:bg-[#24272C] shadow-neu-inset dark:shadow-neu-dark-inset flex flex-col gap-4 text-xs sm:text-sm">
          
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200 font-medium">
              <Calendar className="w-4 h-4 text-indigo-500 shrink-0" />
              <span>{formattedDate}</span>
            </div>
            <div className="flex items-center gap-1.5 font-mono font-bold text-indigo-600 dark:text-indigo-400">
              <Clock className="w-4 h-4 shrink-0" />
              <span>{formattedTime} ({meeting.durationMinutes}m)</span>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-300/40 dark:border-slate-700/40 flex items-start gap-2.5">
            {meeting.type === "online" ? (
              <>
                <Video className="w-4 h-4 text-indigo-500 mt-0.5 shrink-0" />
                <div className="flex-1 min-w-0 flex flex-col gap-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-slate-700 dark:text-slate-200">
                      {PLATFORM_CONFIGS[meeting.onlinePlatform || "other"].name}
                    </span>
                    {meeting.passcode && (
                      <span className="text-[11px] font-mono bg-slate-300/40 dark:bg-slate-700/40 px-2 py-0.5 rounded-md shrink-0">
                        PIN: {meeting.passcode}
                      </span>
                    )}
                  </div>
                  <a
                    href={meeting.meetingLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline break-all font-mono"
                  >
                    {meeting.meetingLink}
                  </a>
                </div>
              </>
            ) : (
              <>
                <MapPin className="w-4 h-4 text-teal-500 mt-0.5 shrink-0" />
                <div className="flex flex-col gap-0.5">
                  <p className="font-bold text-slate-700 dark:text-slate-200 break-words">
                    {meeting.locationName} <span className="font-mono opacity-80">({meeting.roomNumber})</span>
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 break-words">{meeting.address}</p>
                </div>
              </>
            )}
          </div>

          <div className="pt-3 border-t border-slate-300/40 dark:border-slate-700/40 flex flex-wrap items-center justify-between gap-2">
            <span className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
              {isCustomTrack ? <FileAudio className="w-4 h-4 text-emerald-500 shrink-0" /> : <Music className="w-4 h-4 text-indigo-500 shrink-0" />}
              <span className="break-words">Soundtrack: <strong>{trackName}</strong></span>
            </span>
            <span className="flex items-center gap-1 text-slate-600 dark:text-slate-300 uppercase font-bold text-xs">
              <ShieldAlert className="w-3.5 h-3.5 text-amber-500" />
              <span>{meeting.priority}</span>
            </span>
          </div>

          {meeting.attendees.length > 0 && (
            <div className="pt-3 border-t border-slate-300/40 dark:border-slate-700/40 flex items-center gap-2.5">
              <Users className="w-4 h-4 text-indigo-500 shrink-0" />
              <div className="flex flex-wrap gap-1.5">
                {meeting.attendees.map((a) => (
                  <span
                    key={a.id}
                    className="text-xs px-2.5 py-1 rounded-full bg-white/50 dark:bg-black/20 text-slate-700 dark:text-slate-200 font-medium break-words"
                  >
                    {a.name}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <button
            type="button"
            onClick={handleDownloadICS}
            className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl bg-[#E0E5EC] dark:bg-[#24272C] text-slate-700 dark:text-slate-200 shadow-neu-raised-sm dark:shadow-neu-dark-raised-sm hover:text-indigo-600 dark:hover:text-indigo-400 active:shadow-neu-inset-sm font-bold text-xs sm:text-sm min-h-[48px] transition-all"
          >
            <Download className="w-4 h-4 text-indigo-500 shrink-0" />
            <span>Download .ICS (Apple / Outlook)</span>
          </button>

          <a
            href={getGoogleCalendarUrl(meeting)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => soundEngine.playHapticClick()}
            className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl bg-[#E0E5EC] dark:bg-[#24272C] text-slate-700 dark:text-slate-200 shadow-neu-raised-sm dark:shadow-neu-dark-raised-sm hover:text-indigo-600 dark:hover:text-indigo-400 active:shadow-neu-inset-sm font-bold text-xs sm:text-sm min-h-[48px] transition-all"
          >
            <ExternalLink className="w-4 h-4 text-indigo-500 shrink-0" />
            <span>Add to Google Calendar</span>
          </a>

          <button
            type="button"
            onClick={handleCopySummary}
            className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl bg-[#E0E5EC] dark:bg-[#24272C] text-slate-700 dark:text-slate-200 shadow-neu-raised-sm dark:shadow-neu-dark-raised-sm hover:text-indigo-600 dark:hover:text-indigo-400 active:shadow-neu-inset-sm font-bold text-xs sm:text-sm min-h-[48px] transition-all"
          >
            {copiedSummary ? <Check className="w-4 h-4 text-emerald-500 shrink-0" /> : <Copy className="w-4 h-4 shrink-0" />}
            <span>Copy Full Invite Text</span>
          </button>

          <button
            type="button"
            onClick={handleTestAlarm}
            className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl bg-amber-500/10 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/30 shadow-neu-raised-sm dark:shadow-neu-dark-raised-sm hover:bg-amber-500 hover:text-white active:shadow-neu-inset-sm font-bold text-xs sm:text-sm min-h-[48px] transition-all"
          >
            <Bell className="w-4 h-4 text-amber-500 animate-pulse shrink-0" />
            <span>Test Ringing Alarm Modal</span>
          </button>
        </div>

        {/* Master Done Button */}
        <div className="pt-2 border-t border-slate-300/40 dark:border-slate-700/40">
          <button
            type="button"
            onClick={closeConfirmationModal}
            className="w-full py-4 rounded-2xl bg-[#E0E5EC] dark:bg-[#24272C] text-indigo-600 dark:text-indigo-400 shadow-neu-raised dark:shadow-neu-dark-raised hover:text-indigo-700 dark:hover:text-indigo-300 active:shadow-neu-inset font-bold text-sm min-h-[48px] transition-all"
          >
            Done & Return to Dashboard
          </button>
        </div>

      </div>
    </div>
  );
};
