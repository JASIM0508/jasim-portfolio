import { motion, useReducedMotion } from "motion/react"
import { BrainCircuit, Code2, Network, PanelsTopLeft } from "lucide-react"
import { FaJava } from "react-icons/fa6"
import { SiC, SiHtml5, SiPython } from "react-icons/si"
import { useTranslation } from "react-i18next"

const programmingLanguages = [
  { key: "python", icon: SiPython, color: "text-[#3776AB]" },
  { key: "c", icon: SiC, color: "text-[#A8B9CC]" },
  { key: "html", icon: SiHtml5, color: "text-[#E34F26]" },
  { key: "java", icon: FaJava, color: "text-[#ED8B00]" },
]

const exploringTopics = [
  { key: "machineLearning", icon: BrainCircuit },
  { key: "webDevelopment", icon: PanelsTopLeft },
  { key: "softwareDevelopment", icon: Code2 },
  { key: "computerNetworks", icon: Network },
]

function TechnicalSkills() {
  const { t } = useTranslation()
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="what-i-use"
      aria-labelledby="technical-skills-title"
      className="mx-auto w-[90%] scroll-mt-24 py-16 md:w-[80%] md:py-20"
    >
      <div className="mb-10 text-left md:mb-14">
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">
          {t("whatIUse.sectionLabel")}
        </p>
        <h2
          id="technical-skills-title"
          className="text-3xl font-semibold leading-tight text-[#FCF7F8] md:text-5xl"
        >
          {t("whatIUse.title")}
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-red-100/60 sm:text-lg">
          {t("whatIUse.description")}
        </p>
      </div>

      <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
        <div>
          <h3 className="mb-5 text-xl font-semibold text-slate-100">
            {t("whatIUse.programmingLanguages.title")}
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {programmingLanguages.map(({ key, icon: Icon, color }, index) => (
              <motion.div
                key={key}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.4,
                  delay: shouldReduceMotion ? 0 : index * 0.07,
                }}
                whileHover={shouldReduceMotion ? undefined : {
                  y: -5,
                  boxShadow:
                    "0 16px 38px rgba(37, 99, 235, 0.16), 0 0 24px rgba(139, 92, 246, 0.12)",
                }}
                className="group flex min-h-28 items-center gap-4 rounded-2xl border border-white/10 bg-[#0b1120]/85 p-5 transition-colors duration-300 hover:border-blue-300/35"
              >
                <span className="grid size-14 shrink-0 place-items-center rounded-xl border border-blue-300/15 bg-gradient-to-br from-blue-400/10 to-violet-500/10">
                  <Icon
                    aria-hidden="true"
                    className={`size-8 ${color} transition-transform duration-300 group-hover:scale-110`}
                  />
                </span>
                <span className="text-lg font-semibold text-slate-100">
                  {t(`whatIUse.programmingLanguages.${key}`)}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-5 text-xl font-semibold text-slate-100">
            {t("whatIUse.currentlyExploring.title")}
          </h3>
          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {exploringTopics.map(({ key, icon: Icon }, index) => (
              <motion.div
                key={key}
                initial={shouldReduceMotion ? false : { opacity: 0, x: 16 }}
                whileInView={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.4,
                  delay: shouldReduceMotion ? 0 : index * 0.08,
                }}
                whileHover={shouldReduceMotion ? undefined : {
                  y: -4,
                  boxShadow:
                    "0 14px 32px rgba(99, 102, 241, 0.15), 0 0 22px rgba(168, 85, 247, 0.12)",
                }}
                className="flex min-h-20 items-center gap-3 rounded-2xl border border-violet-300/15 bg-[#0b1120]/75 p-4 transition-colors duration-300 hover:border-violet-300/35"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-violet-300/15 bg-violet-400/[0.08] text-violet-200">
                  <Icon aria-hidden="true" size={21} />
                </span>
                <span className="text-sm font-medium leading-snug text-slate-200 sm:text-base">
                  {t(`whatIUse.currentlyExploring.${key}`)}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default TechnicalSkills
