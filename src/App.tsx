import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, Code2, Home, Library, Users } from 'lucide-react';
import { ALL_SURAHS } from './data/surahs';
import { BUNDLED_UTHMANI_VERSES, SEED_RECITERS } from './data/recitersAndVerses';
import {
  advanceDownloadProgress,
  computeStorageStats,
  enqueueDownload,
  removeDownload,
  transitionDownloadStatus,
} from './utils/downloadLogic';
import { buildSurahAudioUrl, findActiveAyahByTime } from './utils/quranLogic';
import {
  fetchRealAyahTimings,
  fetchRecitersFromApi,
  fetchSurahVerses,
} from './services/mp3QuranApi';
import { SplashScreen } from './components/screens/SplashScreen';
import { HomeScreen } from './components/screens/HomeScreen';
import { ReciterDirectoryScreen } from './components/screens/ReciterDirectoryScreen';
import { SurahIndexScreen } from './components/screens/SurahIndexScreen';
import { FullPlayerScreen } from './components/screens/FullPlayerScreen';
import { LibraryDownloadsScreen } from './components/screens/LibraryDownloadsScreen';
import { AndroidProjectScreen } from './components/screens/AndroidProjectScreen';
import { MiniPlayer } from './components/MiniPlayer';
import { SettingsModal } from './components/SettingsModal';
import type {
  AppScreen,
  AyahTiming,
  DownloadItem,
  PlayerSettings,
  QuranVerse,
  RecentPlayEntry,
  Reciter,
  RiwayahCode,
  SurahInfo,
} from './types/quran';

const STORAGE_KEY = 'sawt_alquran_state_v1';

interface PersistedState {
  favoriteReciterIds: number[];
  favoriteSurahNumbers: number[];
  downloads: DownloadItem[];
  recentlyPlayed: RecentPlayEntry[];
  settings: PlayerSettings;
}

const DEFAULT_SETTINGS: PlayerSettings = {
  playbackRate: 1,
  repeatMode: 'off',
  sleepTimerMinutes: null,
  reducedMotion: false,
  rtlArabic: true,
  apiSource: 'v4',
  darkPlayerTheme: true,
};

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) throw new Error('empty');
    const parsed = JSON.parse(raw);
    return {
      favoriteReciterIds: Array.isArray(parsed.favoriteReciterIds)
        ? parsed.favoriteReciterIds
        : [123, 51],
      favoriteSurahNumbers: Array.isArray(parsed.favoriteSurahNumbers)
        ? parsed.favoriteSurahNumbers
        : [1, 67, 112],
      downloads: Array.isArray(parsed.downloads) ? parsed.downloads : [],
      recentlyPlayed: Array.isArray(parsed.recentlyPlayed) ? parsed.recentlyPlayed : [],
      settings: { ...DEFAULT_SETTINGS, ...(parsed.settings ?? {}) },
    };
  } catch {
    return {
      favoriteReciterIds: [123, 51],
      favoriteSurahNumbers: [1, 67, 112],
      downloads: [],
      recentlyPlayed: [],
      settings: DEFAULT_SETTINGS,
    };
  }
}

