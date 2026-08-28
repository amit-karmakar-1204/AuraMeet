import React, { useState, useEffect } from "react";
import { 
  Video, 
  MapPin, 
  Clock, 
  Calendar, 
  Play, 
  Square, 
  Copy, 
  Check, 
  ExternalLink, 
  Bell, 
  Trash2, 
  Edit3, 
  Download,
  Users,
  KeyRound,
  FileAudio
} from "lucide-react";
import { Meeting, SOUNDTRACKS, PLATFORM_CONFIGS } from "../types/meeting";
import { useMeetingContext } from "../context/MeetingContext";
import { soundEngine } from "../utils/soundEngine";
import { downloadICSFile } from "../utils/calendarExport";

interface MeetingCardProps {
  meeting: Meeting;
}

export const MeetingCard: React.FC<MeetingCardProps> = ({ meeting }) => {
  const { 
    deleteMeeting, 
    triggerAlarmForMeeting, 
    setEditingMeeting, 
    previewingSoundtrack, 
    playPreview, 
    stopPreview, 
    showToast 
  } = useMeetingContext();

  const [copied, setCopied] = useState(false);
  const [countdownText, setCountdownText] = useState<string>("");
  const [isUrgentOrNow, setIsUrgentOrNow] = useState(false);

  useEffect(() => {
    const updateCountdown = () => {
      const targetTime = new Date(meeting.dateTime).getTime();
      const now = Date.now();
      const diffMs = targetTime - now;

      if (diffMs <= 0) {
        const pastMinutes = Math.floor(Math.abs(diffMs) / 60000);
        if (pastMinutes < meeting.durationMinutes) {
          setCountdownText("? Happening Now!");
          setIsUrgentOrNow(true);
        } else {
          setCountdownText("Completed");
          setIsUrgentOrNow(false);
        }
      } else {
        const totalMinutes = Math.floor(diffMs / 60000);
        const hours = Math.floor(totalMinutes / 60);
        const mins = totalMinutes % 60;
        const days = Math.floor(hours / 24);

        if (totalMinutes < 15) {
          setCountdownText(`In ${totalMinutes} mins`);
          setIsUrgentOrNow(true);
        } else if (hours < 24) {
          setCountdownText(hours > 0 ? `In ${hours}h ${mins}m` : `In ${mins}m`);
          setIsUrgentOrNow(false);
        } else {
          setCountdownText(`In ${days} day${days > 1 ? "s" : ""}`);
          setIsUrgentOrNow(false);
        }
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 10000);
    return () => clearInterval(interval);
  }, [meeting.dateTime, meeting.durationMinutes]);

  const dateObj = new Date(meeting.dateTime);
  const dateStr = dateObj.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
  const timeStr = dateObj.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true });

  const isCustomTrack = meeting.soundtrackId === "custom";
  const trackName = isCustomTrack 
    ? (meeting.customAudioName || "Custom Audio")
    : (SOUNDTRACKS.find((s) => s.id === meeting.soundtrackId)?.name || "Zen Harmony");
  const isPlayingTrack = previewingSoundtrack === meeting.soundtrackId;

  const handleCopyLink = () => {
    soundEngine.playHapticClick();
    const textToCopy = meeting.type === "online" 
      ? (meeting.meetingLink || "") 
      : `${meeting.locationName} (${meeting.roomNumber}), ${meeting.address}`;
    if (!textToCopy) return;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    showToast(meeting.type === "online" ? "Meeting URL copied!" : "Venue location copied!", "success");
    setTimeout(() => setCopied(false), 2000);
  };

  const priorityColors = {
    low: "text-slate-500 bg-slate-500/10 border-slate-500/20",
    medium: "text-blue-600 dark:text-blue-400 bg-blue-500/10 border-blue-500/20",
    high: "text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/20",
    urgent: "text-rose-600 dark:text-rose-400 bg-rose-500/10 border-rose-500/20",
  };

  return (
    <div className="rounded-3xl bg-[#E0E5EC] dark:bg-[#24272C] p-6 sm:p-7 shadow-neu-raised dark:shadow-neu-dark-raised border border-slate-300/30 dark:border-slate-800/30 transition-all hover:scale-[1.01] flex flex-col justify-between gap-5 min-h-[280px]">
      
      {/* Top Header Row */}
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full shadow-neu-inset-sm dark:shadow-neu-dark-inset-sm ${
              meeting.type === "online" 
                ? "text-indigo-600 dark:text-indigo-400 bg-indigo-500/10" 
                : "text-teal-600 dark:text-teal-400 bg-teal-500/10"
            }`}>
              {meeting.type === "online" ? <Video className="w-3.5 h-3.5 shrink-0" /> : <MapPin className="w-3.5 h-3.5 shrink-0" />}
              <span>{meeting.type === "online" ? PLATFORM_CONFIGS[meeting.onlinePlatform || "other"].name : "In-Person"}</span>
            </span>

            <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border shadow-neu-inset-sm dark:shadow-neu-dark-inset-sm ${priorityColors[meeting.priority]}`}>
              {meeting.priority}
            </span>

            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {meeting.category}
            </span>
          </div>

          <span className={`text-xs font-mono font-bold px-3 py-1 rounded-full shadow-neu-inset-sm dark:shadow-neu-dark-inset-sm shrink-0 ${
            isUrgentOrNow 
              ? "text-rose-600 dark:text-rose-400 bg-rose-500/15 animate-pulse" 
              : "text-slate-600 dark:text-slate-300 bg-slate-300/30 dark:bg-slate-700/30"
          }`}>
            {countdownText}
          </span>
        </div>

        {/* Meeting Title */}
        <h3 className="text-base sm:text-lg font-bold text-slate-800 dark:text-slate-100 leading-snug break-words">
          {meeting.title}
        </h3>

        {/* Date & Time Row */}
        <div className="flex flex-wrap items-center gap-3.5 text-xs text-slate-600 dark:text-slate-300 font-medium">
          <span className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
            <span>{dateStr}</span>
          </span>
          <span className="flex items-center gap-1.5 font-mono">
            <Clock className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
            <span>{timeStr} ({meeting.durationMinutes}m)</span>
          </span>
        </div>

        {/* Details Box */}
        <div className="p-4 rounded-2xl bg-[#E0E5EC] dark:bg-[#24272C] shadow-neu-inset-sm dark:shadow-neu-dark-inset-sm text-xs flex flex-col gap-2 min-h-[52px]">
          {meeting.type === "online" ? (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-slate-600 dark:text-slate-300 font-mono text-xs break-all flex-1 min-w-0">
                {meeting.meetingLink}
              </span>
              {meeting.passcode && (
                <span className="text-[11px] font-mono text-slate-600 dark:text-slate-300 flex items-center gap-1 shrink-0 bg-slate-300/40 dark:bg-slate-700/40 px-2 py-0.5 rounded">
                  <KeyRound className="w-3 h-3" /> {meeting.passcode}
                </span>
              )}
            </div>
          ) : (
            <div className="flex flex-col gap-0.5">
              <p className="font-semibold text-slate-700 dark:text-slate-200 break-words">
                {meeting.locationName} <span className="text-[11px] opacity-75 font-mono">({meeting.roomNumber})</span>
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 break-words">{meeting.address}</p>
            </div>
          )}

          {meeting.description && (
            <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 pt-2 border-t border-slate-300/30 dark:border-slate-700/30 break-words">
              {meeting.description}
            </p>
          )}
        </div>
      </div>

      {/* Middle: Attendees & Soundtrack Preview Button */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div className="flex items-center gap-1.5 flex-wrap">
          {meeting.attendees.slice(0, 3).map((a) => (
            <div
              key={a.id}
              className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white shadow-sm shrink-0"
              style={{ backgroundColor: a.avatarColor }}
              title={`${a.name} (${a.email})`}
            >
              {a.name.charAt(0)}
            </div>
          ))}
          {meeting.attendees.length > 3 && (
            <span className="text-xs font-bold text-slate-500 ml-1">
              +{meeting.attendees.length - 3}
            </span>
          )}
          {meeting.attendees.length === 0 && (
            <span className="text-xs text-slate-400 flex items-center gap-1">
              <Users className="w-3.5 h-3.5" /> Solo
            </span>
          )}
        </div>

        {/* Soundtrack Preview Pill */}
        <button
          type="button"
          onClick={() => {
            if (isPlayingTrack) {
              stopPreview();
            } else {
              playPreview(meeting.soundtrackId, meeting.customAudioUrl);
            }
          }}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-medium transition-all max-w-[200px] min-h-[34px] ${
            isPlayingTrack
              ? "bg-indigo-600 text-white shadow-neu-inset-sm animate-pulse"
              : "bg-[#E0E5EC] dark:bg-[#24272C] text-slate-600 dark:text-slate-300 shadow-neu-raised-sm dark:shadow-neu-dark-raised-sm hover:text-indigo-600 active:shadow-neu-inset-sm"
          }`}
          title="Preview assigned alert soundtrack"
        >
          {isPlayingTrack ? <Square className="w-3 h-3 fill-current shrink-0" /> : <Play className="w-3 h-3 fill-current shrink-0" />}
          {isCustomTrack && <FileAudio className="w-3 h-3 shrink-0 text-emerald-500" />}
          <span className="truncate">{trackName}</span>
        </button>
      </div>

      {/* Bottom Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-300/40 dark:border-slate-700/40">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopyLink}
            title="Copy meeting details"
            className="p-2.5 rounded-xl bg-[#E0E5EC] dark:bg-[#24272C] shadow-neu-raised-sm dark:shadow-neu-dark-raised-sm hover:text-indigo-600 active:shadow-neu-inset-sm text-slate-600 dark:text-slate-300 transition-all min-h-[38px]"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => { soundEngine.playHapticClick(); downloadICSFile(meeting); }}
            title="Download Calendar .ICS"
            className="p-2.5 rounded-xl bg-[#E0E5EC] dark:bg-[#24272C] shadow-neu-raised-sm dark:shadow-neu-dark-raised-sm hover:text-indigo-600 active:shadow-neu-inset-sm text-slate-600 dark:text-slate-300 transition-all min-h-[38px]"
          >
            <Download className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => { soundEngine.playHapticClick(); setEditingMeeting(meeting); }}
            title="Edit meeting"
            className="p-2.5 rounded-xl bg-[#E0E5EC] dark:bg-[#24272C] shadow-neu-raised-sm dark:shadow-neu-dark-raised-sm hover:text-amber-500 active:shadow-neu-inset-sm text-slate-600 dark:text-slate-300 transition-all min-h-[38px]"
          >
            <Edit3 className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => deleteMeeting(meeting.id)}
            title="Delete meeting"
            className="p-2.5 rounded-xl bg-[#E0E5EC] dark:bg-[#24272C] shadow-neu-raised-sm dark:shadow-neu-dark-raised-sm hover:text-rose-500 active:shadow-neu-inset-sm text-slate-600 dark:text-slate-300 transition-all min-h-[38px]"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => { soundEngine.playHapticClick(); triggerAlarmForMeeting(meeting); }}
            title="Trigger alarm test modal with custom soundtrack"
            className="p-2.5 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 shadow-neu-raised-sm dark:shadow-neu-dark-raised-sm hover:bg-amber-500 hover:text-white active:shadow-neu-inset-sm text-xs font-bold transition-all min-h-[38px] flex items-center gap-1.5"
          >
            <Bell className="w-4 h-4" />
            <span className="hidden sm:inline">Test</span>
          </button>

          {meeting.type === "online" && meeting.meetingLink ? (
            <a
              href={meeting.meetingLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundEngine.playHapticClick()}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-neu-raised-sm text-xs font-bold transition-all min-h-[38px]"
            >
              <span>Join</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          ) : (
            <button
              type="button"
              onClick={handleCopyLink}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white shadow-neu-raised-sm text-xs font-bold transition-all min-h-[38px]"
            >
              <span>Venue</span>
              <MapPin className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

    </div>
  );
};
