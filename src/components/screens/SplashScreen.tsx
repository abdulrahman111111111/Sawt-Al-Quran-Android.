import { ArrowRight, Headphones, Code2 } from 'lucide-react';
import { CrystalQuranEmblem } from '../LiquidGlass';

interface SplashScreenProps {
  onStartListening: () => void;
  onBrowseReciters: () => void;
  onOpenAndroidProject: () => void;
}

export function SplashScreen({
  onStartListening,
  onBrowseReciters,
  onOpenAndroidProject,
}: SplashScreenProps) {
  return (
    <section
      className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center px-5 py-6 sm:px-8 sm:py-8 animate-screen-enter overflow-hidden"
      aria-label="Welcome to Sawt Al-Quran"
    >
      {/* Floating refractive glass geometric prisms inspired by reference art */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute top-14 left-12 w-36 h-36 rounded-[36px] glass-iridescent-rim rotate-12 opacity-65 animate-prism-drift"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute bottom-16 right-14 w-44 h-28 rounded-[32px] glass-crystal-clear -rotate-6 opacity-70 animate-prism-drift-slow"
      />

      <div className="relative z-10 w-full max-w-4xl mx-auto">
        <div className="glass-iridescent-rim rounded-[36px] px-6 py-10 sm:px-14 sm:py-12 flex flex-col items-center text-center">
          {/* Crystal Quran Emblem */}
          <div className="mb-5">
            <CrystalQuranEmblem size={156} />
          </div>

          {/* Arabic Calligraphy Wordmark */}
          <h1
            dir="rtl"
            lang="ar"
            style={{ fontFamily: 'var(--font-quran)' }}
            className="text-5xl sm:text-6xl font-normal text-[#1e242c] leading-[1.45] tracking-normal mb-4"
          >
            صوت القرآن
          </h1>

          {/* English Branding */}
          <p className="text-lg sm:text-xl font-semibold tracking-[0.22em] text-[#252b32] mb-4">
            SAWT AL-QURAN
          </p>

          <p className="max-w-xl text-sm sm:text-base text-[#596470] leading-relaxed mb-9">
            Immersive Quran audio recitation crafted in Dynamic Liquid Glass, featuring live MP3Quran streaming, authentic Uthmani verse synchronization, and the complete native Android Studio Kotlin &amp; Jetpack Compose project.
          </p>

          {/* Primary Actions: Obsidian Pill (Reference 4) + Crystal Button (Reference 1) */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <button
              type="button"
              onClick={onStartListening}
              className="obsidian-prism-pill liquid-press w-full sm:w-auto min-h-[52px] px-9 py-3.5 text-sm font-semibold text-white flex items-center justify-center gap-2.5 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#629bfa]"
            >
              <Headphones className="w-4 h-4 text-[#70e5f4]" />
              <span>Start Listening</span>
            </button>

            <button
              type="button"
              onClick={onBrowseReciters}
              className="glass-crystal-clear liquid-press w-full sm:w-auto min-h-[52px] px-8 py-3.5 rounded-full text-sm font-semibold text-[#252b32] flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#629bfa]"
            >
              <span>Browse Reciters</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenAndroidProject}
            className="mt-8 inline-flex items-center gap-2 text-xs font-medium text-[#52606d] hover:text-[#252b32] underline underline-offset-4 cursor-pointer min-h-[40px] px-3"
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>Inspect Native Android Studio Project &amp; Gradle APK Build</span>
          </button>
        </div>

        {/* Clean editorial summary row beneath hero card */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          {[
            { value: '114', label: 'Complete Surahs' },
            { value: '30', label: 'Quran Juz' },
            { value: 'API 26+', label: 'Native Android Target' },
            { value: '6 Screens', label: 'Compose Liquid Glass' },
          ].map((item) => (
            <div key={item.label} className="glass-frosted-card rounded-2xl px-4 py-4">
              <div className="text-lg font-semibold text-[#252b32] tabular-nums">{item.value}</div>
              <div className="text-xs text-[#68737d] mt-0.5">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
