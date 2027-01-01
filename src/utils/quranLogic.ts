import type { AyahTiming, Reciter, RiwayahCode, SurahInfo } from '../types/quran';

export function padSurahNumber(surahNumber: number): string {
  const safe = Math.max(1, Math.min(114, Math.floor(surahNumber)));
  return String(safe).padStart(3, '0');
}

export function buildSurahAudioUrl(server: string, surahNumber: number): string {
  const normalized = server.endsWith('/') ? server : `${server}/`;
  return `${normalized}${padSurahNumber(surahNumber)}.mp3`;
}

export function formatPlaybackTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const total = Math.floor(seconds);
  const hrs = Math.floor(total / 3600);
  const mins = Math.floor((total % 3600) / 60);
  const secs = total % 60;
  const mm = String(mins).padStart(2, '0');
  const ss = String(secs).padStart(2, '0');
  return hrs > 0 ? `${hrs}:${mm}:${ss}` : `${mm}:${ss}`;
}

export function formatStorageMb(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0.0 MB';
  const mb = bytes / (1024 * 1024);
  if (mb >= 1024) {
    return `${(mb / 1024).toFixed(2)} GB`;
  }
  return `${mb.toFixed(1)} MB`;
}

export function filterReciters(
  reciters: Reciter[],
  query: string,
  riwayah: RiwayahCode
): Reciter[] {
  const q = query.trim().toLowerCase();
  return reciters.filter((reciter) => {
    const matchesRiwayah =
      riwayah === 'all' ||
      reciter.moshaf.some((m) => m.riwayahCode === riwayah);
    if (!matchesRiwayah) return false;
    if (!q) return true;
    return (
      reciter.arabicName.toLowerCase().includes(q) ||
      reciter.englishName.toLowerCase().includes(q) ||
      reciter.country.toLowerCase().includes(q) ||
      reciter.moshaf.some((m) => m.name.toLowerCase().includes(q))
    );
  });
}

export function filterSurahs(
  surahs: SurahInfo[],
  query: string,
  revelationFilter: 'all' | 'Makki' | 'Madani' = 'all'
): SurahInfo[] {
  const q = query.trim().toLowerCase();
  return surahs.filter((surah) => {
    if (revelationFilter !== 'all' && surah.revelationType !== revelationFilter) {
      return false;
    }
    if (!q) return true;
    return (
      String(surah.number) === q ||
      padSurahNumber(surah.number).includes(q) ||
      surah.arabicName.toLowerCase().includes(q) ||
      surah.englishName.toLowerCase().includes(q)
    );
  });
}

/**
 * Resolves the active ayah ONLY when genuine timing metadata exists.
 * Never fabricates timestamps. Returns null if timings are empty or out of bounds.
 */
export function findActiveAyahByTime(
  timings: AyahTiming[],
  currentTimeMs: number
): number | null {
  if (!timings.length || !Number.isFinite(currentTimeMs) || currentTimeMs < 0) {
    return null;
  }
  let low = 0;
  let high = timings.length - 1;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    const segment = timings[mid];
    if (currentTimeMs >= segment.startTimeMs && currentTimeMs < segment.endTimeMs) {
      return segment.ayah;
    }
    if (currentTimeMs < segment.startTimeMs) {
      high = mid - 1;
    } else {
      low = mid + 1;
    }
  }
  const last = timings[timings.length - 1];
  if (currentTimeMs >= last.endTimeMs && last.endTimeMs > 0) {
    return last.ayah;
  }
  return null;
}

export function classifyRiwayahCode(rawName: string): Exclude<RiwayahCode, 'all'> {
  const lower = rawName.toLowerCase();
  if (lower.includes('ورش') || lower.includes('warsh')) return 'warsh';
  if (lower.includes('قالون') || lower.includes('qalun') || lower.includes('qalon')) return 'qalun';
  if (lower.includes('دوري') || lower.includes('duri') || lower.includes('dori')) return 'duri';
  if (lower.includes('شعبة') || lower.includes('shubah')) return 'shubah';
  return 'hafs';
}
