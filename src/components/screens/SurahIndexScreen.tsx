import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Download,
  Heart,
  Play,
  Search,
} from 'lucide-react';
import { ALL_JUZ, ALL_SURAHS, TOTAL_VERSES_QURAN } from '../../data/surahs';
import { filterSurahs } from '../../utils/quranLogic';
import { CrystalProgressRing } from '../LiquidGlass';
import type {
  DownloadItem,
  RecentPlayEntry,
  Reciter,
  SurahInfo,
} from '../../types/quran';

interface SurahIndexScreenProps {
  activeReciter: Reciter;
  activeMoshafId: number;
  favoriteSurahNumbers: number[];
  downloads: DownloadItem[];
  lastRecent: RecentPlayEntry | null;
  onPlaySurah: (surahNumber: number) => void;
  onPlayAll: () => void;
  onDownloadSurah: (surah: SurahInfo) => void;
  onDownloadCompleteQuran: () => void;
  onToggleFavoriteSurah: (surahNumber: number) => void;
}

export function SurahIndexScreen({
  activeReciter,
  activeMoshafId,
  favoriteSurahNumbers,
  downloads,
  lastRecent,
  onPlaySurah,
  onPlayAll,
  onDownloadSurah,
  onDownloadCompleteQuran,
  onToggleFavoriteSurah,
}: SurahIndexScreenProps) {
  const [viewMode, setViewMode] = useState<'surahs' | 'juz'>('surahs');
  const [query, setQuery] = useState('');
  const [revelationFilter, setRevelationFilter] = useState<'all' | 'Makki' | 'Madani'>('all');

  const activeMoshaf =
    activeReciter.moshaf.find((m) => m.id === activeMoshafId) ?? activeReciter.moshaf[0];

  const filteredSurahs = useMemo(
    () => filterSurahs(ALL_SURAHS, query, revelationFilter),
    [query, revelationFilter]
  );

  const downloadMap = useMemo(() => {
    const map = new Map<number, DownloadItem>();
    for (const d of downloads) {
      if (d.reciterId === activeReciter.id && d.moshafId === activeMoshaf.id) {
        map.set(d.surahNumber, d);
      }
    }
    return map;
  }, [downloads, activeReciter.id, activeMoshaf.id]);

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-32 space-y-6 animate-screen-enter">
      {/* Header & Global Actions */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-[#252b32]">
            Quran Surah Index
          </h1>
          <p className="text-sm text-[#68737d] mt-1">
            <span className="tabular-nums">114</span> surahs ·{' '}
            <span className="tabular-nums">30</span> juz ·{' '}
            <span className="tabular-nums">{TOTAL_VERSES_QURAN.toLocaleString()}</span> verses ·{' '}
            <span dir="rtl" lang="ar" style={{ fontFamily: 'var(--font-arabic)' }}>
              {activeReciter.arabicName}
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onPlayAll}
            className="obsidian-prism-pill liquid-press min-h-[46px] px-6 text-xs font-semibold flex items-center gap-2 cursor-pointer whitespace-nowrap"
          >
            <Play className="w-3.5 h-3.5 text-[#70e5f4] fill-[#70e5f4]" />
            <span>Play All</span>
          </button>

          <button
            type="button"
            onClick={onDownloadCompleteQuran}
            className="glass-crystal-clear liquid-press min-h-[46px] px-5 rounded-full text-xs font-semibold text-[#252b32] flex items-center gap-2 cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5 text-[#629bfa]" />
            <span>Download Complete Quran</span>
          </button>
        </div>
      </div>

      {/* Continue Listening Strip */}
      {lastRecent && (
        <div className="glass-iridescent-rim rounded-[26px] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-[#629bfa]">Continue Listening</p>
            <p className="text-sm font-medium text-[#252b32] mt-0.5">
              {lastRecent.surahNumber}. {lastRecent.surahNameEnglish} —{' '}
              <span dir="rtl" lang="ar" style={{ fontFamily: 'var(--font-arabic)' }}>
                {lastRecent.surahNameArabic}
              </span>
            </p>
          </div>
          <button
            type="button"
            onClick={() => onPlaySurah(lastRecent.surahNumber)}
            className="obsidian-dark-control liquid-press min-h-[42px] px-5 rounded-full text-xs font-semibold text-white flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
          >
            <Play className="w-3.5 h-3.5 text-[#70e5f4] fill-[#70e5f4]" />
            <span>Resume Surah</span>
          </button>
        </div>
      )}

      {/* Search, View Switcher & Revelation Filter */}
      <div className="glass-frosted-card rounded-[26px] p-4 flex flex-col md:flex-row md:items-center gap-3">
        <div className="inline-flex items-center p-1 rounded-full bg-white/55 shrink-0" role="tablist" aria-label="Index view mode">
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'surahs'}
            onClick={() => setViewMode('surahs')}
            className={`min-h-[38px] px-4 rounded-full text-xs font-semibold cursor-pointer whitespace-nowrap ${
              viewMode === 'surahs' ? 'obsidian-dark-control text-white' : 'text-[#52606d]'
            }`}
          >
            114 Surahs
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'juz'}
            onClick={() => setViewMode('juz')}
            className={`min-h-[38px] px-4 rounded-full text-xs font-semibold cursor-pointer whitespace-nowrap ${
              viewMode === 'juz' ? 'obsidian-dark-control text-white' : 'text-[#52606d]'
            }`}
          >
            30 Juz
          </button>
        </div>

        <div className="flex-1 relative">
          <Search className="w-4 h-4 text-[#68737d] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by number (e.g. 67), Arabic, or English..."
            aria-label="Search surahs"
            className="w-full min-h-[42px] pl-10 pr-4 rounded-full bg-white/65 border border-white/80 text-sm text-[#252b32] placeholder:text-[#68737d] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#629bfa]/70"
          />
        </div>

        {viewMode === 'surahs' && (
          <div className="flex items-center gap-1.5 shrink-0">
            {(['all', 'Makki', 'Madani'] as const).map((rev) => (
              <button
                key={rev}
                type="button"
                onClick={() => setRevelationFilter(rev)}
                className={`min-h-[38px] px-3.5 rounded-full text-xs font-semibold cursor-pointer whitespace-nowrap ${
                  revelationFilter === rev
                    ? 'glass-primary-prism text-white'
                    : 'bg-white/55 text-[#52606d] hover:bg-white/80'
                }`}
              >
                {rev === 'all' ? 'All' : rev}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Surah Grid */}
      {viewMode === 'surahs' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSurahs.map((surah) => {
            const dl = downloadMap.get(surah.number);
            const isFav = favoriteSurahNumbers.includes(surah.number);
            return (
              <article
                key={surah.number}
                className="glass-frosted-card rounded-[24px] p-4 flex items-center gap-3.5"
              >
                {/* Number crystal diamond */}
                <div className="w-11 h-11 rounded-2xl glass-crystal-clear flex items-center justify-center shrink-0">
                  <span className="text-xs font-bold text-[#252b32] tabular-nums">
                    {surah.number}
                  </span>
                </div>

                {/* Title & metadata */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline justify-between gap-2">
                    <h2 className="text-sm font-semibold text-[#252b32] truncate">
                      {surah.englishName}
                    </h2>
                    <span
                      dir="rtl"
                      lang="ar"
                      style={{ fontFamily: 'var(--font-arabic)' }}
                      className="text-base font-semibold text-[#1e242c] shrink-0"
                    >
                      {surah.arabicName}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#68737d] mt-0.5 tabular-nums whitespace-nowrap truncate">
                    {surah.revelationType} · {surah.versesCount} v. · Juz {surah.juzStart}
                  </p>
                </div>

                {/* Action buttons */}
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => onToggleFavoriteSurah(surah.number)}
                    aria-label={isFav ? `Unfavorite ${surah.englishName}` : `Favorite ${surah.englishName}`}
                    className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-white/60 cursor-pointer"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        isFav ? 'text-[#e78cd4] fill-[#e78cd4]' : 'text-[#68737d]'
                      }`}
                    />
                  </button>

                  {dl?.status === 'completed' ? (
                    <span
                      title="Available offline"
                      className="w-9 h-9 rounded-full flex items-center justify-center text-[#49d7a5]"
                      aria-label={`${surah.englishName} downloaded`}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                    </span>
                  ) : dl?.status === 'downloading' || dl?.status === 'queued' ? (
                    <CrystalProgressRing progress={dl.progress} size={36} strokeWidth={3} />
                  ) : (
                    <button
                      type="button"
                      onClick={() => onDownloadSurah(surah)}
                      aria-label={`Download ${surah.englishName}`}
                      className="w-9 h-9 rounded-full flex items-center justify-center text-[#629bfa] hover:bg-white/70 cursor-pointer"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => onPlaySurah(surah.number)}
                    aria-label={`Play ${surah.englishName}`}
                    className="obsidian-dark-control liquid-press w-10 h-10 rounded-full flex items-center justify-center cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 text-[#70e5f4] fill-[#70e5f4] ml-0.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        /* 30 Juz Index */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ALL_JUZ.map((juz) => {
            const startSurah = ALL_SURAHS.find((s) => s.number === juz.startSurah);
            return (
              <button
                key={juz.number}
                type="button"
                onClick={() => onPlaySurah(juz.startSurah)}
                className="glass-frosted-card liquid-press rounded-[24px] p-5 text-left flex items-center justify-between gap-4 cursor-pointer"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-11 h-11 rounded-2xl glass-iridescent-rim flex items-center justify-center shrink-0">
                    <span className="text-xs font-bold text-[#252b32] tabular-nums">{juz.number}</span>
                  </div>
                  <div className="min-w-0">
                    <div
                      dir="rtl"
                      lang="ar"
                      style={{ fontFamily: 'var(--font-arabic)' }}
                      className="text-sm font-semibold text-[#1e242c] truncate"
                    >
                      {juz.arabicTitle}
                    </div>
                    <div className="text-xs text-[#68737d] mt-0.5">
                      Starts at {startSurah?.englishName ?? `Surah ${juz.startSurah}`} · Ayah{' '}
                      <span className="tabular-nums">{juz.startAyah}</span>
                    </div>
                  </div>
                </div>
                <Play className="w-4 h-4 text-[#629bfa] shrink-0" />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
