import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";
import { Meeting, NewMeetingFormData, SoundtrackId } from "../types/meeting";
import { INITIAL_MEETINGS } from "../utils/dummyData";
import { soundEngine } from "../utils/soundEngine";
import confetti from "canvas-confetti";

interface ToastInfo {
  id: string;
  text: string;
  type: "success" | "info" | "warning";
}

interface MeetingContextType {
  meetings: Meeting[];
  addMeeting: (data: NewMeetingFormData) => Meeting;
  updateMeeting: (id: string, updates: Partial<Meeting>) => void;
  deleteMeeting: (id: string) => void;
  
  // Real-time Alarm / Reminder
  activeAlarmMeeting: Meeting | null;
  triggerAlarmForMeeting: (meeting: Meeting) => void;
  dismissAlarm: () => void;
  snoozeAlarm: (minutes?: number) => void;

  // Theme & Audio Controls
  theme: "light" | "dark";
  toggleTheme: () => void;
  soundVolume: number;
  setSoundVolume: (vol: number) => void;
  previewingSoundtrack: SoundtrackId | null;
  playPreview: (id: SoundtrackId, customAudioUrl?: string) => void;
  stopPreview: () => void;
  visualizerLevels: number[];

  // Success Modal
  latestScheduledMeeting: Meeting | null;
  closeConfirmationModal: () => void;

  // Edit State
  editingMeeting: Meeting | null;
  setEditingMeeting: (m: Meeting | null) => void;

  // Toaster
  toasts: ToastInfo[];
  showToast: (text: string, type?: "success" | "info" | "warning") => void;
  removeToast: (id: string) => void;
}

const MeetingContext = createContext<MeetingContextType | undefined>(undefined);

const STORAGE_KEY = "aurameet_meetings_data_v1";
const THEME_KEY = "aurameet_theme_v1";
const VOLUME_KEY = "aurameet_volume_v1";

