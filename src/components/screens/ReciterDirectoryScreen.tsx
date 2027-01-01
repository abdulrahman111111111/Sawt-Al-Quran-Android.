import { useMemo, useState } from 'react';
import { Heart, Play, Search } from 'lucide-react';
import { CrystalMedallion } from '../LiquidGlass';
import { RIWAYAH_FILTERS } from '../../data/recitersAndVerses';
import { filterReciters } from '../../utils/quranLogic';
import type { Reciter, RiwayahCode } from '../../types/quran';

interface ReciterDirectoryScreenProps {
  reciters: Reciter[];
  favoriteReciterIds: number[];
  activeReciterId: number;
  onToggleFavoriteReciter: (reciterId: number) => void;
  onSelectReciter: (reciter: Reciter, moshafId: number, surahNumber: number) => void;
}

export function ReciterDirectoryScreen({
  reciters,
  favoriteReciterIds,
  activeReciterId,
  onToggleFavoriteReciter,
  onSelectReciter,
}: ReciterDirectoryScreenProps) {
  const [query, setQuery] = useState('');
  const [riwayah, setRiwayah] = useState<RiwayahCode>('all');
  const [styleFilter, setStyleFilter] = useState<'all' | 'Murattal' | 'Mujawwad'>('all');

  const filtered = useMemo(() => {
    return filterReciters(reciters, query, riwayah).filter((r) => {
      if (styleFilter === 'all') return true;
      return r.moshaf.some((m) => m.style === styleFilter);
    });
  }, [reciters, query, riwayah, styleFilter]);

  const featured = filtered.find((r) => r.featured) ?? filtered[0];

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-32 space-y-6 animate-screen-enter">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-[#252b32]">
            Reciter Directory
          </h1>
          <p className="text-sm text-[#68737d] mt-1">
            Select a crystal medallion to open authentic MP3Quran recordings without photographs.
          </p>
        </div>
        <span className="text-xs font-medium text-[#68737d] tabular-nums">
          {filtered.length} reciters available
        </span>
      </div>

      {/* Search & Filters */}
      <div className="glass-frosted-card rounded-[28px] p-4 sm:p-5 space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 text-[#68737d] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by Arabic or English reciter name..."
            aria-label="Search reciters"
            className="w-full min-h-[46px] pl-11 pr-4 rounded-full bg-white/65 border border-white/80 text-sm text-[#252b32] placeholder:text-[#68737d] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#629bfa]/70"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by Riwayah">
            {RIWAYAH_FILTERS.map((rf) => (
              <button
                key={rf.code}
                type="button"
                onClick={() => setRiwayah(rf.code)}
                className={`min-h-[38px] px-3.5 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  riwayah === rf.code
                    ? 'obsidian-dark-control text-white'
                    : 'bg-white/50 text-[#52606d] hover:bg-white/80'
                }`}
              >
                {rf.labelEn}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5" role="group" aria-label="Filter by recitation style">
            {(['all', 'Murattal', 'Mujawwad'] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStyleFilter(s)}
                className={`min-h-[38px] px-3.5 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  styleFilter === s
                    ? 'glass-primary-prism text-white'
                    : 'bg-white/50 text-[#52606d] hover:bg-white/80'
                }`}
              >
                {s === 'all' ? 'All Styles' : s}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Spotlight */}
      {featured && (
        <div className="glass-iridescent-rim rounded-[30px] p-6 flex flex-col sm:flex-row items-center gap-6">
          <CrystalMedallion
            arabicName={featured.arabicName}
            size="lg"
            active={activeReciterId === featured.id}
            onClick={() =>
              onSelectReciter(featured, featured.moshaf[0].id, 1)
            }
          />
          <div className="flex-1 text-center sm:text-left min-w-0">
            <p className="text-xs font-semibold text-[#629bfa] mb-1">Featured Reciter</p>
            <p className="text-sm text-[#52606d]">
              {featured.englishName} · {featured.country} ·{' '}
              <span className="tabular-nums">{featured.moshaf[0].surahTotal}</span> surahs
            </p>
            <p className="text-xs text-[#68737d] mt-1">{featured.moshaf[0].name}</p>
          </div>
          <button
            type="button"
            onClick={() => onSelectReciter(featured, featured.moshaf[0].id, 1)}
            className="obsidian-prism-pill liquid-press min-h-[46px] px-6 text-xs font-semibold flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
          >
            <Play className="w-3.5 h-3.5 text-[#70e5f4] fill-[#70e5f4]" />
            <span>Listen Now</span>
          </button>
        </div>
      )}

      {/* Directory List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((reciter) => {
          const isFav = favoriteReciterIds.includes(reciter.id);
          const primaryMoshaf =
            reciter.moshaf.find((m) => m.riwayahCode === riwayah) ?? reciter.moshaf[0];

          return (
            <div
              key={reciter.id}
              className="glass-frosted-card rounded-[26px] p-4 sm:p-5 flex items-center gap-4"
            >
              {/* Full Arabic name strictly inside medallion, no duplicate Arabic name beside it */}
              <CrystalMedallion
                arabicName={reciter.arabicName}
                size="md"
                active={activeReciterId === reciter.id}
                ariaLabel={`Open recordings for ${reciter.arabicName}`}
                onClick={() => onSelectReciter(reciter, primaryMoshaf.id, 1)}
              />

              <div className="flex-1 min-w-0 space-y-1.5">
                <div className="text-sm font-semibold text-[#252b32] truncate">
                  {reciter.englishName}
                </div>
                <div className="text-xs text-[#68737d] truncate flex items-center gap-1.5">
                  <span dir="rtl" lang="ar" className="truncate">{primaryMoshaf.name}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums shrink-0">{primaryMoshaf.surahTotal} surahs</span>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {reciter.moshaf.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => onSelectReciter(reciter, m.id, 1)}
                      className="min-h-[34px] px-3 rounded-full bg-white/70 hover:bg-white text-[11px] font-semibold text-[#252b32] border border-white cursor-pointer whitespace-nowrap"
                    >
                      {m.riwayahCode.toUpperCase()} · {m.style}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onSelectReciter(reciter, primaryMoshaf.id, 1)}
                  aria-label={`Play ${reciter.englishName}`}
                  className="obsidian-dark-control liquid-press w-11 h-11 rounded-full flex items-center justify-center cursor-pointer"
                >
                  <Play className="w-4 h-4 text-[#70e5f4] fill-[#70e5f4] ml-0.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onToggleFavoriteReciter(reciter.id)}
                  aria-label={
                    isFav
                      ? `Remove ${reciter.englishName} from favorites`
                      : `Favorite ${reciter.englishName}`
                  }
                  className="glass-crystal-clear liquid-press w-10 h-10 rounded-full flex items-center justify-center cursor-pointer"
                >
                  <Heart
                    className={`w-4 h-4 ${
                      isFav ? 'text-[#e78cd4] fill-[#e78cd4]' : 'text-[#68737d]'
                    }`}
                  />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="glass-frosted-card rounded-[26px] p-10 text-center text-sm text-[#68737d]">
          No reciters matched your filters. Adjust the search text or select All Riwayat.
        </div>
      )}
    </div>
  );
}
