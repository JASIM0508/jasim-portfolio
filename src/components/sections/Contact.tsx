import React from "react"
import { useTranslation } from "react-i18next"
import { motion, useReducedMotion } from "motion/react"
import { ArrowUpRight, Github, Linkedin, Mail, Send } from "lucide-react"
import BlurText from "../bits/TextAnimations/BlurText/BlurText"

const contactLinks = [
  {
    key: "email",
    value: "Jasimahamed484@gmail.com",
    href: "mailto:Jasimahamed484@gmail.com",
    icon: Mail,
  },
  {
    key: "github",
    value: "github.com/JASIM0508",
    href: "https://github.com/JASIM0508",
    icon: Github,
  },
  {
    key: "linkedin",
    value: "linkedin.com/in/jasim-ahamed-a9b83737b/",
    href: "https://www.linkedin.com/in/jasim-ahamed-a9b83737b/",
    icon: Linkedin,
  },
]

const inputClassName =
  "mt-2 w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-slate-100 outline-none transition duration-200 placeholder:text-slate-500 focus:border-blue-400/60 focus:ring-2 focus:ring-blue-400/15"

const Contact: React.FC = () => {
  const { t } = useTranslation()
  const shouldReduceMotion = useReducedMotion()

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = String(formData.get("name") ?? "").trim()
    const email = String(formData.get("email") ?? "").trim()
    const subject = String(formData.get("subject") ?? "").trim()
    const message = String(formData.get("message") ?? "").trim()
    const body = `${t("contact.form.emailName")}: ${name}\n${t("contact.form.emailAddress")}: ${email}\n\n${message}`
    const mailto = `mailto:Jasimahamed484@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

    window.location.href = mailto
  }

  return (
    <section id="contact" className="w-[90%] scroll-mt-24 md:w-[80%]">
      <div className="mx-auto w-full max-w-7xl py-20">
        <div className="mb-12 text-left md:mb-14">
          <BlurText
            text={t("contact.sectionLabel")}
            className="mb-2 text-2xl font-semibold text-[#FCF7F8]"
          />
          <h1 className="text-3xl font-semibold leading-tight text-[#FCF7F8] md:text-5xl">
            {t("contact.title")}
          </h1>
        </div>

        <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:gap-7">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.55 }}
            className="relative isolate overflow-hidden rounded-3xl border border-blue-300/15 bg-gradient-to-br from-[#101b36]/90 via-[#111027]/90 to-[#0b1120]/95 p-6 shadow-[0_20px_70px_rgba(0,0,0,0.28)] backdrop-blur-xl sm:p-8 lg:p-9"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 -z-10 size-64 rounded-full bg-blue-500/15 blur-[90px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-28 -left-16 -z-10 size-64 rounded-full bg-violet-500/15 blur-[90px]"
            />

            <h2 className="text-2xl font-semibold text-[#FCF7F8] sm:text-3xl">
              {t("contact.socialHeading")}
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-slate-300/80">
              {t("contact.description1")}
            </p>

            <div className="mt-8 space-y-3">
              {contactLinks.map(({ key, value, href, icon: Icon }) => (
                <motion.a
                  key={key}
                  href={href}
                  target={key === "email" ? undefined : "_blank"}
                  rel={key === "email" ? undefined : "noopener noreferrer"}
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.2 }}
                  className="group flex min-w-0 items-center gap-3 rounded-2xl border border-white/[0.08] bg-slate-950/35 p-3.5 transition-colors hover:border-blue-300/40 hover:bg-blue-400/[0.06] sm:gap-4 sm:p-4"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-blue-300/15 bg-blue-400/[0.08] text-blue-200 transition-colors group-hover:border-violet-300/30 group-hover:text-violet-200">
                    <Icon aria-hidden="true" size={20} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-medium uppercase tracking-[0.14em] text-slate-400">
                      {t(`contact.links.${key}`)}
                    </span>
                    <span className="mt-1 block break-all text-sm font-medium text-slate-100 sm:text-base">
                      {value}
                    </span>
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    size={18}
                    className="shrink-0 text-slate-500 transition-colors group-hover:text-blue-200"
                  />
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.55,
              delay: shouldReduceMotion ? 0 : 0.08,
            }}
            className="rounded-3xl border border-violet-300/15 bg-gradient-to-br from-[#111027]/90 via-[#0d1222]/90 to-[#0b1120]/95 p-6 shadow-[0_20px_70px_rgba(0,0,0,0.28)] backdrop-blur-xl sm:p-8 lg:p-9"
          >
            <h2 className="text-2xl font-semibold text-[#FCF7F8]">
              {t("contact.form.heading")}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              {t("contact.form.emailNote")}
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid gap-4 xl:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="text-sm font-medium text-slate-200">
                    {t("contact.form.labels.name")}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    minLength={2}
                    placeholder={t("contact.form.placeholders.name")}
                    className={inputClassName}
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="text-sm font-medium text-slate-200">
                    {t("contact.form.labels.email")}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    placeholder={t("contact.form.placeholders.email")}
                    className={inputClassName}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="text-sm font-medium text-slate-200">
                  {t("contact.form.labels.subject")}
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  placeholder={t("contact.form.placeholders.subject")}
                  className={inputClassName}
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="text-sm font-medium text-slate-200">
                  {t("contact.form.labels.message")}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  minLength={10}
                  rows={5}
                  placeholder={t("contact.form.placeholders.message")}
                  className={`${inputClassName} min-h-32 resize-y`}
                />
              </div>

              <button
                type="submit"
                className="neon-button-hover inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-violet-500 px-5 py-3.5 text-sm font-semibold text-white shadow-[0_8px_28px_rgba(99,102,241,0.25)] transition duration-200 hover:-translate-y-0.5 hover:from-blue-400 hover:to-violet-400 hover:shadow-[0_12px_34px_rgba(99,102,241,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b1120] sm:w-auto"
              >
                <Send aria-hidden="true" size={17} />
                {t("contact.form.buttons.send")}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact