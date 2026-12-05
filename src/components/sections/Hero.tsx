import resumePdf from '../../assets/Jasim_Ahamed_Resume.pdf'
import developerAvatar from '../../assets/masked-developer-avatar.png'
import { lazy, Suspense, useEffect, useState } from 'react'
import { ArrowDown, ArrowRight, CodeXml, Download, Gamepad2, Github, Linkedin } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { SiC, SiPython } from 'react-icons/si'
import { useTranslation } from 'react-i18next'

const Particles = lazy(() => import('../bits/Backgrounds/Particles/Particles'))

function Hero() {
  const { t } = useTranslation()
  const shouldReduceMotion = useReducedMotion()
  const [showParticles, setShowParticles] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setShowParticles(true), 500)
    return () => clearTimeout(timer)
  }, [])

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative isolate flex min-h-[calc(100svh-5rem)] w-full items-center overflow-hidden px-5 py-14 sm:px-8 sm:py-16 xl:min-h-screen xl:px-12 xl:py-12"
    >
      <div className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(circle_at_76%_42%,rgba(37,99,235,0.2),transparent_32%),radial-gradient(circle_at_84%_72%,rgba(168,85,247,0.12),transparent_28%),radial-gradient(circle_at_18%_35%,rgba(124,58,237,0.13),transparent_24%),linear-gradient(135deg,#020617_0%,#070a14_55%,#020617_100%)]" />
      <div className="pointer-events-none absolute left-[8%] top-[18%] -z-10 h-72 w-72 rounded-full bg-blue-600/10 blur-[100px]" />
      <div className="pointer-events-none absolute bottom-[8%] right-[4%] -z-10 h-80 w-80 rounded-full bg-violet-600/10 blur-[110px]" />

      {showParticles && (
        <div className="pointer-events-none absolute inset-0 -z-10 opacity-40">
          <Suspense fallback={null}>
            <Particles
              particleColors={['#60a5fa', '#a78bfa']}
              particleCount={180}
              particleSpread={10}
              speed={0.04}
              particleBaseSize={36}
              moveParticlesOnHover={true}
              alphaParticles={true}
              disableRotation={false}
            />
          </Suspense>
        </div>
      )}

      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-8 xl:grid-cols-[minmax(0,1.05fr)_minmax(500px,0.95fr)] xl:gap-6">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 flex max-w-3xl flex-col items-center text-center xl:items-start xl:text-left"
        >
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: shouldReduceMotion ? 0 : 0.15, duration: shouldReduceMotion ? 0 : 0.55 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-500/60 bg-slate-950/60 px-4 py-2 text-sm font-medium text-slate-200 shadow-[0_0_22px_rgba(37,99,235,0.12)] backdrop-blur-sm"
          >
            <span aria-hidden="true">👋</span>
            Hey, I&apos;m
          </motion.p>

          <h1 className="text-balance text-[clamp(3rem,6.3vw,5.4rem)] font-black leading-[0.98] tracking-[-0.055em] text-white">
            Jasim{' '}
            <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-violet-400 bg-clip-text text-transparent">
              Ahamed
            </span>
          </h1>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: shouldReduceMotion ? 0 : 0.3, duration: shouldReduceMotion ? 0 : 0.65 }}
            className="mt-5 space-y-4"
          >
            <p className="flex flex-wrap justify-center gap-x-3 text-base font-medium text-blue-100/90 sm:text-lg xl:justify-start">
              <span>CSE Student</span>
              <span aria-hidden="true" className="text-violet-400">|</span>
              <span>Developer</span>
              <span aria-hidden="true" className="text-violet-400">|</span>
              <span>Tech Enthusiast</span>
            </p>
            <p className="max-w-xl text-base leading-relaxed text-slate-300/80 sm:text-lg">
              A Computer Science and Engineering student passionate about building innovative projects,
              learning new technologies, and exploring the world of software development.
            </p>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: shouldReduceMotion ? 0 : 0.45, duration: shouldReduceMotion ? 0 : 0.65 }}
            className="mt-8 flex flex-wrap justify-center gap-4 xl:justify-start"
          >
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="group neon-button-hover inline-flex items-center justify-center gap-2.5 rounded-xl border border-blue-300/50 bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_30px_rgba(59,130,246,0.3)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_42px_rgba(139,92,246,0.5)] active:translate-y-0"
            >
              Hire Me
              <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <a
              href={resumePdf}
              download="Jasim_Ahamed_Resume.pdf"
              className="neon-button-hover inline-flex items-center justify-center gap-2 rounded-xl border border-indigo-400/70 bg-slate-950/55 px-6 py-3.5 text-sm font-semibold text-slate-100 shadow-[0_0_20px_rgba(99,102,241,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-violet-300 hover:bg-indigo-950/60 hover:shadow-[0_0_30px_rgba(139,92,246,0.25)]"
            >
              <Download size={18} />
              {t('hero.social_links.resume_label')}
            </a>
          </motion.div>

          <div className="mt-6 flex items-center justify-center gap-3 xl:justify-start">
            <a
              href="https://github.com/JASIM0508"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="grid size-12 place-items-center rounded-full border border-slate-700/80 bg-slate-900/70 text-slate-200 transition-colors hover:border-blue-400/50 hover:text-blue-200"
            >
              <Github size={21} />
            </a>
            <a
              href="https://www.linkedin.com/in/jasim-ahamed-a9b83737b/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="grid size-12 place-items-center rounded-full border border-slate-700/80 bg-slate-900/70 text-slate-200 transition-colors hover:border-blue-400/50 hover:text-blue-200"
            >
              <Linkedin size={21} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, x: 90 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.95, delay: shouldReduceMotion ? 0 : 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-[2] flex min-h-[360px] w-full items-center justify-center sm:min-h-[430px] xl:min-h-[680px] xl:justify-end"
        >
          <div className="relative mx-auto flex aspect-square w-full max-w-[650px] items-center justify-center xl:mr-0">
            <div className="pointer-events-none absolute inset-[8%] rounded-full bg-blue-600/15 blur-[70px]" />
            <img
              src={developerAvatar}
              alt="Illustration of a developer wearing a hoodie and headphones"
              className="hero-avatar-float relative z-10 h-full w-full select-none object-contain drop-shadow-[0_25px_60px_rgba(37,99,235,0.22)]"
              draggable={false}
            />
            <div className="hero-avatar-float absolute left-[13%] top-[13%] z-20" style={{ animationDelay: '-1.1s' }} aria-hidden="true">
              <div className="grid size-14 place-items-center rounded-2xl border border-blue-300/35 bg-slate-950/65 text-3xl shadow-[0_0_24px_rgba(59,130,246,0.24)] backdrop-blur-md sm:size-16">
                <SiPython className="text-[#63b3ed]" />
              </div>
            </div>
            <div className="hero-avatar-float absolute right-[13%] top-[17%] z-20" style={{ animationDelay: '-3.3s' }} aria-hidden="true">
              <div className="grid size-14 place-items-center rounded-2xl border border-violet-300/35 bg-slate-950/65 text-3xl text-blue-100 shadow-[0_0_24px_rgba(139,92,246,0.26)] backdrop-blur-md sm:size-16">
                <SiC />
              </div>
            </div>
            <div className="hero-avatar-float absolute left-[2%] top-[46%] z-20" style={{ animationDelay: '-2.2s' }} aria-hidden="true">
              <div className="grid size-14 place-items-center rounded-2xl border border-blue-300/35 bg-slate-950/70 text-blue-100 shadow-[0_0_24px_rgba(59,130,246,0.25)] backdrop-blur-md sm:size-16">
                <CodeXml size={32} />
              </div>
            </div>
            <div className="hero-avatar-float absolute right-[2%] top-[50%] z-20" style={{ animationDelay: '-4.1s' }} aria-hidden="true">
              <div className="grid size-14 place-items-center rounded-2xl border border-fuchsia-300/35 bg-slate-950/70 text-fuchsia-100 shadow-[0_0_24px_rgba(217,70,239,0.24)] backdrop-blur-md sm:size-16">
                <Gamepad2 size={30} />
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <button
        type="button"
        onClick={() => scrollToSection('what-i-use')}
        className="absolute bottom-5 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center text-blue-300 transition-colors hover:text-violet-300 md:flex"
        aria-label={t('hero.scroll_aria_label')}
      >
        <span className="mb-2 text-xs opacity-70">{t('hero.scroll_indicator')}</span>
        <ArrowDown size={22} className="animate-bounce" />
      </button>
    </section>
  )
}

export default Hero