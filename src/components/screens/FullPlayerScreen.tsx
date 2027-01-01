import { useEffect, useRef } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Gauge,
  Moon,
  Pause,
  Play,
  Repeat,
  RotateCcw,
  RotateCw,
  SkipBack,
  SkipForward,
  Sun,
  Timer,
} from 'lucide-react';
import { CrystalMedallion } from '../LiquidGlass';
import { formatPlaybackTime } from '../../utils/quranLogic';
import type {
  AyahTiming,
  PlayerSettings,
  QuranVerse,
  Reciter,
  SurahInfo,
} from '../../types/quran';

interface FullPlayerScreenProps {
  reciter: Reciter;
  moshafName: string;
  surah: SurahInfo;
  isPlaying: boolean;
  currentTimeSec: number;
  durationSec: number;
  audioError: string | null;
  verses: QuranVerse[];
  versesSource: 'live-api' | 'bundled' | 'unavailable';
  timings: AyahTiming[];
  activeAyah: number | null;
  syncEnabled: boolean;
  settings: PlayerSettings;
  sleepRemainingSec: number | null;
  onBack: () => void;
  onTogglePlay: () => void;
  onSeek: (timeSec: number) => void;
  onPrevSurah: () => void;
  onNextSurah: () => void;
  onSkipDelta: (deltaSec: number) => void;
  onCycleRepeat: () => void;
  onCycleSpeed: () => void;
  onCycleSleepTimer: () => void;
  onToggleSync: () => void;
  onSelectAyah: (ayahNumber: number) => void;
  onToggleDarkPlayerTheme: () => void;
  onDownloadCurrent: () => void;
}

