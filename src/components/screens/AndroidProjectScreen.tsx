import { useState } from 'react';
import { Check, Copy, Download, FileCode2, Smartphone, Terminal } from 'lucide-react';
import { ANDROID_PROJECT_FILES, ANDROID_ZIP_URL } from '../../data/androidProjectFiles';

export function AndroidProjectScreen() {
  const [selectedPath, setSelectedPath] = useState('.github/workflows/build-apk.yml');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const selectedFile =
    ANDROID_PROJECT_FILES.find((f) => f.path === selectedPath) ?? ANDROID_PROJECT_FILES[0];

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard blocked in some browsers
    }
  };

  const debugCmd = './gradlew :app:assembleDebug --no-daemon --stacktrace';
  const releaseCmd = './gradlew :app:assembleRelease';

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-32 space-y-6 animate-screen-enter">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-[#252b32]">
            Native Android Studio Project
          </h1>
          <p className="text-sm text-[#68737d] mt-1 max-w-2xl">
            Updated with official Gradle 8.10.2 wrapper (<code className="text-xs font-mono text-[#252b32]">gradlew</code>, <code className="text-xs font-mono text-[#252b32]">gradlew.bat</code>, <code className="text-xs font-mono text-[#252b32]">gradle-wrapper.jar</code>), <code className="text-xs font-mono text-[#252b32]">app/proguard-rules.pro</code>, JDK 17 / Android SDK 35 (minSdk 26), and a GitHub Actions workflow that builds and saves the Debug APK as a downloadable artifact.
          </p>
        </div>

        <a
          href={ANDROID_ZIP_URL}
          download="SawtAlQuran-Android-Studio.zip"
          className="obsidian-prism-pill liquid-press min-h-[48px] px-7 text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
        >
          <Download className="w-4 h-4 text-[#70e5f4]" />
          <span>Download Corrected ZIP</span>
        </a>
      </div>

      {/* Phone-Friendly GitHub Actions Cloud APK Build Steps */}
      <div className="glass-iridescent-rim rounded-[26px] p-5 sm:p-6 space-y-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-[#252b32]">
          <Smartphone className="w-4 h-4 text-[#629bfa]" />
          <span>Build &amp; Download APK Directly From Your HONOR Phone (No Computer Required)</span>
        </div>
        <ol className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-[#52606d] leading-relaxed list-decimal list-inside">
          <li className="bg-white/60 rounded-2xl p-3.5 border border-white">
            Download the corrected ZIP above and extract it; upload all files (including <code className="font-mono text-[#252b32]">.github/workflows/build-apk.yml</code>) to the root of a GitHub repository.
          </li>
          <li className="bg-white/60 rounded-2xl p-3.5 border border-white">
            Open the repository&apos;s <strong className="text-[#252b32]">Actions</strong> tab, select <strong className="text-[#252b32]">Build Android Debug APK</strong>, and tap <strong className="text-[#252b32]">Run workflow</strong> (JDK 17 + SDK 35).
          </li>
          <li className="bg-white/60 rounded-2xl p-3.5 border border-white">
            When the run finishes green, scroll to <strong className="text-[#252b32]">Artifacts</strong> and tap <strong className="text-[#252b32]">SawtAlQuran-Debug-APK</strong> to download <code className="font-mono text-[#252b32]">app-debug.apk</code> to your phone.
          </li>
        </ol>
        <p className="text-[11px] text-[#68737d]">
          Cloud verification note: JDK and Android SDK are unavailable inside this preview sandbox, so Gradle compilation has not been executed here — GitHub Actions runs the full real compilation when pushed.
        </p>
      </div>

      {/* Exact Gradle APK Build Commands */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          { id: 'debug', label: 'Debug APK Command', cmd: debugCmd, out: 'app/build/outputs/apk/debug/app-debug.apk' },
          { id: 'release', label: 'Release APK Command', cmd: releaseCmd, out: 'app/build/outputs/apk/release/app-release.apk' },
        ].map((item) => (
          <div key={item.id} className="glass-frosted-card rounded-[24px] p-5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#252b32]">
                <Terminal className="w-4 h-4 text-[#629bfa]" />
                <span>{item.label}</span>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(item.id, item.cmd)}
                className="min-h-[32px] px-3 rounded-full bg-white/75 hover:bg-white text-[11px] font-semibold text-[#252b32] inline-flex items-center gap-1.5 cursor-pointer"
              >
                {copiedId === item.id ? <Check className="w-3.5 h-3.5 text-[#49d7a5]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedId === item.id ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <pre className="rounded-xl bg-[#14181f] text-[#70e5f4] font-mono text-xs px-4 py-3 overflow-x-auto">
              {item.cmd}
            </pre>
            <p className="text-[11px] text-[#68737d] font-mono truncate">{item.out}</p>
          </div>
        ))}
      </div>

      {/* File Browser + Code Viewer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <aside className="lg:col-span-4 glass-frosted-card rounded-[26px] p-3 space-y-1 max-h-[560px] overflow-y-auto">
          {ANDROID_PROJECT_FILES.map((file) => {
            const active = file.path === selectedFile.path;
            return (
              <button
                key={file.path}
                type="button"
                onClick={() => setSelectedPath(file.path)}
                className={`w-full text-left px-3 py-2.5 rounded-2xl flex items-start gap-2.5 transition-colors cursor-pointer ${
                  active
                    ? 'obsidian-dark-control text-white'
                    : 'text-[#252b32] hover:bg-white/60'
                }`}
              >
                <FileCode2
                  className={`w-4 h-4 mt-0.5 shrink-0 ${
                    active ? 'text-[#70e5f4]' : 'text-[#629bfa]'
                  }`}
                />
                <div className="min-w-0">
                  <div className="text-xs font-semibold truncate">{file.path.split('/').pop()}</div>
                  <div
                    className={`text-[10px] truncate mt-0.5 ${
                      active ? 'text-[#b6c2cf]' : 'text-[#68737d]'
                    }`}
                  >
                    {file.path}
                  </div>
                </div>
              </button>
            );
          })}
        </aside>

        <div className="lg:col-span-8 glass-obsidian-panel rounded-[26px] overflow-hidden flex flex-col max-h-[560px]">
          <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-white/10">
            <span className="text-xs font-mono text-[#dce3e7] truncate">{selectedFile.path}</span>
            <button
              type="button"
              onClick={() => handleCopy('file', selectedFile.content)}
              className="min-h-[32px] px-3 rounded-full bg-white/12 hover:bg-white/20 text-xs font-semibold text-white inline-flex items-center gap-1.5 cursor-pointer shrink-0"
            >
              {copiedId === 'file' ? <Check className="w-3.5 h-3.5 text-[#49d7a5]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedId === 'file' ? 'Copied' : 'Copy File'}</span>
            </button>
          </div>
          <pre className="p-4 text-[12px] leading-relaxed font-mono text-[#e9eef0] overflow-auto flex-1">
            <code>{selectedFile.content}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
