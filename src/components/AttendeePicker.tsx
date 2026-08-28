import React, { useState } from "react";
import { Users, Plus, X } from "lucide-react";
import { Attendee } from "../types/meeting";
import { soundEngine } from "../utils/soundEngine";

interface AttendeePickerProps {
  attendees: Attendee[];
  onAddAttendee: (attendee: Attendee) => void;
  onRemoveAttendee: (id: string) => void;
}

export const AttendeePicker: React.FC<AttendeePickerProps> = ({
  attendees,
  onAddAttendee,
  onRemoveAttendee,
}) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    soundEngine.playHapticClick();

    const colors = ["#6366F1", "#0D9488", "#EC4899", "#F59E0B", "#8B5CF6", "#3B82F6", "#10B981"];
    const avatarColor = colors[Math.floor(Math.random() * colors.length)];

    const newAtt: Attendee = {
      id: `att-${Date.now()}`,
      name: name.trim(),
      email: email.trim() || `${name.toLowerCase().replace(/\s+/g, ".")}@team.io`,
      avatarColor,
    };

    onAddAttendee(newAtt);
    setName("");
    setEmail("");
  };

  return (
    <div className="flex flex-col gap-2.5">
      <label className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
        <Users className="w-4 h-4 text-indigo-500 shrink-0" />
        <span>Participants ({attendees.length})</span>
      </label>
      
      {/* Input Row */}
      <div className="flex items-center gap-2.5">
        <input
          type="text"
          placeholder="Name or Email..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              handleAdd(e);
            }
          }}
          className="flex-1 px-4 py-3 rounded-2xl bg-[#E0E5EC] dark:bg-[#24272C] text-slate-800 dark:text-slate-100 placeholder-slate-400 shadow-neu-inset-sm dark:shadow-neu-dark-inset-sm outline-none text-xs font-medium min-h-[44px] min-w-0"
        />
        <button
          type="button"
          onClick={handleAdd}
          className="flex items-center justify-center px-4 py-3 rounded-2xl bg-[#E0E5EC] dark:bg-[#24272C] shadow-neu-raised-sm dark:shadow-neu-dark-raised-sm hover:text-indigo-600 active:shadow-neu-inset-sm text-xs font-bold transition-all text-slate-600 dark:text-slate-300 shrink-0 min-h-[44px]"
        >
          <Plus className="w-3.5 h-3.5 mr-1" /> Add
        </button>
      </div>

      {/* Chip Badges Container */}
      <div className="flex flex-wrap gap-2 pt-1 min-h-[36px]">
        {attendees.map((att) => (
          <span
            key={att.id}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#E0E5EC] dark:bg-[#24272C] shadow-neu-raised-sm dark:shadow-neu-dark-raised-sm text-xs font-medium text-slate-700 dark:text-slate-200 break-words"
          >
            <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: att.avatarColor }} />
            <span className="truncate max-w-[130px]">{att.name}</span>
            <button
              type="button"
              onClick={() => {
                soundEngine.playHapticClick();
                onRemoveAttendee(att.id);
              }}
              className="hover:text-rose-500 ml-0.5 p-0.5"
            >
              <X className="w-3 h-3" />
            </button>
          </span>
        ))}
      </div>
    </div>
  );
};
