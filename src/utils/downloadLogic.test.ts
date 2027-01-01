import test from 'node:test';
import assert from 'node:assert/strict';
import {
  advanceDownloadProgress,
  computeStorageStats,
  enqueueDownload,
  removeDownload,
  transitionDownloadStatus,
} from './downloadLogic';

const samplePayload = {
  reciterId: 123,
  moshafId: 12301,
  reciterNameArabic: 'مشاري بن راشد العفاسي',
  surahNumber: 67,
  surahNameArabic: 'الملك',
  surahNameEnglish: 'Al-Mulk',
  audioUrl: 'https://server8.mp3quran.net/afs/067.mp3',
  estimatedSizeMb: 5.0,
};

test('enqueueDownload prevents duplicate entries', () => {
  const first = enqueueDownload([], samplePayload, 100);
  assert.equal(first.added, true);
  assert.equal(first.items.length, 1);

  const dup = enqueueDownload(first.items, samplePayload, 200);
  assert.equal(dup.added, false);
  assert.equal(dup.items.length, 1);
});

test('atomic completion guard refuses incomplete downloads', () => {
  const { items, id } = enqueueDownload([], samplePayload, 100);
  const started = transitionDownloadStatus(items, id, 'start', 110);
  const half = advanceDownloadProgress(started, id, started[0].totalBytes / 2, 120);
  assert.equal(half[0].status, 'downloading');
  assert.equal(half[0].verifiedAtomic, false);

  const attemptedComplete = transitionDownloadStatus(half, id, 'complete', 130);
  assert.equal(attemptedComplete[0].status, 'downloading');
  assert.equal(attemptedComplete[0].verifiedAtomic, false);

  const finished = advanceDownloadProgress(half, id, started[0].totalBytes, 140);
  assert.equal(finished[0].status, 'completed');
  assert.equal(finished[0].verifiedAtomic, true);
  assert.equal(finished[0].progress, 100);
});

test('pause, fail, retry, and remove transitions work deterministically', () => {
  const { items, id } = enqueueDownload([], samplePayload, 100);
  const paused = transitionDownloadStatus(items, id, 'pause', 110);
  assert.equal(paused[0].status, 'paused');

  const failed = transitionDownloadStatus(paused, id, 'fail', 120, 'Timeout');
  assert.equal(failed[0].status, 'failed');
  assert.equal(failed[0].errorMessage, 'Timeout');

  const retried = transitionDownloadStatus(failed, id, 'retry', 130);
  assert.equal(retried[0].status, 'queued');

  const stats = computeStorageStats(retried);
  assert.equal(stats.activeCount, 1);
  assert.equal(stats.completedCount, 0);

  const removed = removeDownload(retried, id);
  assert.equal(removed.length, 0);
});
