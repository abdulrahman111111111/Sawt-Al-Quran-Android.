export type AppScreen =
  | 'splash'
  | 'home'
  | 'reciters'
  | 'surahs'
  | 'player'
  | 'library'
  | 'android';

export type RiwayahCode = 'all' | 'hafs' | 'warsh' | 'qalun' | 'duri' | 'shubah';

export interface SurahInfo {
  number: number;
  arabicName: string;
  englishName: string;
  revelationType: 'Makki' | 'Madani';
  versesCount: number;
  juzStart: number;
  estimatedSizeMb: number;
}

export interface JuzInfo {
  number: number;
  arabicTitle: string;
  startSurah: number;
  startAyah: number;
}

export interface MoshafInfo {
  id: number;
  name: string;
  riwayahCode: Exclude<RiwayahCode, 'all'>;
  style: string;
  server: string;
  surahTotal: number;
  surahList: number[];
}

export interface Reciter {
  id: number;
  arabicName: string;
  englishName: string;
  country: string;
  featured?: boolean;
  moshaf: MoshafInfo[];
}

export interface QuranVerse {
  ayahNumber: number;
  textUthmani: string;
  translationEn?: string;
}

export interface AyahTiming {
  ayah: number;
  startTimeMs: number;
  endTimeMs: number;
}

export type DownloadStatus =
  | 'queued'
  | 'downloading'
  | 'paused'
  | 'completed'
  | 'failed';

export interface DownloadItem {
  id: string; // `${reciterId}:${moshafId}:${surahNumber}`
  reciterId: number;
  moshafId: number;
  reciterNameArabic: string;
  surahNumber: number;
  surahNameArabic: string;
  surahNameEnglish: string;
  audioUrl: string;
  totalBytes: number;
  downloadedBytes: number;
  progress: number; // 0..100
  status: DownloadStatus;
  verifiedAtomic: boolean;
  updatedAt: number;
  errorMessage?: string;
}

export interface RecentPlayEntry {
  id: string;
  reciterId: number;
  moshafId: number;
  reciterNameArabic: string;
  surahNumber: number;
  surahNameArabic: string;
  surahNameEnglish: string;
  positionSec: number;
  durationSec: number;
  playedAt: number;
}

export interface PlayerSettings {
  playbackRate: number;
  repeatMode: 'off' | 'surah' | 'all';
  sleepTimerMinutes: number | null;
  reducedMotion: boolean;
  rtlArabic: boolean;
  apiSource: 'v4' | 'v3';
  darkPlayerTheme: boolean;
}
