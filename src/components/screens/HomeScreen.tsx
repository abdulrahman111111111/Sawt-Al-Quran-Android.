import {
  BookOpen,
  Clock,
  Download,
  Heart,
  Layers,
  Play,
  Pause,
  Search,
  Settings,
  Code2,
} from 'lucide-react';
import { CrystalMedallion } from '../LiquidGlass';
import { RIWAYAH_FILTERS } from '../../data/recitersAndVerses';
import type {
  AppScreen,
  RecentPlayEntry,
  Reciter,
  RiwayahCode,
  SurahInfo,
} from '../../types/quran';

interface HomeScreenProps {
  reciters: Reciter[];
  selectedRiwayah: RiwayahCode;
  onSelectRiwayah: (riwayah: RiwayahCode) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  featuredReciter: Reciter;
  featuredSurah: SurahInfo;
  isPlaying: boolean;
  activeReciterId: number;
  activeSurahNumber: number;
  favoritesCount: number;
  completedDownloadsCount: number;
  recentCount: number;
  lastRecent: RecentPlayEntry | null;
  isFeaturedFavorite: boolean;
  onToggleFeaturedFavorite: () => void;
  onPlaySelection: (reciter: Reciter, moshafId: number, surahNumber: number) => void;
  onNavigate: (screen: AppScreen) => void;
  onOpenSettings: () => void;
  apiSource: 'live-api' | 'cached-seed';
}