export const MeetingProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [meetings, setMeetings] = useState<Meeting[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // Fallback
    }
    return INITIAL_MEETINGS;
  });

  const [theme, setTheme] = useState<"light" | "dark">(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === "light" || saved === "dark") return saved;
      if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
        return "dark";
      }
    } catch {
      // Fallback
    }
    return "light";
  });

  const [soundVolume, setSoundVolumeState] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(VOLUME_KEY);
      if (saved) return parseFloat(saved);
    } catch {
      // Fallback
    }
    return 0.8;
  });

  const [previewingSoundtrack, setPreviewingSoundtrack] = useState<SoundtrackId | null>(null);
  const [visualizerLevels, setVisualizerLevels] = useState<number[]>([0, 0, 0, 0, 0]);
  const [activeAlarmMeeting, setActiveAlarmMeeting] = useState<Meeting | null>(null);
  const [latestScheduledMeeting, setLatestScheduledMeeting] = useState<Meeting | null>(null);
  const [editingMeeting, setEditingMeeting] = useState<Meeting | null>(null);
  const [toasts, setToasts] = useState<ToastInfo[]>([]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(meetings));
  }, [meetings]);

  const setSoundVolume = (vol: number) => {
    setSoundVolumeState(vol);
    localStorage.setItem(VOLUME_KEY, vol.toString());
  };

  useEffect(() => {
    soundEngine.setVisualizerCallback((levels) => {
      setVisualizerLevels(levels);
    });
    return () => soundEngine.setVisualizerCallback(undefined);
  }, []);

  const toggleTheme = () => {
    soundEngine.playHapticClick();
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const showToast = useCallback((text: string, type: "success" | "info" | "warning" = "info") => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`;
    setToasts((prev) => [...prev, { id, text, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const playPreview = (id: SoundtrackId, customAudioUrl?: string) => {
    soundEngine.playHapticClick();
    setPreviewingSoundtrack(id);
    const duration = soundEngine.playSoundtrack(id, soundVolume, customAudioUrl);
    setTimeout(() => {
      setPreviewingSoundtrack((curr) => (curr === id ? null : curr));
    }, duration);
  };

  const stopPreview = () => {
    soundEngine.stopAlarm();
    setPreviewingSoundtrack(null);
  };

  const triggerAlarmForMeeting = useCallback((meeting: Meeting) => {
    setActiveAlarmMeeting(meeting);
    soundEngine.startAlarmLoop(meeting.soundtrackId, soundVolume, meeting.customAudioUrl);
  }, [soundVolume]);

  const dismissAlarm = useCallback(() => {
    soundEngine.playHapticClick();
    soundEngine.stopAlarm();
    if (activeAlarmMeeting) {
      setMeetings((prev) =>
        prev.map((m) =>
          m.id === activeAlarmMeeting.id ? { ...m, reminded: true, snoozedUntil: undefined } : m
        )
      );
      showToast(`Meeting reminder dismissed for "${activeAlarmMeeting.title}"`, "info");
    }
    setActiveAlarmMeeting(null);
  }, [activeAlarmMeeting, showToast]);

  const snoozeAlarm = useCallback((minutes = 5) => {
    soundEngine.playHapticClick();
    soundEngine.stopAlarm();
    if (activeAlarmMeeting) {
      const snoozeTime = new Date(Date.now() + minutes * 60 * 1000).toISOString();
      setMeetings((prev) =>
        prev.map((m) =>
          m.id === activeAlarmMeeting.id
            ? { ...m, reminded: false, snoozedUntil: snoozeTime }
            : m
        )
      );
      showToast(`Snoozed "${activeAlarmMeeting.title}" for ${minutes} minutes`, "warning");
    }
    setActiveAlarmMeeting(null);
  }, [activeAlarmMeeting, showToast]);

  const addMeeting = (data: NewMeetingFormData): Meeting => {
    soundEngine.playHapticClick();
    const dateTime = new Date(`${data.date}T${data.time}:00`).toISOString();

    const newMeeting: Meeting = {
      id: `meet-${Date.now()}`,
      title: data.title.trim(),
      type: data.type,
      dateTime,
      durationMinutes: data.durationMinutes,
      description: data.description.trim(),
      priority: data.priority,
      soundtrackId: data.soundtrackId,
      customAudioUrl: data.customAudioUrl,
      customAudioName: data.customAudioName,
      category: data.category,
      attendees: data.attendees,
      onlinePlatform: data.type === "online" ? data.onlinePlatform : undefined,
      meetingLink: data.type === "online" ? data.meetingLink : undefined,
      passcode: data.type === "online" ? data.passcode : undefined,
      locationName: data.type === "offline" ? data.locationName : undefined,
      address: data.type === "offline" ? data.address : undefined,
      roomNumber: data.type === "offline" ? data.roomNumber : undefined,
      coordinates: data.type === "offline" ? data.coordinates : undefined,
      createdAt: new Date().toISOString(),
      status: "scheduled",
      reminded: false,
    };

    setMeetings((prev) => [newMeeting, ...prev]);
    setLatestScheduledMeeting(newMeeting);

    try {
      confetti({
        particleCount: 75,
        spread: 65,
        origin: { y: 0.6 },
        colors: ["#4F46E5", "#0D9488", "#7C3AED", "#F59E0B", "#E11D48"],
      });
    } catch {
      // Fallback
    }

    showToast(`Meeting "${newMeeting.title}" scheduled successfully!`, "success");
    return newMeeting;
  };

  const updateMeeting = (id: string, updates: Partial<Meeting>) => {
    soundEngine.playHapticClick();
    setMeetings((prev) =>
      prev.map((m) => (m.id === id ? { ...m, ...updates } : m))
    );
    showToast("Meeting details updated", "success");
    setEditingMeeting(null);
  };

  const deleteMeeting = (id: string) => {
    soundEngine.playHapticClick();
    const meetingToDelete = meetings.find((m) => m.id === id);
    setMeetings((prev) => prev.filter((m) => m.id !== id));
    if (meetingToDelete) {
      showToast(`Removed "${meetingToDelete.title}"`, "info");
    }
  };

  const closeConfirmationModal = () => {
    soundEngine.playHapticClick();
    setLatestScheduledMeeting(null);
  };

  return (
    <MeetingContext.Provider
      value={{
        meetings,
        addMeeting,
        updateMeeting,
        deleteMeeting,
        activeAlarmMeeting,
        triggerAlarmForMeeting,
        dismissAlarm,
        snoozeAlarm,
        theme,
        toggleTheme,
        soundVolume,
        setSoundVolume,
        previewingSoundtrack,
        playPreview,
        stopPreview,
        visualizerLevels,
        latestScheduledMeeting,
        closeConfirmationModal,
        editingMeeting,
        setEditingMeeting,
        toasts,
        showToast,
        removeToast,
      }}
    >
      {children}
    </MeetingContext.Provider>
  );
};

export const useMeetingContext = () => {
  const context = useContext(MeetingContext);
  if (!context) {
    throw new Error("useMeetingContext must be used within a MeetingProvider");
  }
  return context;
};
