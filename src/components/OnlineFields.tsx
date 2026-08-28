import React, { useState } from "react";
import { Video, Link2, Copy, Check, ExternalLink, KeyRound, RefreshCw } from "lucide-react";
import { OnlinePlatform, PLATFORM_CONFIGS } from "../types/meeting";
import { soundEngine } from "../utils/soundEngine";

interface OnlineFieldsProps {
  platform: OnlinePlatform;
  meetingLink: string;
  passcode: string;
  onPlatformChange: (plat: OnlinePlatform) => void;
  onLinkChange: (link: string) => void;
  onPasscodeChange: (passcode: string) => void;
  onCopySuccess: () => void;
}

export const OnlineFields: React.FC<OnlineFieldsProps> = ({
  platform,
  meetingLink,
  passcode,
  onPlatformChange,
  onLinkChange,
  onPasscodeChange,
  onCopySuccess,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    soundEngine.playHapticClick();
    if (!meetingLink) return;
    navigator.clipboard.writeText(meetingLink);
    setCopied(true);
    onCopySuccess();
    setTimeout(() => setCopied(false), 2500);
  };

  const handleGenerate = () => {
    soundEngine.playHapticClick();
    const config = PLATFORM_CONFIGS[platform];
    const code = `${Math.random().toString(36).substring(2, 5)}-${Math.random().toString(36).substring(2, 6)}-${Math.random().toString(36).substring(2, 5)}`;
    onLinkChange(`${config.defaultUrlPrefix}${code}`);
  };

  return (
    <div className="p-5 sm:p-6 rounded-3xl bg-[#E0E5EC] dark:bg-[#24272C] shadow-neu-raised-sm dark:shadow-neu-dark-raised-sm border border-indigo-500/20 flex flex-col gap-5">
      
      {/* 1. Conference Platform Selection */}
      <div className="flex flex-col gap-2.5">
        <label className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
          Conference Platform
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5">
          {(Object.keys(PLATFORM_CONFIGS) as OnlinePlatform[]).map((p) => {
            const cfg = PLATFORM_CONFIGS[p];
            const isSelected = platform === p;
            return (
              <button
                key={p}
                type="button"
                onClick={() => {
                  soundEngine.playHapticClick();
                  onPlatformChange(p);
                }}
                className={`p-3 rounded-2xl text-xs font-semibold flex flex-col items-center justify-center gap-1.5 min-h-[64px] transition-all ${
                  isSelected
                    ? "bg-[#E0E5EC] dark:bg-[#24272C] text-indigo-600 dark:text-indigo-400 shadow-neu-inset dark:shadow-neu-dark-inset font-bold scale-[0.98]"
                    : "bg-[#E0E5EC] dark:bg-[#24272C] text-slate-600 dark:text-slate-400 shadow-neu-raised-sm dark:shadow-neu-dark-raised-sm hover:text-indigo-600"
                }`}
              >
                <Video className="w-4 h-4 shrink-0" style={{ color: cfg.color }} />
                <span className="text-center leading-tight break-words">{cfg.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Meeting Link & Actions */}
      <div className="flex flex-col gap-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
            <Link2 className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
            <span>Meeting Link / URL</span>
            <span className="text-rose-500">*</span>
          </label>
          <button
            type="button"
            onClick={handleGenerate}
            className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Generate Instant Room</span>
          </button>
        </div>

        {/* Input + Action Buttons Flex Container (Wrapping on small screens so nothing overlaps) */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="flex-1 min-w-0">
            <input
              type="url"
              required
              placeholder="https://meet.google.com/xyz-aura-sync"
              value={meetingLink}
              onChange={(e) => onLinkChange(e.target.value)}
              className="w-full px-4 py-3.5 rounded-2xl bg-[#E0E5EC] dark:bg-[#24272C] text-slate-800 dark:text-slate-100 placeholder-slate-400 shadow-neu-inset dark:shadow-neu-dark-inset outline-none focus:ring-2 focus:ring-indigo-500/40 text-sm font-mono transition-all min-h-[48px] break-all"
            />
          </div>

          <div className="flex items-center gap-2.5 shrink-0 justify-end">
            <button
              type="button"
              onClick={handleCopy}
              title="Copy Meeting URL"
              className="flex items-center justify-center w-12 h-12 rounded-2xl bg-[#E0E5EC] dark:bg-[#24272C] shadow-neu-raised dark:shadow-neu-dark-raised hover:text-indigo-600 dark:hover:text-indigo-400 active:shadow-neu-inset transition-all text-slate-600 dark:text-slate-300 shrink-0"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
            </button>

            {meetingLink && (
              <a
                href={meetingLink}
                target="_blank"
                rel="noopener noreferrer"
                title="Test Open Meeting Link"
                onClick={() => soundEngine.playHapticClick()}
                className="flex items-center justify-center w-12 h-12 rounded-2xl bg-[#E0E5EC] dark:bg-[#24272C] shadow-neu-raised dark:shadow-neu-dark-raised hover:text-indigo-600 dark:hover:text-indigo-400 active:shadow-neu-inset transition-all text-slate-600 dark:text-slate-300 shrink-0"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* 3. Passcode / PIN Field */}
      <div className="w-full sm:w-1/2 flex flex-col gap-2">
        <label className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
          <KeyRound className="w-3.5 h-3.5 text-slate-500 shrink-0" />
          <span>Passcode / PIN (Optional)</span>
        </label>
        <input
          type="text"
          placeholder="e.g. 849204 or AURA-SECURE"
          value={passcode}
          onChange={(e) => onPasscodeChange(e.target.value)}
          className="w-full px-4 py-3 rounded-2xl bg-[#E0E5EC] dark:bg-[#24272C] text-slate-800 dark:text-slate-100 placeholder-slate-400 shadow-neu-inset dark:shadow-neu-dark-inset outline-none focus:ring-2 focus:ring-indigo-500/40 text-xs font-mono transition-all min-h-[44px]"
        />
      </div>

    </div>
  );
};