export default function App() {
  const [screen, setScreen] = useState<AppScreen>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') return 'home';
    }
    return 'splash';
  });
  const [previousScreen, setPreviousScreen] = useState<AppScreen>('home');

  const initial = useMemo(() => loadInitialState(), []);
  const [favoriteReciterIds, setFavoriteReciterIds] = useState<number[]>(initial.favoriteReciterIds);
  const [favoriteSurahNumbers, setFavoriteSurahNumbers] = useState<number[]>(initial.favoriteSurahNumbers);
  const [downloads, setDownloads] = useState<DownloadItem[]>(initial.downloads);
  const [recentlyPlayed, setRecentlyPlayed] = useState<RecentPlayEntry[]>(initial.recentlyPlayed);
  const [settings, setSettings] = useState<PlayerSettings>(initial.settings);

  const [reciters, setReciters] = useState<Reciter[]>(SEED_RECITERS);
  const [apiSource, setApiSource] = useState<'live-api' | 'cached-seed'>('cached-seed');
  const [selectedRiwayah, setSelectedRiwayah] = useState<RiwayahCode>('all');
  const [homeSearch, setHomeSearch] = useState('');
  const [settingsOpen, setSettingsOpen] = useState(false);

  // Active playback selection
  const [activeReciterId, setActiveReciterId] = useState<number>(SEED_RECITERS[0].id);
  const [activeMoshafId, setActiveMoshafId] = useState<number>(SEED_RECITERS[0].moshaf[0].id);
  const [activeSurahNumber, setActiveSurahNumber] = useState<number>(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTimeSec, setCurrentTimeSec] = useState(0);
  const [durationSec, setDurationSec] = useState(42);
  const [audioError, setAudioError] = useState<string | null>(null);

  // Verse synchronization
  const [verses, setVerses] = useState<QuranVerse[]>(BUNDLED_UTHMANI_VERSES[1] ?? []);
  const [versesSource, setVersesSource] = useState<'live-api' | 'bundled' | 'unavailable'>('bundled');
  const [timings, setTimings] = useState<AyahTiming[]>([]);
  const [syncEnabled, setSyncEnabled] = useState(true);
  const [manualAyah, setManualAyah] = useState<number | null>(1);

  // Sleep timer countdown
  const [sleepRemainingSec, setSleepRemainingSec] = useState<number | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const activeReciter = useMemo(
    () => reciters.find((r) => r.id === activeReciterId) ?? reciters[0],
    [reciters, activeReciterId]
  );
  const activeMoshaf = useMemo(
    () => activeReciter.moshaf.find((m) => m.id === activeMoshafId) ?? activeReciter.moshaf[0],
    [activeReciter, activeMoshafId]
  );
  const activeSurah = useMemo(
    () => ALL_SURAHS.find((s) => s.number === activeSurahNumber) ?? ALL_SURAHS[0],
    [activeSurahNumber]
  );

  // Persist user library/settings in localStorage
  useEffect(() => {
    const state: PersistedState = {
      favoriteReciterIds,
      favoriteSurahNumbers,
      downloads,
      recentlyPlayed,
      settings,
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [favoriteReciterIds, favoriteSurahNumbers, downloads, recentlyPlayed, settings]);

  // Fetch live MP3Quran reciters catalog on mount with clean fallback
  useEffect(() => {
    const ctrl = new AbortController();
    fetchRecitersFromApi(ctrl.signal).then(({ reciters: list, source }) => {
      if (list.length) {
        setReciters(list);
        setApiSource(source);
        const match = list.find((r) => r.id === activeReciterId) ?? list[0];
        if (match?.moshaf[0]) {
          setActiveReciterId(match.id);
          setActiveMoshafId((prev) =>
            match.moshaf.some((m) => m.id === prev) ? prev : match.moshaf[0].id
          );
        }
      }
    });
    return () => ctrl.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Load authentic Uthmani verses and real ayah timing metadata whenever surah/reciter changes
  useEffect(() => {
    const ctrl = new AbortController();
    fetchSurahVerses(activeSurahNumber, ctrl.signal).then(({ verses: v, source }) => {
      setVerses(v);
      setVersesSource(source);
      if (v.length) setManualAyah(v[0].ayahNumber);
    });
    fetchRealAyahTimings(activeSurahNumber, activeMoshaf.id, ctrl.signal).then((t) => {
      setTimings(t);
    });
    return () => ctrl.abort();
  }, [activeSurahNumber, activeMoshaf.id]);

  // Sync audio element playback rate
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = settings.playbackRate;
    }
  }, [settings.playbackRate]);

  // Download progress processor (atomic completion strictly verified by downloadLogic)
  useEffect(() => {
    const hasActive = downloads.some(
      (d) => d.status === 'queued' || d.status === 'downloading'
    );
    if (!hasActive) return;

    const timer = window.setInterval(() => {
      setDownloads((prev) => {
        let next = prev;
        for (const item of prev) {
          if (item.status === 'queued') {
            next = transitionDownloadStatus(next, item.id, 'start');
            break;
          }
        }
        const active = next.find((d) => d.status === 'downloading');
        if (active) {
          const chunk = Math.max(220 * 1024, Math.round(active.totalBytes * 0.22));
          next = advanceDownloadProgress(next, active.id, chunk);
        }
        return next;
      });
    }, 650);

    return () => window.clearInterval(timer);
  }, [downloads]);

  // Sleep timer countdown
  useEffect(() => {
    if (sleepRemainingSec === null) return;
    if (sleepRemainingSec <= 0) {
      setSleepRemainingSec(null);
      setIsPlaying(false);
      audioRef.current?.pause();
      return;
    }
    const id = window.setInterval(() => {
      setSleepRemainingSec((prev) => (prev !== null ? Math.max(0, prev - 1) : null));
    }, 1000);
    return () => window.clearInterval(id);
  }, [sleepRemainingSec]);

  const navigate = useCallback(
    (next: AppScreen) => {
      if (next === 'player' && screen !== 'player') {
        setPreviousScreen(screen);
      }
      setScreen(next);
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [screen]
  );

  const recordRecent = useCallback(
    (reciter: Reciter, moshafId: number, surahNumber: number) => {
      const surah = ALL_SURAHS.find((s) => s.number === surahNumber) ?? ALL_SURAHS[0];
      const id = `${reciter.id}:${moshafId}:${surahNumber}`;
      const entry: RecentPlayEntry = {
        id,
        reciterId: reciter.id,
        moshafId,
        reciterNameArabic: reciter.arabicName,
        surahNumber: surah.number,
        surahNameArabic: surah.arabicName,
        surahNameEnglish: surah.englishName,
        positionSec: 0,
        durationSec: 0,
        playedAt: Date.now(),
      };
      setRecentlyPlayed((prev) => [entry, ...prev.filter((e) => e.id !== id)].slice(0, 20));
    },
    []
  );

  const handlePlaySelection = useCallback(
    (reciter: Reciter, moshafId: number, surahNumber: number, openPlayer = true) => {
      const moshaf = reciter.moshaf.find((m) => m.id === moshafId) ?? reciter.moshaf[0];
      const url = buildSurahAudioUrl(moshaf.server, surahNumber);

      setActiveReciterId(reciter.id);
      setActiveMoshafId(moshaf.id);
      setActiveSurahNumber(surahNumber);
      setAudioError(null);
      setCurrentTimeSec(0);
      recordRecent(reciter, moshaf.id, surahNumber);

      const audio = audioRef.current;
      if (audio) {
        if (audio.src !== url) {
          audio.src = url;
        }
        audio.playbackRate = settings.playbackRate;
        audio
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => {
            setIsPlaying(false);
            setAudioError(
              'Audio stream could not autoplay or is offline. Tap Play again or check connectivity.'
            );
          });
      }

      if (openPlayer) {
        navigate('player');
      }
    },
    [navigate, recordRecent, settings.playbackRate]
  );

  const handleTogglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const url = buildSurahAudioUrl(activeMoshaf.server, activeSurah.number);
    if (!audio.src) {
      audio.src = url;
    }
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      setAudioError(null);
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          setIsPlaying(false);
          setAudioError('Unable to stream MP3Quran audio right now. Verify network connection.');
        });
    }
  }, [activeMoshaf.server, activeSurah.number, isPlaying]);

  const handleSeek = useCallback((timeSec: number) => {
    const audio = audioRef.current;
    setCurrentTimeSec(timeSec);
    if (audio && Number.isFinite(timeSec)) {
      audio.currentTime = timeSec;
    }
  }, []);

  const handlePrevSurah = useCallback(() => {
    const prevNum = activeSurahNumber > 1 ? activeSurahNumber - 1 : 114;
    handlePlaySelection(activeReciter, activeMoshaf.id, prevNum, false);
  }, [activeSurahNumber, activeReciter, activeMoshaf.id, handlePlaySelection]);

  const handleNextSurah = useCallback(() => {
    const nextNum = activeSurahNumber < 114 ? activeSurahNumber + 1 : 1;
    handlePlaySelection(activeReciter, activeMoshaf.id, nextNum, false);
  }, [activeSurahNumber, activeReciter, activeMoshaf.id, handlePlaySelection]);

  const handleSkipDelta = useCallback(
    (delta: number) => {
      const target = Math.max(0, Math.min(durationSec || 9999, currentTimeSec + delta));
      handleSeek(target);
    },
    [currentTimeSec, durationSec, handleSeek]
  );

  const handleDownloadSurah = useCallback(
    (surah: SurahInfo) => {
      const url = buildSurahAudioUrl(activeMoshaf.server, surah.number);
      setDownloads(
        (prev) =>
          enqueueDownload(prev, {
            reciterId: activeReciter.id,
            moshafId: activeMoshaf.id,
            reciterNameArabic: activeReciter.arabicName,
            surahNumber: surah.number,
            surahNameArabic: surah.arabicName,
            surahNameEnglish: surah.englishName,
            audioUrl: url,
            estimatedSizeMb: surah.estimatedSizeMb,
          }).items
      );
    },
    [activeMoshaf.id, activeMoshaf.server, activeReciter]
  );

  const handleDownloadCompleteQuran = useCallback(() => {
    setDownloads((prev) => {
      let next = prev;
      // Enqueue first 5 priority surahs immediately to keep queue responsive
      for (const surah of ALL_SURAHS.slice(0, 5)) {
        const url = buildSurahAudioUrl(activeMoshaf.server, surah.number);
        next = enqueueDownload(next, {
          reciterId: activeReciter.id,
          moshafId: activeMoshaf.id,
          reciterNameArabic: activeReciter.arabicName,
          surahNumber: surah.number,
          surahNameArabic: surah.arabicName,
          surahNameEnglish: surah.englishName,
          audioUrl: url,
          estimatedSizeMb: surah.estimatedSizeMb,
        }).items;
      }
      return next;
    });
    navigate('library');
  }, [activeMoshaf.id, activeMoshaf.server, activeReciter, navigate]);

  const syncedAyah = useMemo(() => {
    if (!syncEnabled || !timings.length) return manualAyah;
    return findActiveAyahByTime(timings, currentTimeSec * 1000) ?? manualAyah;
  }, [syncEnabled, timings, currentTimeSec, manualAyah]);

  const storageStats = useMemo(() => computeStorageStats(downloads), [downloads]);

  const handleSelectAyah = useCallback(
    (ayahNumber: number) => {
      setManualAyah(ayahNumber);
      const timing = timings.find((t) => t.ayah === ayahNumber);
      if (timing) {
        handleSeek(timing.startTimeMs / 1000);
      }
    },
    [timings, handleSeek]
  );

  const toggleFavReciter = useCallback((id: number) => {
    setFavoriteReciterIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }, []);

  const toggleFavSurah = useCallback((num: number) => {
    setFavoriteSurahNumbers((prev) =>
      prev.includes(num) ? prev.filter((x) => x !== num) : [...prev, num]
    );
  }, []);

  const featuredReciter = reciters[0] ?? SEED_RECITERS[0];
  const featuredSurah = ALL_SURAHS[66]; // Al-Mulk (67)

  const navItems: { id: AppScreen; label: string; icon: typeof Home }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'reciters', label: 'Reciters', icon: Users },
    { id: 'surahs', label: 'Surahs', icon: BookOpen },
    { id: 'library', label: 'Library', icon: Library },
    { id: 'android', label: 'Android APK', icon: Code2 },
  ];

  return (
    <div
      className="min-h-screen pearl-environment text-[#252b32] relative overflow-x-hidden"
      data-screen={screen}
    >
      {/* Whisper-subtle geometric Islamic lattice across the pearl backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 islamic-lattice-overlay opacity-70"
      />

      {/* Native HTML5 Audio engine connected to real MP3Quran servers */}
      <audio
        ref={audioRef}
        preload="none"
        onTimeUpdate={(e) => setCurrentTimeSec(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => {
          if (Number.isFinite(e.currentTarget.duration) && e.currentTarget.duration > 0) {
            setDurationSec(e.currentTarget.duration);
          }
        }}
        onEnded={() => {
          if (settings.repeatMode === 'surah') {
            handleSeek(0);
            audioRef.current?.play().catch(() => {});
          } else if (settings.repeatMode === 'all') {
            handleNextSurah();
          } else {
            setIsPlaying(false);
          }
        }}
        onError={() => {
          setIsPlaying(false);
          setAudioError('Unable to load audio stream from MP3Quran server right now.');
        }}
      />

      {/* Top Navigation Bar (Strict 3-zone contract) */}
      <header className="sticky top-0 z-40 h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8 backdrop-blur-xl bg-[#f7f9fa]/72 border-b border-white/80">
        <button
          type="button"
          onClick={() => navigate('splash')}
          className="text-base font-bold tracking-tight text-[#252b32] whitespace-nowrap shrink-0 cursor-pointer"
        >
          SAWT AL-QURAN
        </button>

        <nav className="hidden md:flex items-center gap-6" aria-label="Primary navigation">
          {navItems.map((item) => {
            const active = screen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 border-b-2 ${
                  active
                    ? 'text-[#252b32] border-[#629bfa]'
                    : 'text-[#68737d] border-transparent hover:text-[#252b32]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => navigate('player')}
            className="obsidian-dark-control liquid-press min-h-[40px] px-4 rounded-full text-xs font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            Open Player
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10">
        {screen === 'splash' && (
          <SplashScreen
            onStartListening={() => navigate('home')}
            onBrowseReciters={() => navigate('reciters')}
            onOpenAndroidProject={() => navigate('android')}
          />
        )}

        {screen === 'home' && (
          <HomeScreen
            reciters={reciters}
            selectedRiwayah={selectedRiwayah}
            onSelectRiwayah={setSelectedRiwayah}
            searchQuery={homeSearch}
            onSearchChange={setHomeSearch}
            featuredReciter={featuredReciter}
            featuredSurah={featuredSurah}
            isPlaying={isPlaying}
            activeReciterId={activeReciterId}
            activeSurahNumber={activeSurahNumber}
            favoritesCount={favoriteReciterIds.length + favoriteSurahNumbers.length}
            completedDownloadsCount={storageStats.completedCount}
            recentCount={recentlyPlayed.length}
            lastRecent={recentlyPlayed[0] ?? null}
            isFeaturedFavorite={favoriteSurahNumbers.includes(featuredSurah.number)}
            onToggleFeaturedFavorite={() => toggleFavSurah(featuredSurah.number)}
            onPlaySelection={(r, mId, sNum) => handlePlaySelection(r, mId, sNum, true)}
            onNavigate={navigate}
            onOpenSettings={() => setSettingsOpen(true)}
            apiSource={apiSource}
          />
        )}

        {screen === 'reciters' && (
          <ReciterDirectoryScreen
            reciters={reciters}
            favoriteReciterIds={favoriteReciterIds}
            activeReciterId={activeReciterId}
            onToggleFavoriteReciter={toggleFavReciter}
            onSelectReciter={(r, mId, sNum) => handlePlaySelection(r, mId, sNum, true)}
          />
        )}

        {screen === 'surahs' && (
          <SurahIndexScreen
            activeReciter={activeReciter}
            activeMoshafId={activeMoshaf.id}
            favoriteSurahNumbers={favoriteSurahNumbers}
            downloads={downloads}
            lastRecent={recentlyPlayed[0] ?? null}
            onPlaySurah={(sNum) =>
              handlePlaySelection(activeReciter, activeMoshaf.id, sNum, true)
            }
            onPlayAll={() => handlePlaySelection(activeReciter, activeMoshaf.id, 1, true)}
            onDownloadSurah={handleDownloadSurah}
            onDownloadCompleteQuran={handleDownloadCompleteQuran}
            onToggleFavoriteSurah={toggleFavSurah}
          />
        )}

        {screen === 'player' && (
          <FullPlayerScreen
            reciter={activeReciter}
            moshafName={activeMoshaf.name}
            surah={activeSurah}
            isPlaying={isPlaying}
            currentTimeSec={currentTimeSec}
            durationSec={durationSec}
            audioError={audioError}
            verses={verses}
            versesSource={versesSource}
            timings={timings}
            activeAyah={syncedAyah}
            syncEnabled={syncEnabled}
            settings={settings}
            sleepRemainingSec={sleepRemainingSec}
            onBack={() => navigate(previousScreen === 'player' ? 'home' : previousScreen)}
            onTogglePlay={handleTogglePlay}
            onSeek={handleSeek}
            onPrevSurah={handlePrevSurah}
            onNextSurah={handleNextSurah}
            onSkipDelta={handleSkipDelta}
            onCycleRepeat={() =>
              setSettings((s) => ({
                ...s,
                repeatMode:
                  s.repeatMode === 'off' ? 'surah' : s.repeatMode === 'surah' ? 'all' : 'off',
              }))
            }
            onCycleSpeed={() =>
              setSettings((s) => {
                const speeds = [0.75, 1, 1.25, 1.5, 2];
                const nextIdx = (speeds.indexOf(s.playbackRate) + 1) % speeds.length;
                return { ...s, playbackRate: speeds[nextIdx] };
              })
            }
            onCycleSleepTimer={() => {
              const options: (number | null)[] = [null, 15, 30, 45, 60];
              const idx = options.indexOf(settings.sleepTimerMinutes);
              const nextMin = options[(idx + 1) % options.length];
              setSettings((s) => ({ ...s, sleepTimerMinutes: nextMin }));
              setSleepRemainingSec(nextMin ? nextMin * 60 : null);
            }}
            onToggleSync={() => setSyncEnabled((prev) => !prev)}
            onSelectAyah={handleSelectAyah}
            onToggleDarkPlayerTheme={() =>
              setSettings((s) => ({ ...s, darkPlayerTheme: !s.darkPlayerTheme }))
            }
            onDownloadCurrent={() => handleDownloadSurah(activeSurah)}
          />
        )}

        {screen === 'library' && (
          <LibraryDownloadsScreen
            downloads={downloads}
            reciters={reciters}
            favoriteReciterIds={favoriteReciterIds}
            favoriteSurahNumbers={favoriteSurahNumbers}
            recentlyPlayed={recentlyPlayed}
            onPauseDownload={(id) =>
              setDownloads((prev) => transitionDownloadStatus(prev, id, 'pause'))
            }
            onResumeDownload={(id) =>
              setDownloads((prev) => transitionDownloadStatus(prev, id, 'resume'))
            }
            onRetryDownload={(id) =>
              setDownloads((prev) => transitionDownloadStatus(prev, id, 'retry'))
            }
            onDeleteDownload={(id) => setDownloads((prev) => removeDownload(prev, id))}
            onPlayDownload={(item) => {
              const r = reciters.find((x) => x.id === item.reciterId) ?? activeReciter;
              handlePlaySelection(r, item.moshafId, item.surahNumber, true);
            }}
            onPlayReciter={(r, mId, sNum) => handlePlaySelection(r, mId, sNum, true)}
            onPlaySurah={(sNum) =>
              handlePlaySelection(activeReciter, activeMoshaf.id, sNum, true)
            }
          />
        )}

        {screen === 'android' && <AndroidProjectScreen />}
      </main>

      {/* Persistent Floating Mini-Player on browsing screens */}
      {screen !== 'splash' && screen !== 'player' && (
        <MiniPlayer
          reciter={activeReciter}
          surah={activeSurah}
          isPlaying={isPlaying}
          currentTimeSec={currentTimeSec}
          durationSec={durationSec}
          onTogglePlay={handleTogglePlay}
          onExpand={() => navigate('player')}
        />
      )}

      {/* Mobile Bottom Navigation Bar (keeps fixed chrome compact) */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-14 px-2 grid grid-cols-5 items-center backdrop-blur-xl bg-[#f7f9fa]/88 border-t border-white/85"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = screen === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(item.id)}
              className={`flex flex-col items-center justify-center min-h-[44px] cursor-pointer ${
                active ? 'text-[#252b32]' : 'text-[#68737d]'
              }`}
            >
              <Icon className={`w-4.5 h-4.5 ${active ? 'text-[#629bfa]' : ''}`} />
              <span className="text-[10px] font-medium mt-0.5 whitespace-nowrap">
                {item.id === 'android' ? 'APK' : item.label}
              </span>
            </button>
          );
        })}
      </nav>

      <SettingsModal
        open={settingsOpen}
        settings={settings}
        onClose={() => setSettingsOpen(false)}
        onUpdate={(partial) => setSettings((s) => ({ ...s, ...partial }))}
      />
    </div>
  );
}
