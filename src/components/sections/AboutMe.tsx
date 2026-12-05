import { motion, useReducedMotion } from "motion/react"
import { BookOpen, GraduationCap } from "lucide-react"
import { useTranslation } from "react-i18next"

const details = [{ key: "degree", icon: GraduationCap }]

function AboutMe() {
  const { t } = useTranslation()
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="mx-auto w-[90%] scroll-mt-24 py-16 md:w-[80%] md:py-24"
    >
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
        whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0b1120]/80 p-6 shadow-[0_20px_70px_rgba(0,0,0,0.22)] backdrop-blur-sm sm:p-9 lg:p-12"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full bg-blue-600/10 blur-[90px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 left-[28%] size-72 rounded-full bg-violet-600/10 blur-[100px]"
        />

        <div className="relative grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-14">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-blue-300">
              {t("aboutMe.sectionLabel")}
            </p>
            <h2
              id="about-title"
              className="text-3xl font-semibold leading-tight text-[#FCF7F8] sm:text-4xl"
            >
              {t("aboutMe.title")}
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300/85 sm:text-lg">
              {t("aboutMe.description")}
            </p>

            <div className="mt-7">
              <div className="mb-3 flex items-center gap-2 text-sm font-medium text-slate-200">
                <BookOpen size={17} className="text-violet-300" />
                {t("aboutMe.learningLabel")}
              </div>
              <div className="flex flex-wrap gap-2">
                {(["python", "c"] as const).map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-blue-300/20 bg-blue-400/[0.08] px-3.5 py-1.5 text-sm font-medium text-blue-100"
                  >
                    {t(`aboutMe.learning.${technology}`)}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {details.map(({ key, icon: Icon }, index) => (
              <motion.div
                key={key}
                initial={shouldReduceMotion ? false : { opacity: 0, x: 16 }}
                whileInView={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.45,
                  delay: shouldReduceMotion ? 0 : index * 0.1,
                }}
                className="flex min-w-0 items-start gap-3 rounded-2xl border border-white/[0.08] bg-slate-950/45 p-4"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-violet-300/15 bg-violet-400/[0.08] text-violet-200">
                  <Icon size={19} />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-medium uppercase tracking-[0.13em] text-slate-400">
                    {t(`aboutMe.details.${key}.label`)}
                  </span>
                  <span className="mt-1 block text-sm font-semibold leading-snug text-slate-100">
                    {t(`aboutMe.details.${key}.value`)}
                  </span>
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default AboutMe
