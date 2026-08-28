import React from "react";
import { MapPin } from "lucide-react";
import { VENUE_PRESETS } from "../types/meeting";
import { MiniMap } from "./MiniMap";

interface OfflineFieldsProps {
  locationName: string;
  roomNumber: string;
  address: string;
  onLocationChange: (loc: string) => void;
  onRoomChange: (room: string) => void;
  onAddressChange: (addr: string) => void;
  onSelectPresetVenue: (venue: typeof VENUE_PRESETS[0]) => void;
}

export const OfflineFields: React.FC<OfflineFieldsProps> = ({
  locationName,
  roomNumber,
  address,
  onLocationChange,
  onRoomChange,
  onAddressChange,
  onSelectPresetVenue,
}) => {
  return (
    <div className="p-5 sm:p-6 rounded-3xl bg-[#E0E5EC] dark:bg-[#24272C] shadow-neu-raised-sm dark:shadow-neu-dark-raised-sm border border-teal-500/20 flex flex-col gap-5">
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2 flex flex-col gap-2">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-teal-500 shrink-0" />
            <span>Venue / Building Name</span>
            <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Headquarters Tower, Level 42"
            value={locationName}
            onChange={(e) => onLocationChange(e.target.value)}
            className="w-full px-4 py-3.5 rounded-2xl bg-[#E0E5EC] dark:bg-[#24272C] text-slate-800 dark:text-slate-100 placeholder-slate-400 shadow-neu-inset dark:shadow-neu-dark-inset outline-none focus:ring-2 focus:ring-teal-500/40 text-sm font-medium transition-all min-h-[48px]"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
            Room / Suite #
          </label>
          <input
            type="text"
            placeholder="e.g. Room 4201"
            value={roomNumber}
            onChange={(e) => onRoomChange(e.target.value)}
            className="w-full px-4 py-3.5 rounded-2xl bg-[#E0E5EC] dark:bg-[#24272C] text-slate-800 dark:text-slate-100 placeholder-slate-400 shadow-neu-inset dark:shadow-neu-dark-inset outline-none focus:ring-2 focus:ring-teal-500/40 text-sm font-medium transition-all min-h-[48px]"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
          Physical Address / Street Directions
        </label>
        <input
          type="text"
          placeholder="e.g. 500 Howard Street, Innovation Suite, San Francisco, CA"
          value={address}
          onChange={(e) => onAddressChange(e.target.value)}
          className="w-full px-4 py-3.5 rounded-2xl bg-[#E0E5EC] dark:bg-[#24272C] text-slate-800 dark:text-slate-100 placeholder-slate-400 shadow-neu-inset dark:shadow-neu-dark-inset outline-none focus:ring-2 focus:ring-teal-500/40 text-sm font-medium transition-all min-h-[48px] break-words"
        />
      </div>

      <MiniMap
        selectedLocation={locationName}
        selectedRoom={roomNumber}
        onSelectVenue={onSelectPresetVenue}
      />
    </div>
  );
};
