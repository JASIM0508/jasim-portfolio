import { useEffect, useState } from "react"

interface JasimOSLoaderProps {
  onComplete: () => void
}

const MINIMUM_DISPLAY_MS = 1400
const GLITCH_DURATION_MS = 520
const CIRCLE_CIRCUMFERENCE = 2 * Math.PI * 84

const codeFragments = [
  { text: "{ }", top: "19%", left: "13%", delay: "-1.2s", size: "text-xl" },
  { text: "</>", top: "26%", left: "81%", delay: "-3.6s", size: "text-lg" },
  { text: "0x01", top: "67%", left: "12%", delay: "-2.4s", size: "text-xs" },
  { text: "const", top: "73%", left: "84%", delay: "-0.7s", size: "text-sm" },
  { text: "=>", top: "46%", left: "8%", delay: "-4.1s", size: "text-lg" },
  { text: "01", top: "43%", left: "89%", delay: "-1.8s", size: "text-xs" },
]

function JasimOSLoader({ onComplete }: JasimOSLoaderProps) {
  const [progress, setProgress] = useState(0)
  const [glitching, setGlitching] = useState(false)

  useEffect(() => {
    const startedAt = performance.now()
    const readiness = {
      document: false,
      avatar: false,
      fonts: false,
    }
    let cancelled = false
    let finishTimer: number | undefined
    let exitTimer: number | undefined
    const avatar = document.querySelector<HTMLImageElement>(
      '#hero img[alt^="Illustration of a developer"]',
    )

    const advanceProgress = (value: number) => {
      if (!cancelled) setProgress((current) => Math.max(current, value))
    }

    const finishWhenReady = () => {
      if (
        cancelled ||
        finishTimer !== undefined ||
        !readiness.document ||
        !readiness.avatar ||
        !readiness.fonts
      ) {
        return
      }

      const remaining = Math.max(
        0,
        MINIMUM_DISPLAY_MS - (performance.now() - startedAt),
      )
      finishTimer = window.setTimeout(() => {
        if (cancelled) return
        setProgress(100)
        setGlitching(true)
        exitTimer = window.setTimeout(onComplete, GLITCH_DURATION_MS)
      }, remaining)
    }

    const markDocumentReady = () => {
      readiness.document = true
      advanceProgress(44)
      finishWhenReady()
    }

    const markAvatarReady = () => {
      readiness.avatar = true
      advanceProgress(68)
      finishWhenReady()
    }

    const markFontsReady = () => {
      readiness.fonts = true
      advanceProgress(90)
      finishWhenReady()
    }

    const handleAvatarLoad = () => markAvatarReady()
    const handleAvatarError = () => markAvatarReady()
    const handleWindowLoad = () => markDocumentReady()

    advanceProgress(20)

    if (document.readyState === "complete") {
      markDocumentReady()
    } else {
      window.addEventListener("load", handleWindowLoad, { once: true })
    }

    if (!avatar || avatar.complete) {
      markAvatarReady()
    } else {
      avatar.addEventListener("load", handleAvatarLoad, { once: true })
      avatar.addEventListener("error", handleAvatarError, { once: true })
    }

    document.fonts.ready.then(markFontsReady)

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    return () => {
      cancelled = true
      window.removeEventListener("load", handleWindowLoad)
      avatar?.removeEventListener("load", handleAvatarLoad)
      avatar?.removeEventListener("error", handleAvatarError)
      if (finishTimer !== undefined) window.clearTimeout(finishTimer)
      if (exitTimer !== undefined) window.clearTimeout(exitTimer)
      document.body.style.overflow = previousOverflow
    }
  }, [onComplete])

  const terminalLines = [
    { text: "BOOT SEQUENCE / JASIM CORE", ready: progress >= 20 },
    { text: "MOUNTING PORTFOLIO MODULES", ready: progress >= 44 },
    { text: "LOADING HERO AVATAR", ready: progress >= 68 },
    { text: "CALIBRATING TYPE SYSTEM", ready: progress >= 90 },
  ]

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`JASIM OS loading, ${progress}%`}
      className={`jasim-os-loader fixed inset-0 z-[100] flex min-h-svh flex-col overflow-hidden bg-[#03050d] text-white ${
        glitching ? "jasim-os-loader--glitch" : ""
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_46%,rgba(37,99,235,0.16),transparent_35%),radial-gradient(ellipse_at_51%_54%,rgba(124,58,237,0.15),transparent_51%),linear-gradient(145deg,#02040b_0%,#080b18_48%,#03040b_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 size-[min(78vw,42rem)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue-300/[0.06] shadow-[0_0_100px_rgba(59,130,246,0.07)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 size-[min(62vw,33rem)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-300/[0.07]"
      />

      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {codeFragments.map((fragment) => (
          <span
            key={fragment.text + fragment.top}
            className={`jasim-os-particle absolute font-mono font-semibold tracking-widest text-blue-200/30 ${fragment.size}`}
            style={{
              top: fragment.top,
              left: fragment.left,
              animationDelay: fragment.delay,
            }}
          >
            {fragment.text}
          </span>
        ))}
        {Array.from({ length: 18 }, (_, index) => (
          <span
            key={index}
            className="jasim-os-star absolute size-1 rounded-full bg-blue-200/60"
            style={{
              top: `${8 + ((index * 37) % 84)}%`,
              left: `${5 + ((index * 53) % 90)}%`,
              animationDelay: `${-((index * 7) % 30) / 10}s`,
            }}
          />
        ))}
      </div>

      <header className="relative z-10 flex items-center justify-between px-5 pt-6 sm:px-8 sm:pt-8">
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-lg border border-blue-300/25 bg-blue-400/[0.08] font-mono text-xs font-bold tracking-wider text-blue-100 shadow-[0_0_22px_rgba(59,130,246,0.14)]">
            JA
          </span>
          <span className="font-mono text-[10px] font-medium tracking-[0.2em] text-slate-400 sm:text-xs">
            JASIM OS <span className="text-blue-300/70">/ PORTFOLIO BOOT</span>
          </span>
        </div>
        <span className="flex items-center gap-2 font-mono text-[9px] tracking-[0.16em] text-slate-500 sm:text-[10px]">
          <span
            className={`size-1.5 rounded-full ${
              progress === 100
                ? "bg-emerald-300 shadow-[0_0_12px_rgba(110,231,183,0.9)]"
                : "bg-blue-300 shadow-[0_0_12px_rgba(96,165,250,0.8)]"
            }`}
          />
          {progress === 100 ? "ONLINE" : "INITIALIZING"}
        </span>
      </header>

      <main className="relative z-10 flex flex-1 flex-col items-center justify-center px-5 py-8">
        <div className="mb-7 text-center sm:mb-9">
          <p className="font-mono text-[10px] font-medium tracking-[0.38em] text-blue-200/70 sm:text-xs">
            PERSONAL SYSTEM
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-[0.16em] text-white sm:text-4xl">
            JASIM <span className="bg-gradient-to-r from-blue-300 via-indigo-300 to-violet-300 bg-clip-text text-transparent">OS</span>
          </h1>
        </div>

        <div
          role="progressbar"
          aria-label="Portfolio startup progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
          className="relative grid size-56 place-items-center sm:size-64"
        >
          <div
            aria-hidden="true"
            className="jasim-os-orbit absolute inset-2 rounded-full border border-dashed border-blue-200/20"
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 200 200"
            className="absolute inset-0 size-full -rotate-90 overflow-visible"
          >
            <defs>
              <linearGradient id="jasim-os-progress" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="52%" stopColor="#6366f1" />
                <stop offset="100%" stopColor="#c084fc" />
              </linearGradient>
              <filter id="jasim-os-glow" x="-60%" y="-60%" width="220%" height="220%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <circle
              cx="100"
              cy="100"
              r="84"
              fill="none"
              stroke="rgba(148,163,184,0.14)"
              strokeWidth="2"
            />
            <circle
              cx="100"
              cy="100"
              r="84"
              fill="none"
              stroke="url(#jasim-os-progress)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={CIRCLE_CIRCUMFERENCE}
              strokeDashoffset={CIRCLE_CIRCUMFERENCE * (1 - progress / 100)}
              filter="url(#jasim-os-glow)"
              className="jasim-os-progress-ring"
            />
          </svg>

          <div className="jasim-os-logo relative grid size-36 place-items-center rounded-full border border-white/[0.06] bg-[#080d1b]/80 shadow-[inset_0_0_35px_rgba(59,130,246,0.12),0_0_55px_rgba(99,102,241,0.12)] sm:size-40">
            <svg
              role="img"
              aria-label="JA monogram"
              viewBox="0 0 180 130"
              className="w-[112px] drop-shadow-[0_0_20px_rgba(96,165,250,0.55)] sm:w-32"
            >
              <defs>
                <linearGradient id="jasim-os-logo-fill" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#e0f2fe" />
                  <stop offset="42%" stopColor="#60a5fa" />
                  <stop offset="100%" stopColor="#c084fc" />
                </linearGradient>
              </defs>
              <g transform="skewX(-7)">
                <text x="90" y="101" textAnchor="middle" fontFamily="Poppins, sans-serif" fontSize="91" fontWeight="900" fill="#17163c">JA</text>
                <text x="90" y="96" textAnchor="middle" fontFamily="Poppins, sans-serif" fontSize="91" fontWeight="900" fill="#24215a">JA</text>
                <text x="90" y="91" textAnchor="middle" fontFamily="Poppins, sans-serif" fontSize="91" fontWeight="900" fill="#37318c">JA</text>
                <text x="90" y="86" textAnchor="middle" fontFamily="Poppins, sans-serif" fontSize="91" fontWeight="900" fill="url(#jasim-os-logo-fill)" stroke="#dbeafe" strokeWidth="0.8">JA</text>
              </g>
            </svg>
          </div>
          <span className="absolute bottom-1 left-1/2 -translate-x-1/2 font-mono text-[9px] tracking-[0.22em] text-blue-200/45">
            CORE / 01
          </span>
        </div>

        <div className="mt-7 flex items-baseline gap-1.5 font-mono sm:mt-8">
          <span className="text-4xl font-light tabular-nums tracking-tight text-white sm:text-5xl">
            {progress}
          </span>
          <span className="text-sm text-blue-200/65">%</span>
        </div>
        <p className="mt-2 min-h-5 text-center font-mono text-[9px] tracking-[0.18em] text-blue-100/65 sm:text-[10px]">
          {progress === 100
            ? "SYSTEM ONLINE / WELCOME"
            : progress >= 90
              ? "FINALIZING INTERFACE"
              : progress >= 68
                ? "VERIFYING HERO ASSET"
                : progress >= 44
                  ? "LOADING VISUAL MODULES"
                  : "INITIALIZING PORTFOLIO"}
        </p>

        <div className="mt-7 w-full max-w-[19rem] rounded-xl border border-blue-200/10 bg-slate-950/65 px-4 py-3 shadow-[0_12px_42px_rgba(0,0,0,0.28)] backdrop-blur-md sm:mt-8">
          <div className="mb-2 flex items-center gap-1.5 border-b border-white/[0.06] pb-2">
            <span className="size-1.5 rounded-full bg-rose-400/80" />
            <span className="size-1.5 rounded-full bg-amber-300/80" />
            <span className="size-1.5 rounded-full bg-emerald-300/80" />
            <span className="ml-auto font-mono text-[8px] tracking-wider text-slate-500">
              BOOT.LOG
            </span>
          </div>
          <div className="space-y-1 font-mono text-[9px] leading-relaxed sm:text-[10px]">
            {terminalLines.map((line) => (
              <p
                key={line.text}
                className={line.ready ? "text-blue-100/80" : "text-slate-600"}
              >
                <span className={line.ready ? "text-violet-300" : "text-slate-700"}>
                  {line.ready ? "›" : "·"}
                </span>{" "}
                {line.text}
                {line.ready && <span className="ml-1 text-emerald-300/70">OK</span>}
              </p>
            ))}
            {progress === 100 && (
              <p className="text-emerald-200">
                <span className="text-emerald-300">›</span> INTERFACE READY
              </p>
            )}
          </div>
        </div>
      </main>

      <footer className="relative z-10 flex items-center justify-between px-5 pb-5 font-mono text-[8px] tracking-[0.16em] text-slate-600 sm:px-8 sm:pb-7 sm:text-[9px]">
        <span>PORTFOLIO SYSTEM / JA-01</span>
        <span>STARTUP SEQUENCE</span>
      </footer>
    </div>
  )
}

export default JasimOSLoader
