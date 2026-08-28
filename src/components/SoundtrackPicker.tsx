import React, { useRef } from "react";
import { Music, Play, Square, Upload, FileAudio, Trash2 } from "lucide-react";
import { SoundtrackId, SOUNDTRACKS } from "../types/meeting";
import { soundEngine } from "../utils/soundEngine";
import { AudioVisualizer } from "./AudioVisualizer";

interface SoundtrackPickerProps {
  selectedId: SoundtrackId;
  customAudioUrl?: string;
  customAudioName?: string;
  previewingId: SoundtrackId | null;
  visualizerLevels: number[];
  onSelect: (id: SoundtrackId) => void;
  onCustomAudioUploaded: (dataUrl: string, fileName: string) => void;
  onRemoveCustomAudio: () => void;
  onPlayPreview: (id: SoundtrackId, customUrl?: string) => void;
  onStopPreview: () => void;
}

export const SoundtrackPicker: React.FC<SoundtrackPickerProps> = ({
  selectedId,
  customAudioUrl,
  customAudioName,
  previewingId,
  visualizerLevels,
  onSelect,
  onCustomAudioUploaded,
  onRemoveCustomAudio,
  onPlayPreview,
  onStopPreview,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    soundEngine.playHapticClick();
    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      if (dataUrl) {
        onCustomAudioUploaded(dataUrl, file.name);
        onSelect("custom");
        onPlayPreview("custom", dataUrl);
      }
    };
    reader.readAsDataURL(file);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const triggerUploadClick = () => {
    soundEngine.playHapticClick();
    fileInputRef.current?.click();
  };

  return (
    <div className="p-5 sm:p-6 rounded-3xl bg-[#E0E5EC] dark:bg-[#24272C] shadow-neu-raised-sm dark:shadow-neu-dark-raised-sm border border-indigo-500/20 flex flex-col gap-4">
      <input
        ref={fileInputRef}
        type="file"
        accept="audio/mp3,audio/wav,audio/ogg,audio/m4a,audio/aac,audio/*"
        onChange={handleFileUpload}
        className="hidden"
      />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
            <Music className="w-4 h-4 text-indigo-500 shrink-0" />
            <span>Custom Meetup Soundtrack & Alert Tone</span>
          </label>
          <p className="text-xs text-slate-500 dark:text-slate-400 break-words">
            Select a preset harmonic profile or upload your own custom audio file.
          </p>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <button
            type="button"
            onClick={triggerUploadClick}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#E0E5EC] dark:bg-[#24272C] text-indigo-600 dark:text-indigo-400 shadow-neu-raised-sm dark:shadow-neu-dark-raised-sm hover:text-indigo-700 dark:hover:text-indigo-300 active:shadow-neu-inset-sm font-bold text-xs transition-all shrink-0 min-h-[38px]"
            title="Upload custom audio file"
          >
            <Upload className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
            <span>Upload Audio</span>
          </button>

          <AudioVisualizer
            isPlaying={previewingId === selectedId}
            levels={visualizerLevels}
            color="bg-indigo-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
        {SOUNDTRACKS.map((track) => {
          const isSelected = selectedId === track.id;
          const isPlaying = previewingId === track.id;

          return (
            <div
              key={track.id}
              onClick={() => {
                soundEngine.playHapticClick();
                onSelect(track.id);
              }}
              className={`p-4 rounded-2xl cursor-pointer transition-all flex items-center justify-between gap-3 min-h-[76px] border ${
                isSelected
                  ? "bg-indigo-500/10 dark:bg-indigo-500/20 border-indigo-500 shadow-neu-inset-sm dark:shadow-neu-dark-inset-sm scale-[0.99]"
                  : "bg-[#E0E5EC] dark:bg-[#24272C] border-transparent shadow-neu-raised-sm dark:shadow-neu-dark-raised-sm hover:border-slate-300/60 active:shadow-neu-inset-sm"
              }`}
            >
              <div className="flex-1 min-w-0 flex flex-col gap-1">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: track.color }} />
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-100 break-words">{track.name}</span>
                  <span className="text-[9px] uppercase tracking-wider px-1.5 py-0.2 rounded bg-slate-300/40 dark:bg-slate-700/40 text-slate-600 dark:text-slate-300 font-semibold shrink-0">
                    {track.category}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1 leading-snug break-words">
                  {track.description}
                </p>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (isPlaying) {
                    onStopPreview();
                  } else {
                    onPlayPreview(track.id);
                  }
                }}
                title="Preview Audio"
                className={`flex items-center justify-center w-9 h-9 rounded-xl transition-all shrink-0 ${
                  isPlaying
                    ? "bg-indigo-600 text-white shadow-neu-inset-sm animate-pulse"
                    : "bg-[#E0E5EC] dark:bg-[#24272C] text-slate-600 dark:text-slate-300 shadow-neu-raised-sm dark:shadow-neu-dark-raised-sm hover:text-indigo-600 active:shadow-neu-inset-sm"
                }`}
              >
                {isPlaying ? <Square className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
              </button>
            </div>
          );
        })}

        {/* Custom Audio Slot */}
        {customAudioUrl ? (
          <div
            onClick={() => {
              soundEngine.playHapticClick();
              onSelect("custom");
            }}
            className={`p-4 rounded-2xl cursor-pointer transition-all flex items-center justify-between gap-3 min-h-[76px] border ${
              selectedId === "custom"
                ? "bg-emerald-500/10 dark:bg-emerald-500/20 border-emerald-500 shadow-neu-inset-sm dark:shadow-neu-dark-inset-sm scale-[0.99]"
                : "bg-[#E0E5EC] dark:bg-[#24272C] border-transparent shadow-neu-raised-sm dark:shadow-neu-dark-raised-sm hover:border-slate-300/60 active:shadow-neu-inset-sm"
            }`}
          >
            <div className="flex-1 min-w-0 flex flex-col gap-1">
              <div className="flex items-center gap-1.5 flex-wrap">
                <FileAudio className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate max-w-[120px]">
                  {customAudioName || "Custom Track"}
                </span>
                <span className="text-[9px] uppercase tracking-wider px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-bold shrink-0">
                  Custom
                </span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                Uploaded user audio file
              </p>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (previewingId === "custom") {
                    onStopPreview();
                  } else {
                    onPlayPreview("custom", customAudioUrl);
                  }
                }}
                title="Preview Custom Audio"
                className={`flex items-center justify-center w-9 h-9 rounded-xl transition-all shrink-0 ${
                  previewingId === "custom"
                    ? "bg-emerald-600 text-white shadow-neu-inset-sm animate-pulse"
                    : "bg-[#E0E5EC] dark:bg-[#24272C] text-slate-600 dark:text-slate-300 shadow-neu-raised-sm dark:shadow-neu-dark-raised-sm hover:text-emerald-600 active:shadow-neu-inset-sm"
                }`}
              >
                {previewingId === "custom" ? <Square className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  soundEngine.playHapticClick();
                  onRemoveCustomAudio();
                  onSelect("zen-chime");
                }}
                title="Remove Custom Audio"
                className="p-2 rounded-xl text-slate-400 hover:text-rose-500 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <div
            onClick={triggerUploadClick}
            className="p-4 rounded-2xl cursor-pointer transition-all flex items-center justify-center border-2 border-dashed border-slate-300/80 dark:border-slate-700/80 hover:border-indigo-500 dark:hover:border-indigo-400 bg-white/20 dark:bg-black/10 text-center group min-h-[76px]"
          >
            <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
              <Upload className="w-4 h-4 transition-transform group-hover:-translate-y-0.5 shrink-0" />
              <span className="text-xs font-bold">+ Add Custom Audio</span>
            </div>
          </div>
        )}
      </div>

    </div>
  );
};