export function HomeScreen({
  reciters,
  selectedRiwayah,
  onSelectRiwayah,
  searchQuery,
  onSearchChange,
  featuredReciter,
  featuredSurah,
  isPlaying,
  activeReciterId,
  activeSurahNumber,
  favoritesCount,
  completedDownloadsCount,
  recentCount,
  lastRecent,
  isFeaturedFavorite,
  onToggleFeaturedFavorite,
  onPlaySelection,
  onNavigate,
  onOpenSettings,
  apiSource,
}: HomeScreenProps) {
  const isFeaturedActivePlaying =
    isPlaying &&
    activeReciterId === featuredReciter.id &&
    activeSurahNumber === featuredSurah.number;

  const filteredPopular = reciters
    .filter(
      (r) =>
        selectedRiwayah === 'all' ||
        r.moshaf.some((m) => m.riwayahCode === selectedRiwayah)
    )
    .filter((r) => {
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        r.arabicName.toLowerCase().includes(q) ||
        r.englishName.toLowerCase().includes(q)
      );
    })
    .slice(0, 10);

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-32 space-y-8 animate-screen-enter">
      {/* Top Workspace Bar */}
      <div className="flex flex-col md:flex-row md:items-center gap-4">
        <div className="flex-1 relative">
          <Search
            className="w-4 h-4 text-[#68737d] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search reciters, surahs, or riwayat..."
            aria-label="Search reciters, surahs, or riwayat"
            className="glass-frosted-card w-full min-h-[48px] pl-11 pr-4 rounded-full text-sm text-[#252b32] placeholder:text-[#68737d] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#629bfa]/70"
          />
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('library')}
            aria-label={`Downloads library (${completedDownloadsCount} ready offline)`}
            className="glass-crystal-clear liquid-press min-h-[48px] px-4 rounded-full flex items-center gap-2 text-xs font-semibold text-[#252b32] cursor-pointer whitespace-nowrap shrink-0"
          >
            <Download className="w-4 h-4 text-[#629bfa]" />
            <span className="tabular-nums">{completedDownloadsCount} Offline</span>
          </button>

          <button
            type="button"
            onClick={onOpenSettings}
            aria-label="Open player and accessibility settings"
            className="glass-crystal-clear liquid-press min-h-[48px] min-w-[48px] rounded-full flex items-center justify-center text-[#252b32] cursor-pointer shrink-0"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Riwayah Quick Filters */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div
          className="glass-frosted-card rounded-full p-1.5 inline-flex items-center gap-1 overflow-x-auto max-w-full"
          role="group"
          aria-label="Filter by Riwayah"
        >
          {RIWAYAH_FILTERS.map((rf) => {
            const active = selectedRiwayah === rf.code;
            return (
              <button
                key={rf.code}
                type="button"
                onClick={() => onSelectRiwayah(rf.code)}
                className={`min-h-[40px] px-4 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'obsidian-dark-control text-white'
                    : 'text-[#52606d] hover:text-[#252b32] hover:bg-white/50'
                }`}
              >
                {rf.labelEn}
              </button>
            );
          })}
        </div>

        <span className="text-xs text-[#68737d]">
          {apiSource === 'live-api'
            ? 'MP3Quran live catalog connected'
            : 'Verified MP3Quran catalog ready'}
        </span>
      </div>

      {/* Featured Today's Recitation — Asymmetric 2-Column Glass Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <article className="lg:col-span-8 glass-iridescent-rim rounded-[32px] p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
          <CrystalMedallion
            arabicName={featuredReciter.arabicName}
            size="xl"
            active={isFeaturedActivePlaying}
            ariaLabel={`Play ${featuredReciter.arabicName}`}
            onClick={() =>
              onPlaySelection(
                featuredReciter,
                featuredReciter.moshaf[0].id,
                featuredSurah.number
              )
            }
          />

          <div className="flex-1 text-center sm:text-left min-w-0">
            <p className="text-xs font-semibold tracking-wider text-[#629bfa] mb-2">
              Today&apos;s Recitation
            </p>
            <h2
              dir="rtl"
              lang="ar"
              style={{ fontFamily: 'var(--font-quran)' }}
              className="text-3xl sm:text-4xl text-[#1e242c] font-normal leading-[1.45] mb-2.5"
            >
              سورة {featuredSurah.arabicName}
            </h2>
            <p className="text-sm text-[#52606d] mb-5">
              {featuredSurah.englishName} · {featuredSurah.revelationType} ·{' '}
              <span className="tabular-nums">{featuredSurah.versesCount}</span> verses
            </p>

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
              <button
                type="button"
                onClick={() =>
                  onPlaySelection(
                    featuredReciter,
                    featuredReciter.moshaf[0].id,
                    featuredSurah.number
                  )
                }
                className="obsidian-prism-pill liquid-press min-h-[48px] px-7 py-2.5 text-sm font-semibold flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
              >
                {isFeaturedActivePlaying ? (
                  <>
                    <Pause className="w-4 h-4 text-[#70e5f4]" />
                    <span>Pause Recitation</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 text-[#70e5f4] fill-[#70e5f4]" />
                    <span>Play Now</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onToggleFeaturedFavorite}
                aria-label={
                  isFeaturedFavorite ? 'Remove from favorites' : 'Add to favorites'
                }
                className="glass-crystal-clear liquid-press min-h-[48px] px-5 py-2.5 rounded-full text-sm font-semibold text-[#252b32] flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
              >
                <Heart
                  className={`w-4 h-4 ${
                    isFeaturedFavorite
                      ? 'text-[#e78cd4] fill-[#e78cd4]'
                      : 'text-[#52606d]'
                  }`}
                />
                <span>{isFeaturedFavorite ? 'Saved' : 'Favorite'}</span>
              </button>
            </div>
          </div>
        </article>

        {/* Native Android Studio Companion Card */}
        <article className="lg:col-span-4 glass-frosted-card rounded-[32px] p-6 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#68737d] mb-2">
              Native Android APK Source
            </p>
            <h3 className="text-lg font-semibold text-[#252b32] mb-2">
              Kotlin &amp; Jetpack Compose Project
            </h3>
            <p className="text-sm text-[#596470] leading-relaxed">
              Includes adaptive API 26+ Liquid Glass renderer, Media3 ExoPlayer service, Room database, WorkManager atomic downloader, and Gradle build commands.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('android')}
            className="glass-primary-prism liquid-press mt-6 min-h-[48px] w-full rounded-full text-sm font-semibold text-white flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
          >
            <Code2 className="w-4 h-4" />
            <span>Open Android Project</span>
          </button>
        </article>
      </div>

      {/* Popular Reciters — Horizontal Crystal Medallions (Full Arabic Name INSIDE, ZERO duplicate below) */}
      <section aria-labelledby="popular-reciters-heading">
        <div className="flex items-center justify-between mb-4">
          <h2 id="popular-reciters-heading" className="text-xl font-semibold text-[#252b32]">
            Popular Reciters
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('reciters')}
            className="text-xs font-semibold text-[#629bfa] hover:text-[#252b32] transition-colors cursor-pointer min-h-[40px] px-2"
          >
            View all reciters
          </button>
        </div>

        <div className="flex items-center gap-5 overflow-x-auto pb-4 pt-2 -mx-1 px-1">
          {filteredPopular.map((reciter) => {
            const moshaf =
              reciter.moshaf.find((m) => m.riwayahCode === selectedRiwayah) ??
              reciter.moshaf[0];
            return (
              <div key={reciter.id} className="flex flex-col items-center shrink-0">
                <CrystalMedallion
                  arabicName={reciter.arabicName}
                  size="lg"
                  active={activeReciterId === reciter.id}
                  ariaLabel={`${reciter.arabicName} — ${moshaf.name}`}
                  onClick={() => onPlaySelection(reciter, moshaf.id, 1)}
                />
              </div>
            );
          })}
          {filteredPopular.length === 0 && (
            <p className="text-sm text-[#68737d] py-6">
              No reciters match your current filter. Try choosing &ldquo;All&rdquo; or clearing the search box.
            </p>
          )}
        </div>
      </section>

      {/* Navigation Cards Grid */}
      <section aria-label="Quick navigation" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <button
          type="button"
          onClick={() => onNavigate('surahs')}
          className="glass-frosted-card liquid-press rounded-[26px] p-5 text-left flex flex-col gap-3 cursor-pointer min-h-[124px]"
        >
          <div className="w-10 h-10 rounded-2xl glass-crystal-clear flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-[#629bfa]" />
          </div>
          <div>
            <div className="text-base font-semibold text-[#252b32]">Surahs</div>
            <div className="text-xs text-[#68737d] mt-0.5 tabular-nums">114 complete chapters</div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('surahs')}
          className="glass-frosted-card liquid-press rounded-[26px] p-5 text-left flex flex-col gap-3 cursor-pointer min-h-[124px]"
        >
          <div className="w-10 h-10 rounded-2xl glass-crystal-clear flex items-center justify-center">
            <Layers className="w-5 h-5 text-[#a98bfa]" />
          </div>
          <div>
            <div className="text-base font-semibold text-[#252b32]">Juz Index</div>
            <div className="text-xs text-[#68737d] mt-0.5 tabular-nums">30 balanced divisions</div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('library')}
          className="glass-frosted-card liquid-press rounded-[26px] p-5 text-left flex flex-col gap-3 cursor-pointer min-h-[124px]"
        >
          <div className="w-10 h-10 rounded-2xl glass-crystal-clear flex items-center justify-center">
            <Heart className="w-5 h-5 text-[#e78cd4]" />
          </div>
          <div>
            <div className="text-base font-semibold text-[#252b32]">Favorites</div>
            <div className="text-xs text-[#68737d] mt-0.5 tabular-nums">
              {favoritesCount} saved items
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('library')}
          className="glass-frosted-card liquid-press rounded-[26px] p-5 text-left flex flex-col gap-3 cursor-pointer min-h-[124px]"
        >
          <div className="w-10 h-10 rounded-2xl glass-crystal-clear flex items-center justify-center">
            <Clock className="w-5 h-5 text-[#49d7a5]" />
          </div>
          <div>
            <div className="text-base font-semibold text-[#252b32]">Recently Played</div>
            <div className="text-xs text-[#68737d] mt-0.5 truncate max-w-full">
              {lastRecent ? `${lastRecent.surahNameEnglish}` : `${recentCount} sessions`}
            </div>
          </div>
        </button>
      </section>
    </div>
  );
}
