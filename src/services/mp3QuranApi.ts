import type { AyahTiming, QuranVerse, Reciter } from '../types/quran';
import { BUNDLED_UTHMANI_VERSES, SEED_RECITERS } from '../data/recitersAndVerses';
import { classifyRiwayahCode } from '../utils/quranLogic';

const MP3QURAN_V3_RECITERS = 'https://www.mp3quran.net/api/v3/reciters?language=ar';
const MP3QURAN_V3_TIMING = 'https://www.mp3quran.net/api/v3/ayat_timing';
const ALQURAN_CLOUD_SURAH = 'https://api.alquran.cloud/v1/surah';

export interface RecitersFetchResult {
  reciters: Reciter[];
  source: 'live-api' | 'cached-seed';
}

export async function fetchRecitersFromApi(
  signal?: AbortSignal
): Promise<RecitersFetchResult> {
  try {
    const res = await fetch(MP3QURAN_V3_RECITERS, { signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const rawList = Array.isArray(data?.reciters) ? data.reciters : [];
    if (!rawList.length) throw new Error('Empty reciters');

    const mapped: Reciter[] = rawList
      .slice(0, 60)
      .map((item: any) => {
        const moshafRaw = Array.isArray(item?.moshaf) ? item.moshaf : [];
        const moshaf = moshafRaw
          .filter((m: any) => m?.server && m?.surah_list)
          .map((m: any) => {
            const surahList = String(m.surah_list)
              .split(',')
              .map((n: string) => parseInt(n.trim(), 10))
              .filter((n: number) => Number.isFinite(n) && n >= 1 && n <= 114);
            return {
              id: Number(m.id) || Number(item.id) * 100,
              name: String(m.name ?? 'حفص عن عاصم'),
              riwayahCode: classifyRiwayahCode(String(m.name ?? '')),
              style: String(m.name ?? '').includes('مجود') ? 'Mujawwad' : 'Murattal',
              server: String(m.server),
              surahTotal: Number(m.surah_total) || surahList.length,
              surahList,
            };
          });
        if (!moshaf.length) return null;
        return {
          id: Number(item.id),
          arabicName: String(item.name ?? ''),
          englishName: String(item.name ?? ''),
          country: 'MP3Quran',
          featured: [123, 51, 112, 118, 30, 102].includes(Number(item.id)),
          moshaf,
        } as Reciter;
      })
      .filter(Boolean) as Reciter[];

    if (!mapped.length) throw new Error('No valid reciters');

    // Keep curated full Arabic/English names for flagship reciters, sort Hafs first, and prioritize flagships
    const seedById = new Map(SEED_RECITERS.map((r) => [r.id, r]));
    const flagshipOrder = new Map(SEED_RECITERS.map((r, i) => [r.id, i]));
    const enriched = mapped
      .map((r) => {
        const sortedMoshaf = [...r.moshaf].sort((a, b) =>
          a.riwayahCode === 'hafs' ? -1 : b.riwayahCode === 'hafs' ? 1 : 0
        );
        const seed = seedById.get(r.id);
        return seed
          ? {
              ...r,
              arabicName: seed.arabicName,
              englishName: seed.englishName,
              country: seed.country,
              featured: seed.featured,
              moshaf: sortedMoshaf,
            }
          : { ...r, moshaf: sortedMoshaf };
      })
      .sort((a, b) => {
        const ai = flagshipOrder.get(a.id) ?? 999;
        const bi = flagshipOrder.get(b.id) ?? 999;
        return ai - bi;
      });

    return { reciters: enriched, source: 'live-api' };
  } catch {
    return { reciters: SEED_RECITERS, source: 'cached-seed' };
  }
}

export async function fetchSurahVerses(
  surahNumber: number,
  signal?: AbortSignal
): Promise<{ verses: QuranVerse[]; source: 'live-api' | 'bundled' | 'unavailable' }> {
  try {
    const res = await fetch(`${ALQURAN_CLOUD_SURAH}/${surahNumber}/editions/quran-uthmani,en.sahih`, {
      signal,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const payload = await res.json();
    const editions = Array.isArray(payload?.data) ? payload.data : [];
    const ar = editions[0]?.ayahs ?? [];
    const en = editions[1]?.ayahs ?? [];
    if (!ar.length) throw new Error('No ayahs returned');
    const verses: QuranVerse[] = ar.map((a: any, idx: number) => ({
      ayahNumber: Number(a.numberInSurah) || idx + 1,
      textUthmani: String(a.text ?? ''),
      translationEn: en[idx]?.text ? String(en[idx].text) : undefined,
    }));
    return { verses, source: 'live-api' };
  } catch {
    if (BUNDLED_UTHMANI_VERSES[surahNumber]) {
      return { verses: BUNDLED_UTHMANI_VERSES[surahNumber], source: 'bundled' };
    }
    return { verses: [], source: 'unavailable' };
  }
}

/**
 * Fetches REAL ayah synchronization timings from MP3Quran API v3.
 * Never fabricates timestamps — returns [] when timing metadata is unavailable for the selected read/surah.
 */
export async function fetchRealAyahTimings(
  surahNumber: number,
  readId: number,
  signal?: AbortSignal
): Promise<AyahTiming[]> {
  try {
    const res = await fetch(`${MP3QURAN_V3_TIMING}?surah=${surahNumber}&read=${readId}`, { signal });
    if (!res.ok) return [];
    const data = await res.json();
    if (!Array.isArray(data)) return [];
    return data
      .filter(
        (entry: any) =>
          Number.isFinite(Number(entry?.ayah)) &&
          Number.isFinite(Number(entry?.start_time)) &&
          Number.isFinite(Number(entry?.end_time))
      )
      .map((entry: any) => ({
        ayah: Number(entry.ayah),
        startTimeMs: Number(entry.start_time),
        endTimeMs: Number(entry.end_time),
      }))
      .sort((a: AyahTiming, b: AyahTiming) => a.startTimeMs - b.startTimeMs);
  } catch {
    return [];
  }
}
