import React, { useState, useEffect } from "react";
import { 
  Video, 
  MapPin, 
  Calendar as CalendarIcon, 
  Clock, 
  X, 
  Sparkles, 
  AlignLeft, 
  ShieldAlert, 
  Tag
} from "lucide-react";
import { 
  MeetingType, 
  PriorityLevel, 
  NewMeetingFormData,
  SOUNDTRACKS,
  VENUE_PRESETS
} from "../types/meeting";
import { useMeetingContext } from "../context/MeetingContext";
import { soundEngine } from "../utils/soundEngine";
import { OnlineFields } from "./OnlineFields";
import { OfflineFields } from "./OfflineFields";
import { SoundtrackPicker } from "./SoundtrackPicker";
import { AttendeePicker } from "./AttendeePicker";
import { PresetTimePicker } from "./PresetTimePicker";

const INITIAL_FORM_STATE: NewMeetingFormData = {
  title: "",
  type: "online",
  date: "",
  time: "",
  durationMinutes: 45,
  description: "",
  priority: "medium",
  soundtrackId: "zen-chime",
  category: "Team Sync",
  attendees: [
    { id: "att-default-1", name: "Alex Rivera", email: "alex.r@company.io", avatarColor: "#6366F1" }
  ],
  onlinePlatform: "google-meet",
  meetingLink: "https://meet.google.com/aura-sync-pro",
  passcode: "",
  locationName: "Executive Boardroom Alpha",
  address: "Tower 1, Level 42, Innovation Suite",
  roomNumber: "Room 4201",
  coordinates: { lat: 37.7749, lng: -122.4194 },
};

const CATEGORIES = [
  "Team Sync",
  "1-on-1 Catchup",
  "Design Sprint",
  "Client Demo",
  "Engineering Sync",
  "Strategy & Planning",
  "Brainstorming"
];

