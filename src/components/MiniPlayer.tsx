import { Pause, Play, Maximize2 } from 'lucide-react';
import { formatPlaybackTime } from '../utils/quranLogic';
import type { Reciter, SurahInfo } from '../types/quran';

interface MiniPlayerProps {
  reciter: Reciter;
  surah: SurahInfo;
  isPlaying: boolean;
  currentTimeSec: number;
  durationSec: number;
  onTogglePlay: () => void;
  onExpand: () => void;
}

export function MiniPlayer({
  reciter,
  surah,
  isPlaying,
  currentTimeSec,
  durationSec,
  onTogglePlay,
  onExpand,
}: MiniPlayerProps) {
  const progress = durationSec > 0 ? Math.min(100, (currentTimeSec / durationSec) * 100) : 0;

  return (
    <div
      className="fixed bottom-16 lg:bottom-5 left-3 right-3 lg:left-auto lg:right-6 lg:w-[400px] z-30"
      aria-label="Persistent audio mini-player"
    >
      <div className="glass-iridescent-rim rounded-[26px] px-4 py-3 flex items-center gap-3 overflow-hidden">
        <button
          type="button"
          onClick={onExpand}
          aria-label={`Open full player for Surah ${surah.englishName}`}
          className="flex-1 text-left min-w-0 cursor-pointer focus-visible:outline-none"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-semibold text-[#252b32] truncate">
              {surah.number}. {surah.englishName}
            </span>
            <span className="text-[11px] font-medium text-[#68737d] tabular-nums shrink-0">
              {formatPlaybackTime(currentTimeSec)}
            </span>
          </div>
          <div
            dir="rtl"
            lang="ar"
            style={{ fontFamily: 'var(--font-arabic)' }}
            className="text-xs text-[#596470] truncate text-right"
          >
            {reciter.arabicName}
          </div>
          {/* Luminous progress hairline */}
          <div className="w-full h-1 rounded-full bg-[#c5d0d6]/60 mt-2 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${progress}%`,
                background: 'linear-gradient(90deg, #70E5F4 0%, #629BFA 50%, #A98BFA 100%)',
              }}
            />
          </div>
        </button>

        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={isPlaying ? 'Pause recitation' : 'Play recitation'}
          className="obsidian-dark-control liquid-press w-11 h-11 rounded-full flex items-center justify-center shrink-0 cursor-pointer"
        >
          {isPlaying ? (
            <Pause className="w-4 h-4 text-[#70e5f4]" />
          ) : (
            <Play className="w-4 h-4 text-[#70e5f4] fill-[#70e5f4] ml-0.5" />
          )}
        </button>

        <button
          type="button"
          onClick={onExpand}
          aria-label="Expand full player"
          className="glass-crystal-clear liquid-press w-9 h-9 rounded-full hidden sm:flex items-center justify-center text-[#252b32] shrink-0 cursor-pointer"
        >
          <Maximize2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
