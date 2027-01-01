import { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Heart,
  Pause,
  Play,
  RotateCw,
  Trash2,
} from 'lucide-react';
import { CrystalMedallion, CrystalProgressRing } from '../LiquidGlass';
import { computeStorageStats } from '../../utils/downloadLogic';
import { formatStorageMb } from '../../utils/quranLogic';
import { ALL_SURAHS } from '../../data/surahs';
import type {
  DownloadItem,
  RecentPlayEntry,
  Reciter,
} from '../../types/quran';

interface LibraryDownloadsScreenProps {
  downloads: DownloadItem[];
  reciters: Reciter[];
  favoriteReciterIds: number[];
  favoriteSurahNumbers: number[];
  recentlyPlayed: RecentPlayEntry[];
  onPauseDownload: (id: string) => void;
  onResumeDownload: (id: string) => void;
  onRetryDownload: (id: string) => void;
  onDeleteDownload: (id: string) => void;
  onPlayDownload: (item: DownloadItem) => void;
  onPlayReciter: (reciter: Reciter, moshafId: number, surahNumber: number) => void;
  onPlaySurah: (surahNumber: number) => void;
}

export function LibraryDownloadsScreen({
  downloads,
  reciters,
  favoriteReciterIds,
  favoriteSurahNumbers,
  recentlyPlayed,
  onPauseDownload,
  onResumeDownload,
  onRetryDownload,
  onDeleteDownload,
  onPlayDownload,
  onPlayReciter,
  onPlaySurah,
}: LibraryDownloadsScreenProps) {
  const [tab, setTab] = useState<'downloads' | 'favorites' | 'recent'>('downloads');

  const stats = computeStorageStats(downloads);
  const storageCapBytes = 2 * 1024 * 1024 * 1024; // 2 GB visual quota meter
  const usedPercent = Math.min(100, (stats.completedBytes / storageCapBytes) * 100);

  const favReciters = reciters.filter((r) => favoriteReciterIds.includes(r.id));
  const favSurahs = ALL_SURAHS.filter((s) => favoriteSurahNumbers.includes(s.number));

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-32 space-y-6 animate-screen-enter">
      <div>
        <h1 className="text-2xl sm:text-3xl font-semibold text-[#252b32]">
          Library &amp; Offline Downloads
        </h1>
        <p className="text-sm text-[#68737d] mt-1">
          Atomic offline queue verification ensures incomplete files are never treated as complete.
        </p>
      </div>

      {/* Translucent Storage Summary Card */}
      <div className="glass-iridescent-rim rounded-[30px] p-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <CrystalProgressRing
            progress={usedPercent}
            size={84}
            strokeWidth={6}
            label={`${usedPercent.toFixed(0)}% storage used`}
          />
          <div>
            <p className="text-xs font-semibold text-[#629bfa]">Offline Storage Usage</p>
            <p className="text-2xl font-semibold text-[#252b32] tabular-nums mt-0.5">
              {formatStorageMb(stats.completedBytes)}
            </p>
            <p className="text-xs text-[#68737d] mt-1 tabular-nums">
              {stats.completedCount} verified offline · {stats.activeCount} queued/active ·{' '}
              {stats.failedCount} failed
            </p>
          </div>
        </div>

        <div className="inline-flex items-center p-1 rounded-full bg-white/60 shrink-0" role="tablist">
          {[
            { id: 'downloads' as const, label: 'Downloads' },
            { id: 'favorites' as const, label: 'Favorites' },
            { id: 'recent' as const, label: 'Recent' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`min-h-[40px] px-4 rounded-full text-xs font-semibold cursor-pointer whitespace-nowrap ${
                tab === t.id ? 'obsidian-dark-control text-white' : 'text-[#52606d]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Downloads Queue */}
      {tab === 'downloads' && (
        <div className="space-y-3">
          {downloads.length === 0 ? (
            <div className="glass-frosted-card rounded-[28px] p-12 text-center text-sm text-[#68737d]">
              Your offline queue is empty. Open the Surah Index or Full Player to queue surahs for offline listening.
            </div>
          ) : (
            downloads.map((item) => (
              <div
                key={item.id}
                className="glass-frosted-card rounded-[24px] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4"
              >
                <div className="flex items-center gap-3.5 flex-1 min-w-0">
                  {item.status === 'completed' ? (
                    <div className="w-11 h-11 rounded-full glass-crystal-clear flex items-center justify-center text-[#49d7a5] shrink-0">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                  ) : (
                    <CrystalProgressRing progress={item.progress} size={46} strokeWidth={3.5} />
                  )}

                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[#252b32] truncate">
                      {item.surahNumber}. {item.surahNameEnglish}{' '}
                      <span dir="rtl" lang="ar" style={{ fontFamily: 'var(--font-arabic)' }} className="ml-1">
                        ({item.surahNameArabic})
                      </span>
                    </div>
                    <div className="text-xs text-[#68737d] truncate mt-0.5 tabular-nums">
                      <span dir="rtl" lang="ar" style={{ fontFamily: 'var(--font-arabic)' }}>
                        {item.reciterNameArabic}
                      </span>{' '}
                      · {formatStorageMb(item.downloadedBytes)} / {formatStorageMb(item.totalBytes)} ·{' '}
                      <span className="capitalize">{item.status}</span>
                      {item.status === 'completed' && item.verifiedAtomic ? ' (Verified)' : ''}
                    </div>
                    {item.errorMessage && (
                      <div className="text-xs text-[#e98d9b] mt-0.5">{item.errorMessage}</div>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 justify-end">
                  {item.status === 'completed' && (
                    <button
                      type="button"
                      onClick={() => onPlayDownload(item)}
                      aria-label={`Play ${item.surahNameEnglish}`}
                      className="obsidian-dark-control liquid-press min-h-[40px] px-4 rounded-full text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 text-[#70e5f4] fill-[#70e5f4]" />
                      <span>Play</span>
                    </button>
                  )}

                  {(item.status === 'downloading' || item.status === 'queued') && (
                    <button
                      type="button"
                      onClick={() => onPauseDownload(item.id)}
                      aria-label={`Pause download for ${item.surahNameEnglish}`}
                      className="glass-crystal-clear liquid-press w-10 h-10 rounded-full flex items-center justify-center cursor-pointer"
                    >
                      <Pause className="w-4 h-4 text-[#252b32]" />
                    </button>
                  )}

                  {item.status === 'paused' && (
                    <button
                      type="button"
                      onClick={() => onResumeDownload(item.id)}
                      aria-label={`Resume download for ${item.surahNameEnglish}`}
                      className="glass-crystal-clear liquid-press w-10 h-10 rounded-full flex items-center justify-center cursor-pointer"
                    >
                      <Play className="w-4 h-4 text-[#629bfa]" />
                    </button>
                  )}

                  {item.status === 'failed' && (
                    <button
                      type="button"
                      onClick={() => onRetryDownload(item.id)}
                      aria-label={`Retry download for ${item.surahNameEnglish}`}
                      className="glass-crystal-clear liquid-press min-h-[40px] px-3.5 rounded-full text-xs font-semibold text-[#252b32] flex items-center gap-1.5 cursor-pointer"
                    >
                      <RotateCw className="w-3.5 h-3.5 text-[#629bfa]" />
                      <span>Retry</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => onDeleteDownload(item.id)}
                    aria-label={`Delete ${item.surahNameEnglish}`}
                    className="glass-crystal-clear liquid-press w-10 h-10 rounded-full flex items-center justify-center text-[#e98d9b] cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Favorites */}
      {tab === 'favorites' && (
        <div className="space-y-6">
          <div>
            <h2 className="text-base font-semibold text-[#252b32] mb-3 flex items-center gap-2">
              <Heart className="w-4 h-4 text-[#e78cd4]" />
              <span>Favorite Reciters</span>
            </h2>
            {favReciters.length === 0 ? (
              <p className="text-sm text-[#68737d]">No favorite reciters yet.</p>
            ) : (
              <div className="flex items-center gap-4 overflow-x-auto pb-2">
                {favReciters.map((r) => (
                  <CrystalMedallion
                    key={r.id}
                    arabicName={r.arabicName}
                    size="lg"
                    onClick={() => onPlayReciter(r, r.moshaf[0].id, 1)}
                  />
                ))}
              </div>
            )}
          </div>

          <div>
            <h2 className="text-base font-semibold text-[#252b32] mb-3">Favorite Surahs</h2>
            {favSurahs.length === 0 ? (
              <p className="text-sm text-[#68737d]">No favorite surahs saved yet.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {favSurahs.map((s) => (
                  <button
                    key={s.number}
                    type="button"
                    onClick={() => onPlaySurah(s.number)}
                    className="glass-frosted-card liquid-press rounded-2xl p-4 flex items-center justify-between cursor-pointer text-left"
                  >
                    <div>
                      <div className="text-sm font-semibold text-[#252b32]">
                        {s.number}. {s.englishName}
                      </div>
                      <div dir="rtl" lang="ar" style={{ fontFamily: 'var(--font-arabic)' }} className="text-sm text-[#68737d]">
                        {s.arabicName}
                      </div>
                    </div>
                    <Play className="w-4 h-4 text-[#629bfa]" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Recently Played */}
      {tab === 'recent' && (
        <div className="space-y-3">
          {recentlyPlayed.length === 0 ? (
            <div className="glass-frosted-card rounded-[28px] p-12 text-center text-sm text-[#68737d]">
              No listening history recorded yet. Start any recitation to track progress here.
            </div>
          ) : (
            recentlyPlayed.map((entry) => (
              <div
                key={entry.id}
                className="glass-frosted-card rounded-[24px] p-4 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-full glass-crystal-clear flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4 text-[#629bfa]" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[#252b32] truncate">
                      {entry.surahNumber}. {entry.surahNameEnglish}
                    </div>
                    <div className="text-xs text-[#68737d] truncate" dir="rtl" lang="ar" style={{ fontFamily: 'var(--font-arabic)' }}>
                      {entry.reciterNameArabic}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onPlaySurah(entry.surahNumber)}
                  className="obsidian-dark-control liquid-press min-h-[40px] px-4 rounded-full text-xs font-semibold flex items-center gap-1.5 cursor-pointer shrink-0"
                >
                  <Play className="w-3.5 h-3.5 text-[#70e5f4] fill-[#70e5f4]" />
                  <span>Play</span>
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
