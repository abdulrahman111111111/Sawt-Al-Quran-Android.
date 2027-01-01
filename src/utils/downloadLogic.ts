import type { DownloadItem } from '../types/quran';

export interface EnqueueDownloadPayload {
  reciterId: number;
  moshafId: number;
  reciterNameArabic: string;
  surahNumber: number;
  surahNameArabic: string;
  surahNameEnglish: string;
  audioUrl: string;
  estimatedSizeMb: number;
}

export function makeDownloadId(reciterId: number, moshafId: number, surahNumber: number): string {
  return `${reciterId}:${moshafId}:${surahNumber}`;
}

export function enqueueDownload(
  items: DownloadItem[],
  payload: EnqueueDownloadPayload,
  nowMs: number = Date.now()
): { items: DownloadItem[]; added: boolean; id: string } {
  const id = makeDownloadId(payload.reciterId, payload.moshafId, payload.surahNumber);
  const existing = items.find((item) => item.id === id);
  if (existing) {
    return { items, added: false, id };
  }
  const totalBytes = Math.max(1, Math.round(payload.estimatedSizeMb * 1024 * 1024));
  const next: DownloadItem = {
    id,
    reciterId: payload.reciterId,
    moshafId: payload.moshafId,
    reciterNameArabic: payload.reciterNameArabic,
    surahNumber: payload.surahNumber,
    surahNameArabic: payload.surahNameArabic,
    surahNameEnglish: payload.surahNameEnglish,
    audioUrl: payload.audioUrl,
    totalBytes,
    downloadedBytes: 0,
    progress: 0,
    status: 'queued',
    verifiedAtomic: false,
    updatedAt: nowMs,
  };
  return { items: [next, ...items], added: true, id };
}

export function transitionDownloadStatus(
  items: DownloadItem[],
  id: string,
  action: 'start' | 'pause' | 'resume' | 'fail' | 'retry' | 'complete',
  nowMs: number = Date.now(),
  errorMessage?: string
): DownloadItem[] {
  return items.map((item) => {
    if (item.id !== id) return item;
    switch (action) {
      case 'start':
      case 'resume':
        if (item.status === 'completed') return item;
        return { ...item, status: 'downloading', errorMessage: undefined, updatedAt: nowMs };
      case 'pause':
        if (item.status !== 'downloading' && item.status !== 'queued') return item;
        return { ...item, status: 'paused', updatedAt: nowMs };
      case 'fail':
        return {
          ...item,
          status: 'failed',
          verifiedAtomic: false,
          errorMessage: errorMessage ?? 'Network interrupted',
          updatedAt: nowMs,
        };
      case 'retry':
        return {
          ...item,
          status: 'queued',
          errorMessage: undefined,
          verifiedAtomic: false,
          updatedAt: nowMs,
        };
      case 'complete':
        // Atomic completion invariant: never mark completed unless 100% downloaded
        if (item.downloadedBytes < item.totalBytes) {
          return item;
        }
        return {
          ...item,
          progress: 100,
          status: 'completed',
          verifiedAtomic: true,
          errorMessage: undefined,
          updatedAt: nowMs,
        };
    }
  });
}

export function advanceDownloadProgress(
  items: DownloadItem[],
  id: string,
  deltaBytes: number,
  nowMs: number = Date.now()
): DownloadItem[] {
  return items.map((item) => {
    if (item.id !== id || item.status !== 'downloading') return item;
    const nextBytes = Math.min(item.totalBytes, Math.max(0, item.downloadedBytes + deltaBytes));
    const progress = Math.min(100, Math.round((nextBytes / item.totalBytes) * 100));
    const completed = nextBytes >= item.totalBytes;
    return {
      ...item,
      downloadedBytes: nextBytes,
      progress,
      status: completed ? 'completed' : 'downloading',
      verifiedAtomic: completed,
      updatedAt: nowMs,
    };
  });
}

export function removeDownload(items: DownloadItem[], id: string): DownloadItem[] {
  return items.filter((item) => item.id !== id);
}

export function computeStorageStats(items: DownloadItem[]): {
  completedBytes: number;
  completedCount: number;
  activeCount: number;
  failedCount: number;
} {
  let completedBytes = 0;
  let completedCount = 0;
  let activeCount = 0;
  let failedCount = 0;
  for (const item of items) {
    if (item.status === 'completed' && item.verifiedAtomic) {
      completedBytes += item.totalBytes;
      completedCount += 1;
    } else if (item.status === 'downloading' || item.status === 'queued') {
      activeCount += 1;
    } else if (item.status === 'failed') {
      failedCount += 1;
    }
  }
  return { completedBytes, completedCount, activeCount, failedCount };
}
