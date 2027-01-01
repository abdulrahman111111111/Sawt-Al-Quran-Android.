import { X } from 'lucide-react';
import type { PlayerSettings } from '../types/quran';

interface SettingsModalProps {
  open: boolean;
  settings: PlayerSettings;
  onClose: () => void;
  onUpdate: (partial: Partial<PlayerSettings>) => void;
}

export function SettingsModal({ open, settings, onClose, onUpdate }: SettingsModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#101318]/45 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-modal-title"
    >
      <div className="glass-iridescent-rim rounded-[30px] w-full max-w-md p-6 space-y-5">
        <div className="flex items-center justify-between">
          <h2 id="settings-modal-title" className="text-lg font-semibold text-[#252b32]">
            Display &amp; Playback Settings
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close settings"
            className="glass-crystal-clear w-9 h-9 rounded-full flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-4">
          <label className="flex items-center justify-between gap-4 cursor-pointer">
            <div>
              <div className="text-sm font-medium text-[#252b32]">Dark Graphite Player</div>
              <div className="text-xs text-[#68737d]">Use translucent obsidian glass in Full Player</div>
            </div>
            <input
              type="checkbox"
              checked={settings.darkPlayerTheme}
              onChange={(e) => onUpdate({ darkPlayerTheme: e.target.checked })}
              className="w-5 h-5 accent-[#629bfa] cursor-pointer"
            />
          </label>

          <label className="flex items-center justify-between gap-4 cursor-pointer">
            <div>
              <div className="text-sm font-medium text-[#252b32]">Reduced Motion</div>
              <div className="text-xs text-[#68737d]">Calm animations &amp; static waveform rendering</div>
            </div>
            <input
              type="checkbox"
              checked={settings.reducedMotion}
              onChange={(e) => onUpdate({ reducedMotion: e.target.checked })}
              className="w-5 h-5 accent-[#629bfa] cursor-pointer"
            />
          </label>

          <div className="pt-2 border-t border-[#c5d0d6]/60">
            <div className="text-sm font-medium text-[#252b32] mb-2">MP3Quran API Source</div>
            <div className="grid grid-cols-2 gap-2">
              {(['v4', 'v3'] as const).map((ver) => (
                <button
                  key={ver}
                  type="button"
                  onClick={() => onUpdate({ apiSource: ver })}
                  className={`min-h-[42px] rounded-full text-xs font-semibold cursor-pointer ${
                    settings.apiSource === ver
                      ? 'obsidian-dark-control text-white'
                      : 'glass-crystal-clear text-[#252b32]'
                  }`}
                >
                  API {ver.toUpperCase()} {ver === 'v4' ? '(Primary)' : '(Compat)'}
                </button>
              ))}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="obsidian-prism-pill liquid-press w-full min-h-[46px] text-sm font-semibold cursor-pointer"
        >
          Done
        </button>
      </div>
    </div>
  );
}
