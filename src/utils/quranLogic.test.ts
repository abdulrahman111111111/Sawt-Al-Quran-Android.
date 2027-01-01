import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildSurahAudioUrl,
  classifyRiwayahCode,
  filterReciters,
  filterSurahs,
  findActiveAyahByTime,
  formatPlaybackTime,
  padSurahNumber,
} from './quranLogic';
import { ALL_SURAHS } from '../data/surahs';
import { SEED_RECITERS } from '../data/recitersAndVerses';

test('padSurahNumber formats 1..114 with 3 digits', () => {
  assert.equal(padSurahNumber(1), '001');
  assert.equal(padSurahNumber(18), '018');
  assert.equal(padSurahNumber(114), '114');
});

test('buildSurahAudioUrl normalizes trailing slash correctly', () => {
  assert.equal(
    buildSurahAudioUrl('https://server8.mp3quran.net/afs', 67),
    'https://server8.mp3quran.net/afs/067.mp3'
  );
  assert.equal(
    buildSurahAudioUrl('https://server8.mp3quran.net/afs/', 1),
    'https://server8.mp3quran.net/afs/001.mp3'
  );
});

test('formatPlaybackTime handles mm:ss and hh:mm:ss', () => {
  assert.equal(formatPlaybackTime(0), '00:00');
  assert.equal(formatPlaybackTime(75), '01:15');
  assert.equal(formatPlaybackTime(3661), '1:01:01');
});

test('filterReciters filters accurately by riwayah and Arabic/English query', () => {
  const warsh = filterReciters(SEED_RECITERS, '', 'warsh');
  assert.ok(warsh.length >= 3);
  assert.ok(warsh.every((r) => r.moshaf.some((m) => m.riwayahCode === 'warsh')));

  const alafasy = filterReciters(SEED_RECITERS, 'العفاسي', 'all');
  assert.equal(alafasy.length, 1);
  assert.equal(alafasy[0].englishName, 'Mishary Rashid Alafasy');
});

test('filterSurahs contains all 114 surahs and supports Arabic/English/number search', () => {
  assert.equal(ALL_SURAHS.length, 114);
  const kahf = filterSurahs(ALL_SURAHS, 'Al-Kahf');
  assert.equal(kahf.length, 1);
  assert.equal(kahf[0].number, 18);

  const mulk = filterSurahs(ALL_SURAHS, 'الملك');
  assert.equal(mulk.length, 1);
  assert.equal(mulk[0].number, 67);

  const madani = filterSurahs(ALL_SURAHS, '', 'Madani');
  assert.ok(madani.length > 20 && madani.length < 40);
});

test('findActiveAyahByTime strictly requires real timing metadata', () => {
  assert.equal(findActiveAyahByTime([], 1000), null);
  const timings = [
    { ayah: 1, startTimeMs: 0, endTimeMs: 4200 },
    { ayah: 2, startTimeMs: 4200, endTimeMs: 9100 },
    { ayah: 3, startTimeMs: 9100, endTimeMs: 13500 },
  ];
  assert.equal(findActiveAyahByTime(timings, 0), 1);
  assert.equal(findActiveAyahByTime(timings, 4500), 2);
  assert.equal(findActiveAyahByTime(timings, 13499), 3);
  assert.equal(findActiveAyahByTime(timings, 16000), 3);
});

test('classifyRiwayahCode maps Arabic and English names properly', () => {
  assert.equal(classifyRiwayahCode('ورش عن نافع'), 'warsh');
  assert.equal(classifyRiwayahCode('قالون عن نافع'), 'qalun');
  assert.equal(classifyRiwayahCode('حفص عن عاصم'), 'hafs');
});