export function FullPlayerScreen({
  reciter,
  moshafName,
  surah,
  isPlaying,
  currentTimeSec,
  durationSec,
  audioError,
  verses,
  versesSource,
  timings,
  activeAyah,
  syncEnabled,
  settings,
  sleepRemainingSec,
  onBack,
  onTogglePlay,
  onSeek,
  onPrevSurah,
  onNextSurah,
  onSkipDelta,
  onCycleRepeat,
  onCycleSpeed,
  onCycleSleepTimer,
  onToggleSync,
  onSelectAyah,
  onToggleDarkPlayerTheme,
  onDownloadCurrent,
}: FullPlayerScreenProps) {
  const dark = settings.darkPlayerTheme;
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const activeVerseRef = useRef<HTMLButtonElement | null>(null);

  // Auto-scroll highlighted verse into view smoothly when active ayah changes
  useEffect(() => {
    if (syncEnabled && activeAyah && activeVerseRef.current) {
      activeVerseRef.current.scrollIntoView({
        behavior: settings.reducedMotion ? 'auto' : 'smooth',
        block: 'center',
      });
    }
  }, [activeAyah, syncEnabled, settings.reducedMotion]);

  // Luminous Liquid Glass waveform visualizer (calm, serene motion)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let phase = 0;

    const render = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const barCount = 52;
      const gap = w / barCount;
      const progressRatio = durationSec > 0 ? currentTimeSec / durationSec : 0;

      for (let i = 0; i < barCount; i++) {
        const norm = i / barCount;
        const envelope = Math.sin(norm * Math.PI);
        const waveA = Math.sin(norm * 14 + phase);
        const waveB = Math.cos(norm * 9 - phase * 0.7);
        const energy = isPlaying && !settings.reducedMotion
          ? 0.25 + Math.abs(waveA * 0.52 + waveB * 0.28)
          : 0.16 + Math.abs(Math.sin(norm * 10) * 0.22);

        const barH = Math.max(4, h * 0.76 * envelope * energy);
        const x = i * gap + gap * 0.22;
        const y = (h - barH) / 2;
        const barW = Math.max(2.5, gap * 0.44);

        const isPlayed = norm <= progressRatio;
        if (isPlayed) {
          const grad = ctx.createLinearGradient(0, y, 0, y + barH);
          grad.addColorStop(0, '#70E5F4');
          grad.addColorStop(0.5, '#629BFA');
          grad.addColorStop(1, '#A98BFA');
          ctx.fillStyle = grad;
        } else {
          ctx.fillStyle = dark
            ? 'rgba(245, 250, 255, 0.22)'
            : 'rgba(104, 115, 125, 0.28)';
        }

        ctx.beginPath();
        ctx.roundRect(x, y, barW, barH, barW / 2);
        ctx.fill();
      }

      if (isPlaying && !settings.reducedMotion) {
        phase += 0.045;
        rafId = requestAnimationFrame(render);
      }
    };

    render();
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isPlaying, currentTimeSec, durationSec, dark, settings.reducedMotion]);

  const panelClass = dark ? 'glass-obsidian-panel text-[#f5faff]' : 'glass-iridescent-rim text-[#252b32]';
  const subTextClass = dark ? 'text-[#b6c2cf]' : 'text-[#68737d]';
  const controlBtnClass = dark
    ? 'bg-white/10 hover:bg-white/18 border border-white/18 text-[#f5faff]'
    : 'glass-crystal-clear text-[#252b32]';

  const currentAyahIndex = activeAyah ? Math.max(0, verses.findIndex((v) => v.ayahNumber === activeAyah)) : 0;

  return (
    <div
      className={`min-h-[calc(100vh-4rem)] w-full px-4 sm:px-6 lg:px-8 pt-6 pb-20 transition-colors duration-300 animate-screen-enter ${
        dark ? 'graphite-environment text-[#f5faff]' : 'pearl-environment text-[#252b32]'
      }`}
    >
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            aria-label="Go back"
            className={`${controlBtnClass} liquid-press min-h-[44px] px-4 rounded-full text-xs font-semibold flex items-center gap-1.5 cursor-pointer`}
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back</span>
          </button>

          <div className="text-center min-w-0">
            <h1
              dir="rtl"
              lang="ar"
              style={{ fontFamily: 'var(--font-quran)' }}
              className={`text-xl sm:text-2xl truncate ${dark ? 'text-white' : 'text-[#1e242c]'}`}
            >
              سورة {surah.arabicName}
            </h1>
            <p className={`text-xs truncate ${subTextClass}`}>
              {surah.englishName} · {moshafName}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleDarkPlayerTheme}
              aria-label={dark ? 'Switch player to pearl light glass' : 'Switch player to graphite dark glass'}
              className={`${controlBtnClass} liquid-press w-11 h-11 rounded-full flex items-center justify-center cursor-pointer`}
            >
              {dark ? <Sun className="w-4 h-4 text-[#ffc29c]" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={onDownloadCurrent}
              aria-label="Download current surah for offline listening"
              className={`${controlBtnClass} liquid-press w-11 h-11 rounded-full flex items-center justify-center cursor-pointer`}
            >
              <Download className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Main 2-column layout: Player Controls + Authentic Uthmani Verses */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Crystal Medallion, Waveform, Transport */}
          <div className={`lg:col-span-5 ${panelClass} rounded-[34px] p-6 sm:p-8 flex flex-col items-center justify-between gap-6`}>
            <div className="pt-2">
              <CrystalMedallion
                arabicName={reciter.arabicName}
                size="xl"
                active={isPlaying}
                dark={dark}
              />
            </div>

            <div className="w-full space-y-3">
              {/* Real-time Audio Waveform */}
              <div className="w-full">
                <canvas
                  ref={canvasRef}
                  width={480}
                  height={76}
                  data-testid="waveform-canvas"
                  className="w-full h-[68px]"
                />
              </div>

              {/* Timeline Scrubber */}
              <div className="space-y-1.5">
                <input
                  type="range"
                  min={0}
                  max={durationSec > 0 ? durationSec : 100}
                  step={0.5}
                  value={Math.min(currentTimeSec, durationSec > 0 ? durationSec : 100)}
                  onChange={(e) => onSeek(Number(e.target.value))}
                  aria-label="Playback position"
                  className="w-full accent-[#70e5f4] cursor-pointer"
                />
                <div className={`flex items-center justify-between text-xs tabular-nums ${subTextClass}`}>
                  <span>{formatPlaybackTime(currentTimeSec)}</span>
                  <span>{formatPlaybackTime(durationSec)}</span>
                </div>
              </div>

              {audioError && (
                <p className="text-xs text-[#e98d9b] text-center">{audioError}</p>
              )}
            </div>

            {/* Primary Transport Controls */}
            <div className="flex items-center justify-center gap-3 sm:gap-4 w-full">
              <button
                type="button"
                onClick={onPrevSurah}
                aria-label="Previous surah"
                className={`${controlBtnClass} liquid-press w-11 h-11 rounded-full flex items-center justify-center cursor-pointer`}
              >
                <SkipBack className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onSkipDelta(-10)}
                aria-label="Rewind 10 seconds"
                className={`${controlBtnClass} liquid-press w-11 h-11 rounded-full flex items-center justify-center cursor-pointer`}
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onTogglePlay}
                aria-label={isPlaying ? 'Pause' : 'Play'}
                className="obsidian-prism-pill liquid-press w-16 h-16 rounded-full flex items-center justify-center cursor-pointer shrink-0"
              >
                {isPlaying ? (
                  <Pause className="w-6 h-6 text-[#70e5f4]" />
                ) : (
                  <Play className="w-6 h-6 text-[#70e5f4] fill-[#70e5f4] ml-0.5" />
                )}
              </button>

              <button
                type="button"
                onClick={() => onSkipDelta(10)}
                aria-label="Forward 10 seconds"
                className={`${controlBtnClass} liquid-press w-11 h-11 rounded-full flex items-center justify-center cursor-pointer`}
              >
                <RotateCw className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onNextSurah}
                aria-label="Next surah"
                className={`${controlBtnClass} liquid-press w-11 h-11 rounded-full flex items-center justify-center cursor-pointer`}
              >
                <SkipForward className="w-4 h-4" />
              </button>
            </div>

            {/* Secondary Controls: Repeat, Sleep Timer, Playback Speed */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 w-full pt-1">
              <button
                type="button"
                onClick={onCycleRepeat}
                className={`${controlBtnClass} liquid-press min-h-[38px] px-3.5 rounded-full text-xs font-medium flex items-center gap-1.5 cursor-pointer whitespace-nowrap`}
              >
                <Repeat className="w-3.5 h-3.5" />
                <span>Repeat: {settings.repeatMode}</span>
              </button>

              <button
                type="button"
                onClick={onCycleSpeed}
                className={`${controlBtnClass} liquid-press min-h-[38px] px-3.5 rounded-full text-xs font-medium flex items-center gap-1.5 cursor-pointer whitespace-nowrap tabular-nums`}
              >
                <Gauge className="w-3.5 h-3.5" />
                <span>{settings.playbackRate}x</span>
              </button>

              <button
                type="button"
                onClick={onCycleSleepTimer}
                className={`${controlBtnClass} liquid-press min-h-[38px] px-3.5 rounded-full text-xs font-medium flex items-center gap-1.5 cursor-pointer whitespace-nowrap tabular-nums`}
              >
                <Timer className="w-3.5 h-3.5" />
                <span>
                  {sleepRemainingSec !== null
                    ? formatPlaybackTime(sleepRemainingSec)
                    : settings.sleepTimerMinutes
                      ? `${settings.sleepTimerMinutes}m`
                      : 'Sleep'}
                </span>
              </button>
            </div>
          </div>

          {/* Right: Authentic Uthmani Quran Text & Verse Synchronization */}
          <div className={`lg:col-span-7 ${panelClass} rounded-[34px] p-6 sm:p-8 flex flex-col max-h-[640px]`}>
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-current/10">
              <div>
                <h2 className="text-sm font-semibold">Uthmani Quran Verses</h2>
                <p className={`text-xs mt-0.5 ${subTextClass}`}>
                  {timings.length > 0
                    ? `Real MP3Quran timing active (${timings.length} verses)`
                    : versesSource === 'unavailable'
                      ? 'Verse text unavailable offline for this surah.'
                      : 'Manual verse selection active (no fabricated timing timestamps).'}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (verses.length) {
                      const prevIdx = Math.max(0, currentAyahIndex - 1);
                      onSelectAyah(verses[prevIdx].ayahNumber);
                    }
                  }}
                  aria-label="Previous verse"
                  className={`${controlBtnClass} w-9 h-9 rounded-full flex items-center justify-center cursor-pointer`}
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onToggleSync}
                  className={`${controlBtnClass} min-h-[36px] px-3.5 rounded-full text-xs font-semibold cursor-pointer whitespace-nowrap`}
                >
                  {syncEnabled ? 'Pause Sync' : 'Resume Sync'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (verses.length) {
                      const nextIdx = Math.min(verses.length - 1, currentAyahIndex + 1);
                      onSelectAyah(verses[nextIdx].ayahNumber);
                    }
                  }}
                  aria-label="Next verse"
                  className={`${controlBtnClass} w-9 h-9 rounded-full flex items-center justify-center cursor-pointer`}
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto pt-4 pr-1 space-y-3">
              {verses.length === 0 ? (
                <div className={`py-14 text-center text-sm ${subTextClass}`}>
                  Connect to the internet to load authentic Uthmani text for Surah {surah.englishName}. Playback controls remain active.
                </div>
              ) : (
                verses.map((verse) => {
                  const isCurrent = activeAyah === verse.ayahNumber;
                  return (
                    <button
                      key={verse.ayahNumber}
                      ref={isCurrent ? activeVerseRef : null}
                      type="button"
                      onClick={() => onSelectAyah(verse.ayahNumber)}
                      className={`w-full text-right rounded-2xl px-4 py-4 transition-all cursor-pointer border ${
                        isCurrent
                          ? dark
                            ? 'bg-white/12 border-[#70e5f4]/70 shadow-[0_0_24px_-6px_rgba(112,229,244,0.45)]'
                            : 'bg-white/85 border-[#629bfa]/70 shadow-[0_12px_28px_-12px_rgba(98,155,250,0.35)]'
                          : dark
                            ? 'bg-transparent border-transparent hover:bg-white/5'
                            : 'bg-transparent border-transparent hover:bg-white/45'
                      }`}
                    >
                      <p
                        dir="rtl"
                        lang="ar"
                        style={{ fontFamily: 'var(--font-quran)' }}
                        className={`text-2xl sm:text-[27px] leading-[2.05] ${
                          dark ? 'text-[#f7f9fa]' : 'text-[#1e242c]'
                        }`}
                      >
                        {verse.textUthmani}{' '}
                        <span className="inline-block text-sm font-sans px-2 py-0.5 rounded-full border border-current/25 opacity-75 align-middle mr-1 tabular-nums">
                          {verse.ayahNumber}
                        </span>
                      </p>
                      {verse.translationEn && (
                        <p dir="ltr" className={`text-xs sm:text-sm text-left mt-2 leading-relaxed ${subTextClass}`}>
                          {verse.translationEn}
                        </p>
                      )}
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