export const SchedulerForm: React.FC = () => {
  const { 
    addMeeting, 
    showToast, 
    previewingSoundtrack, 
    playPreview, 
    stopPreview, 
    visualizerLevels,
    editingMeeting,
    updateMeeting,
    setEditingMeeting 
  } = useMeetingContext();

  const [formData, setFormData] = useState<NewMeetingFormData>(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const dateStr = tomorrow.toISOString().split("T")[0];
    return {
      ...INITIAL_FORM_STATE,
      date: dateStr,
      time: "10:00",
    };
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (editingMeeting) {
      const dt = new Date(editingMeeting.dateTime);
      const pad = (n: number) => n.toString().padStart(2, "0");
      setFormData({
        title: editingMeeting.title,
        type: editingMeeting.type,
        date: `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}`,
        time: `${pad(dt.getHours())}:${pad(dt.getMinutes())}`,
        durationMinutes: editingMeeting.durationMinutes,
        description: editingMeeting.description,
        priority: editingMeeting.priority,
        soundtrackId: editingMeeting.soundtrackId,
        customAudioUrl: editingMeeting.customAudioUrl,
        customAudioName: editingMeeting.customAudioName,
        category: editingMeeting.category,
        attendees: editingMeeting.attendees,
        onlinePlatform: editingMeeting.onlinePlatform || "google-meet",
        meetingLink: editingMeeting.meetingLink || "",
        passcode: editingMeeting.passcode || "",
        locationName: editingMeeting.locationName || VENUE_PRESETS[0].name,
        address: editingMeeting.address || VENUE_PRESETS[0].address,
        roomNumber: editingMeeting.roomNumber || VENUE_PRESETS[0].room,
        coordinates: editingMeeting.coordinates || { lat: 37.7749, lng: -122.4194 },
      });
    }
  }, [editingMeeting]);

  const handleTypeToggle = (newType: MeetingType) => {
    soundEngine.playHapticClick();
    setFormData((prev) => ({ ...prev, type: newType }));
  };

  const handleCustomAudioUploaded = (dataUrl: string, fileName: string) => {
    setFormData((prev) => ({
      ...prev,
      soundtrackId: "custom",
      customAudioUrl: dataUrl,
      customAudioName: fileName,
    }));
    showToast(`Custom alert audio "${fileName}" uploaded!`, "success");
  };

  const handleRemoveCustomAudio = () => {
    setFormData((prev) => ({
      ...prev,
      soundtrackId: "zen-chime",
      customAudioUrl: undefined,
      customAudioName: undefined,
    }));
    showToast("Custom audio removed", "info");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      showToast("Please enter a meeting title", "warning");
      return;
    }
    if (!formData.date || !formData.time) {
      showToast("Please select a valid date and time", "warning");
      return;
    }

    setIsSubmitting(true);
    soundEngine.playHapticClick();

    setTimeout(() => {
      if (editingMeeting) {
        const dateTime = new Date(`${formData.date}T${formData.time}:00`).toISOString();
        updateMeeting(editingMeeting.id, {
          title: formData.title,
          type: formData.type,
          dateTime,
          durationMinutes: formData.durationMinutes,
          description: formData.description,
          priority: formData.priority,
          soundtrackId: formData.soundtrackId,
          customAudioUrl: formData.customAudioUrl,
          customAudioName: formData.customAudioName,
          category: formData.category,
          attendees: formData.attendees,
          onlinePlatform: formData.type === "online" ? formData.onlinePlatform : undefined,
          meetingLink: formData.type === "online" ? formData.meetingLink : undefined,
          passcode: formData.type === "online" ? formData.passcode : undefined,
          locationName: formData.type === "offline" ? formData.locationName : undefined,
          address: formData.type === "offline" ? formData.address : undefined,
          roomNumber: formData.type === "offline" ? formData.roomNumber : undefined,
          coordinates: formData.type === "offline" ? formData.coordinates : undefined,
        });
      } else {
        addMeeting(formData);
      }
      setIsSubmitting(false);
    }, 200);
  };

  const selectedSoundtrackName = formData.soundtrackId === "custom" 
    ? (formData.customAudioName || "Custom Audio") 
    : (SOUNDTRACKS.find((s) => s.id === formData.soundtrackId)?.name || "Zen Harmony");

  return (
    <div className="w-full rounded-3xl bg-[#E0E5EC] dark:bg-[#24272C] p-6 sm:p-8 lg:p-10 shadow-neu-raised dark:shadow-neu-dark-raised border border-slate-300/30 dark:border-slate-800/30 flex flex-col gap-6 sm:gap-7 transition-all">
      
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-slate-300/40 dark:border-slate-700/40">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-800 dark:text-slate-100">
              {editingMeeting ? "Edit Scheduled Meeting" : "Schedule New Meeting"}
            </h2>
            {editingMeeting && (
              <span className="px-2.5 py-0.5 text-xs font-bold rounded-md bg-amber-500/20 text-amber-600 dark:text-amber-400">
                Editing
              </span>
            )}
          </div>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 break-words">
            Configure meeting logistics, participants, and custom notification soundtracks.
          </p>
        </div>

        {editingMeeting && (
          <button
            type="button"
            onClick={() => { soundEngine.playHapticClick(); setEditingMeeting(null); }}
            className="text-xs px-3.5 py-2 rounded-xl bg-[#E0E5EC] dark:bg-[#24272C] shadow-neu-raised-sm dark:shadow-neu-dark-raised-sm hover:text-rose-500 active:shadow-neu-inset-sm font-semibold shrink-0"
          >
            Cancel Edit
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6 sm:gap-7">
        
        {/* Title & Category */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          <div className="md:col-span-2 flex flex-col gap-2">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
              Meeting Title <span className="text-rose-500">*</span>
            </label>
            <div className="relative flex items-center min-w-0">
              <input
                type="text"
                required
                placeholder="e.g. Q4 Executive Strategy Sync"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-3.5 rounded-2xl bg-[#E0E5EC] dark:bg-[#24272C] text-slate-800 dark:text-slate-100 placeholder-slate-400 shadow-neu-inset dark:shadow-neu-dark-inset outline-none focus:ring-2 focus:ring-indigo-500/40 text-sm sm:text-base font-medium transition-all min-h-[48px] break-words"
              />
              {formData.title && (
                <button
                  type="button"
                  onClick={() => { soundEngine.playHapticClick(); setFormData({ ...formData, title: "" }); }}
                  className="absolute right-3.5 p-1.5 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
              <span>Category</span>
            </label>
            <select
              value={formData.category}
              onChange={(e) => { soundEngine.playHapticClick(); setFormData({ ...formData, category: e.target.value }); }}
              className="w-full px-4 py-3.5 rounded-2xl bg-[#E0E5EC] dark:bg-[#24272C] text-slate-800 dark:text-slate-100 shadow-neu-inset dark:shadow-neu-dark-inset outline-none focus:ring-2 focus:ring-indigo-500/40 text-sm font-medium transition-all appearance-none cursor-pointer min-h-[48px]"
            >
              {CATEGORIES.map((cat, idx) => (
                <option key={idx} value={cat} className="bg-[#E0E5EC] dark:bg-[#24272C] text-slate-800 dark:text-slate-100">
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Neumorphic Segmented Control: Online vs Offline */}
        <div className="flex flex-col gap-2.5">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
            Meeting Type & Delivery Method
          </label>
          
          <div className="p-2 rounded-2xl bg-[#E0E5EC] dark:bg-[#24272C] shadow-neu-inset-deep dark:shadow-neu-dark-inset-deep grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => handleTypeToggle("online")}
              className={`flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-xl text-sm sm:text-base font-bold min-h-[48px] transition-all duration-300 ${
                formData.type === "online"
                  ? "bg-[#E0E5EC] dark:bg-[#24272C] text-indigo-600 dark:text-indigo-400 shadow-neu-raised dark:shadow-neu-dark-raised scale-[0.99]"
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              }`}
            >
              <Video className={`w-4 h-4 shrink-0 ${formData.type === "online" ? "text-indigo-600 dark:text-indigo-400" : ""}`} />
              <span>Online Meeting</span>
              <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-semibold shrink-0">
                Virtual
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleTypeToggle("offline")}
              className={`flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-xl text-sm sm:text-base font-bold min-h-[48px] transition-all duration-300 ${
                formData.type === "offline"
                  ? "bg-[#E0E5EC] dark:bg-[#24272C] text-teal-600 dark:text-teal-400 shadow-neu-raised dark:shadow-neu-dark-raised scale-[0.99]"
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              }`}
            >
              <MapPin className={`w-4 h-4 shrink-0 ${formData.type === "offline" ? "text-teal-600 dark:text-teal-400" : ""}`} />
              <span>In-Person / Physical</span>
              <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-teal-500/10 text-teal-600 dark:text-teal-400 font-semibold shrink-0">
                On-Site
              </span>
            </button>
          </div>
        </div>

        {/* Conditional Online or Offline Section */}
        {formData.type === "online" ? (
          <OnlineFields
            platform={formData.onlinePlatform}
            meetingLink={formData.meetingLink}
            passcode={formData.passcode}
            onPlatformChange={(plat) => setFormData((prev) => ({ ...prev, onlinePlatform: plat }))}
            onLinkChange={(link) => setFormData((prev) => ({ ...prev, meetingLink: link }))}
            onPasscodeChange={(code) => setFormData((prev) => ({ ...prev, passcode: code }))}
            onCopySuccess={() => showToast("Meeting URL copied to clipboard!", "success")}
          />
        ) : (
          <OfflineFields
            locationName={formData.locationName}
            roomNumber={formData.roomNumber}
            address={formData.address}
            onLocationChange={(loc) => setFormData((prev) => ({ ...prev, locationName: loc }))}
            onRoomChange={(rm) => setFormData((prev) => ({ ...prev, roomNumber: rm }))}
            onAddressChange={(ad) => setFormData((prev) => ({ ...prev, address: ad }))}
            onSelectPresetVenue={(v) => setFormData((prev) => ({
              ...prev,
              locationName: v.name,
              address: v.address,
              roomNumber: v.room,
              coordinates: { lat: v.lat, lng: v.lng },
            }))}
          />
        )}

        {/* Date, Time & Duration Card */}
        <div className="p-5 sm:p-6 rounded-3xl bg-[#E0E5EC] dark:bg-[#24272C] shadow-neu-raised-sm dark:shadow-neu-dark-raised-sm flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                <CalendarIcon className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                <span>Date</span>
                <span className="text-rose-500">*</span>
              </label>
              <input
                type="date"
                required
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full px-4 py-3 rounded-2xl bg-[#E0E5EC] dark:bg-[#24272C] text-slate-800 dark:text-slate-100 shadow-neu-inset dark:shadow-neu-dark-inset outline-none focus:ring-2 focus:ring-indigo-500/40 text-sm font-medium transition-all min-h-[44px]"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                <span>Time</span>
                <span className="text-rose-500">*</span>
              </label>
              <input
                type="time"
                required
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                className="w-full px-4 py-3 rounded-2xl bg-[#E0E5EC] dark:bg-[#24272C] text-slate-800 dark:text-slate-100 shadow-neu-inset dark:shadow-neu-dark-inset outline-none focus:ring-2 focus:ring-indigo-500/40 text-sm font-medium transition-all min-h-[44px]"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                Duration (Minutes)
              </label>
              <select
                value={formData.durationMinutes}
                onChange={(e) => { soundEngine.playHapticClick(); setFormData({ ...formData, durationMinutes: parseInt(e.target.value) }); }}
                className="w-full px-4 py-3 rounded-2xl bg-[#E0E5EC] dark:bg-[#24272C] text-slate-800 dark:text-slate-100 shadow-neu-inset dark:shadow-neu-dark-inset outline-none focus:ring-2 focus:ring-indigo-500/40 text-sm font-medium transition-all appearance-none cursor-pointer min-h-[44px]"
              >
                <option value={15} className="bg-[#E0E5EC] dark:bg-[#24272C]">15 mins (Quick Standup)</option>
                <option value={30} className="bg-[#E0E5EC] dark:bg-[#24272C]">30 mins (Standard)</option>
                <option value={45} className="bg-[#E0E5EC] dark:bg-[#24272C]">45 mins (Focused)</option>
                <option value={60} className="bg-[#E0E5EC] dark:bg-[#24272C]">60 mins (1 Hour)</option>
                <option value={90} className="bg-[#E0E5EC] dark:bg-[#24272C]">90 mins (Deep Dive)</option>
              </select>
            </div>
          </div>

          <PresetTimePicker
            onSelectPreset={(date, time, label) => {
              setFormData((prev) => ({ ...prev, date, time }));
              showToast(`Time set to ${label}`, "info");
            }}
          />
        </div>

        {/* Custom Soundtrack Picker */}
        <SoundtrackPicker
          selectedId={formData.soundtrackId}
          customAudioUrl={formData.customAudioUrl}
          customAudioName={formData.customAudioName}
          previewingId={previewingSoundtrack}
          visualizerLevels={visualizerLevels}
          onSelect={(id) => setFormData((prev) => ({ ...prev, soundtrackId: id }))}
          onCustomAudioUploaded={handleCustomAudioUploaded}
          onRemoveCustomAudio={handleRemoveCustomAudio}
          onPlayPreview={playPreview}
          onStopPreview={stopPreview}
        />

        {/* Priority & Attendees Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col gap-2.5">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4 text-indigo-500 shrink-0" />
              <span>Priority Level</span>
            </label>
            <div className="grid grid-cols-4 gap-2">
              {(["low", "medium", "high", "urgent"] as PriorityLevel[]).map((lvl) => {
                const isSelected = formData.priority === lvl;
                const colors = {
                  low: "text-slate-500 dark:text-slate-400",
                  medium: "text-blue-500 dark:text-blue-400",
                  high: "text-amber-500 dark:text-amber-400",
                  urgent: "text-rose-500 dark:text-rose-400",
                };
                return (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => { soundEngine.playHapticClick(); setFormData({ ...formData, priority: lvl }); }}
                    className={`py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider min-h-[40px] transition-all ${
                      isSelected
                        ? `bg-[#E0E5EC] dark:bg-[#24272C] ${colors[lvl]} shadow-neu-inset dark:shadow-neu-dark-inset`
                        : "bg-[#E0E5EC] dark:bg-[#24272C] text-slate-500 shadow-neu-raised-sm dark:shadow-neu-dark-raised-sm hover:text-slate-700"
                    }`}
                  >
                    {lvl}
                  </button>
                );
              })}
            </div>
          </div>

          <AttendeePicker
            attendees={formData.attendees}
            onAddAttendee={(att) => setFormData((prev) => ({ ...prev, attendees: [...prev.attendees, att] }))}
            onRemoveAttendee={(id) => setFormData((prev) => ({ ...prev, attendees: prev.attendees.filter((a) => a.id !== id) }))}
          />
        </div>

        {/* Agenda / Description */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
              <AlignLeft className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
              <span>Agenda & Description</span>
            </label>
            <span className="text-xs text-slate-400 font-mono">{formData.description.length} chars</span>
          </div>

          <textarea
            rows={3}
            placeholder="Brief meeting objectives, preparation notes, or discussion points..."
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full px-4 py-3.5 rounded-2xl bg-[#E0E5EC] dark:bg-[#24272C] text-slate-800 dark:text-slate-100 placeholder-slate-400 shadow-neu-inset dark:shadow-neu-dark-inset outline-none focus:ring-2 focus:ring-indigo-500/40 text-sm font-medium transition-all resize-none min-h-[90px] break-words"
          />
        </div>

        {/* Bottom Action Bar */}
        <div className="pt-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 border-t border-slate-300/40 dark:border-slate-700/40">
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <Sparkles className="w-4 h-4 text-indigo-500 shrink-0" />
            <span className="break-words">Tone: <strong>{selectedSoundtrackName}</strong></span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => {
                soundEngine.playHapticClick();
                setFormData(INITIAL_FORM_STATE);
                showToast("Form reset to default", "info");
              }}
              className="flex-1 sm:flex-initial px-6 py-4 rounded-2xl bg-[#E0E5EC] dark:bg-[#24272C] text-slate-600 dark:text-slate-300 shadow-neu-raised dark:shadow-neu-dark-raised hover:text-slate-900 dark:hover:text-white active:shadow-neu-inset font-bold text-xs sm:text-sm min-h-[48px] transition-all"
            >
              Reset
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className={`flex-1 sm:flex-initial px-8 py-4 rounded-2xl font-bold text-sm sm:text-base min-h-[48px] transition-all flex items-center justify-center gap-2 ${
                isSubmitting
                  ? "bg-[#E0E5EC] dark:bg-[#24272C] text-indigo-600 shadow-neu-inset dark:shadow-neu-dark-inset scale-[0.98]"
                  : "bg-[#E0E5EC] dark:bg-[#24272C] text-indigo-600 dark:text-indigo-400 shadow-neu-raised-lg dark:shadow-neu-dark-raised-lg hover:shadow-neu-raised active:shadow-neu-inset active:scale-[0.97] hover:text-indigo-700 dark:hover:text-indigo-300"
              }`}
            >
              <CalendarIcon className="w-4 h-4 shrink-0" />
              <span>{editingMeeting ? "Save Changes" : "Schedule Meeting"}</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
