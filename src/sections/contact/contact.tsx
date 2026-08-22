import { useState } from 'react'
import type { FormEvent } from 'react'

import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'

import {
  ArrowUpRight,
  GitBranch,
  Mail,
  Send,
} from 'lucide-react'

import { contactInfo } from '../../data/contact'

function Contact() {
  const { t } = useTranslation()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] =
    useState('')

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault()

    const subject = encodeURIComponent(
      t('contact.emailSubject', {
        name,
      }),
    )

    const body = encodeURIComponent(
      `${t('contact.name')}: ${name}\n${t(
        'contact.email',
      )}: ${email}\n\n${t(
        'contact.message',
      )}:\n${message}`,
    )

    window.location.href =
      `mailto:${contactInfo.email}?subject=${subject}&body=${body}`
  }

  return (
    <section
      id="contact"
      className="
        relative
        scroll-mt-20
        overflow-hidden
        border-t
        border-[var(--border-color)]
        bg-white/[0.015]
      "
    >
      <div
        className="
          pointer-events-none
          absolute
          -right-40
          top-40
          h-96
          w-96
          rounded-full
          bg-blue-500/[0.06]
          blur-[120px]
        "
      />

      <div
        className="
          page-container
          section-spacing
          relative
          z-10
        "
      >
        {/* HEADER */}
        <motion.div
          initial={{
            opacity: 0,
            y: 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.3,
          }}
          transition={{
            duration: 0.6,
          }}
          className="max-w-3xl"
        >
          <p
            className="
              mb-4
              text-sm
              font-semibold
              uppercase
              tracking-[0.3em]
              text-[var(--brand-primary)]
            "
          >
            {t('contact.eyebrow')}
          </p>

          <h2
            className="
              text-4xl
              font-bold
              tracking-tight
              text-white
              sm:text-5xl
              lg:text-6xl
            "
          >
            {t('contact.title')}
          </h2>

          <p
            className="
              mt-6
              max-w-2xl
              text-base
              leading-8
              text-[var(--text-muted)]
              sm:text-lg
            "
          >
            {t('contact.description')}
          </p>
        </motion.div>

        <div
          className="
            mt-16
            grid
            gap-8
            lg:grid-cols-[0.8fr_1.2fr]
            lg:gap-12
          "
        >
          {/* LEFT SIDE */}
          <motion.div
            initial={{
              opacity: 0,
              x: -30,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.65,
            }}
            className="space-y-4"
          >
            {/* EMAIL */}
            <a
              href={`mailto:${contactInfo.email}`}
              className="
                group
                flex
                items-center
                justify-between
                gap-5
                rounded-2xl
                border
                border-[var(--border-color)]
                bg-[var(--bg-secondary)]
                p-5
                transition
                duration-300
                hover:border-blue-400/30
                hover:bg-blue-500/[0.04]
              "
            >
              <div className="flex items-center gap-4">
                <div
                  className="
                    flex
                    h-12
                    w-12
                    items-center
                    justify-center
                    rounded-xl
                    bg-blue-500/10
                    text-[var(--brand-primary)]
                  "
                >
                  <Mail size={22} />
                </div>

                <div>
                  <p
                    className="
                      text-xs
                      uppercase
                      tracking-[0.15em]
                      text-[var(--text-muted)]
                    "
                  >
                    {t('contact.email')}
                  </p>

                  <p
                    className="
                      mt-1
                      font-medium
                      text-white
                    "
                  >
                    {contactInfo.email}
                  </p>
                </div>
              </div>

              <ArrowUpRight
                size={19}
                className="
                  text-[var(--text-muted)]
                  transition
                  group-hover:text-[var(--brand-primary)]
                "
              />
            </a>

            {/* GITHUB */}
            <a
              href={contactInfo.github}
              target="_blank"
              rel="noreferrer"
              className="
                group
                flex
                items-center
                justify-between
                gap-5
                rounded-2xl
                border
                border-[var(--border-color)]
                bg-[var(--bg-secondary)]
                p-5
                transition
                duration-300
                hover:border-blue-400/30
                hover:bg-blue-500/[0.04]
              "
            >
              <div className="flex items-center gap-4">
                <div
                  className="
                    flex
                    h-12
                    w-12
                    items-center
                    justify-center
                    rounded-xl
                    bg-blue-500/10
                    text-[var(--brand-primary)]
                  "
                >
                  <GitBranch size={22} />
                </div>

                <div>
                  <p
                    className="
                      text-xs
                      uppercase
                      tracking-[0.15em]
                      text-[var(--text-muted)]
                    "
                  >
                    {t('contact.github')}
                  </p>

                  <p
                    className="
                      mt-1
                      font-medium
                      text-white
                    "
                  >
                    ZEKA-1
                  </p>
                </div>
              </div>

              <ArrowUpRight
                size={19}
                className="
                  text-[var(--text-muted)]
                  transition
                  group-hover:text-[var(--brand-primary)]
                "
              />
            </a>

            {/* LINKEDIN */}
            {contactInfo.linkedin && (
              <a
                href={contactInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="
                  group
                  flex
                  items-center
                  justify-between
                  gap-5
                  rounded-2xl
                  border
                  border-[var(--border-color)]
                  bg-[var(--bg-secondary)]
                  p-5
                  transition
                  duration-300
                  hover:border-blue-400/30
                  hover:bg-blue-500/[0.04]
                "
              >
                <div className="flex items-center gap-4">
                  <div
                    className="
                      flex
                      h-12
                      w-12
                      items-center
                      justify-center
                      rounded-xl
                      bg-blue-500/10
                      text-[var(--brand-primary)]
                    "
                  >
                    <span
                      className="text-lg font-bold"
                      aria-hidden="true"
                    >
                      in
                    </span>
                  </div>

                  <div>
                    <p
                      className="
                        text-xs
                        uppercase
                        tracking-[0.15em]
                        text-[var(--text-muted)]
                      "
                    >
                      {t('contact.linkedin')}
                    </p>

                    <p
                      className="
                        mt-1
                        font-medium
                        text-white
                      "
                    >
                      {t(
                        'contact.connectLinkedin',
                      )}
                    </p>
                  </div>
                </div>

                <ArrowUpRight size={19} />
              </a>
            )}

            {/* AVAILABILITY */}
            <div
              className="
                rounded-2xl
                border
                border-[var(--border-color)]
                bg-blue-500/[0.04]
                p-5
              "
            >
              <div className="flex items-start gap-3">
                <span
                  className="
                    mt-2
                    h-2.5
                    w-2.5
                    shrink-0
                    rounded-full
                    bg-green-400
                  "
                />

                <div>
                  <p
                    className="
                      font-semibold
                      text-white
                    "
                  >
                    {t(
                      'contact.availabilityTitle',
                    )}
                  </p>

                  <p
                    className="
                      mt-2
                      text-sm
                      leading-6
                      text-[var(--text-muted)]
                    "
                  >
                    {t(
                      'contact.availability',
                    )}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* FORM */}
          <motion.form
            initial={{
              opacity: 0,
              x: 30,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.65,
            }}
            onSubmit={handleSubmit}
            className="
              rounded-[28px]
              border
              border-[var(--border-color)]
              bg-[var(--bg-secondary)]
              p-6
              shadow-[var(--shadow-card)]
              sm:p-8
            "
          >
            <h3
              className="
                text-2xl
                font-semibold
                text-white
              "
            >
              {t('contact.formTitle')}
            </h3>

            <p
              className="
                mt-3
                text-sm
                leading-6
                text-[var(--text-muted)]
              "
            >
              {t('contact.formDescription')}
            </p>

            {/* NAME + EMAIL */}
            <div
              className="
                mt-8
                grid
                gap-5
                sm:grid-cols-2
              "
            >
              <div>
                <label
                  htmlFor="name"
                  className="
                    text-sm
                    font-medium
                    text-[var(--text-secondary)]
                  "
                >
                  {t('contact.name')}
                </label>

                <input
                  id="name"
                  type="text"
                  required
                  value={name}
                  onChange={(event) =>
                    setName(
                      event.target.value,
                    )
                  }
                  placeholder={t(
                    'contact.namePlaceholder',
                  )}
                  className="
                    mt-2
                    w-full
                    rounded-xl
                    border
                    border-[var(--border-color)]
                    bg-white/[0.025]
                    px-4
                    py-3.5
                    text-white
                    outline-none
                    transition
                    placeholder:text-[var(--text-muted)]
                    focus:border-blue-400/40
                    focus:bg-blue-500/[0.03]
                  "
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="
                    text-sm
                    font-medium
                    text-[var(--text-secondary)]
                  "
                >
                  {t('contact.email')}
                </label>

                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(event) =>
                    setEmail(
                      event.target.value,
                    )
                  }
                  placeholder={t(
                    'contact.emailPlaceholder',
                  )}
                  className="
                    mt-2
                    w-full
                    rounded-xl
                    border
                    border-[var(--border-color)]
                    bg-white/[0.025]
                    px-4
                    py-3.5
                    text-white
                    outline-none
                    transition
                    placeholder:text-[var(--text-muted)]
                    focus:border-blue-400/40
                    focus:bg-blue-500/[0.03]
                  "
                />
              </div>
            </div>

            {/* MESSAGE */}
            <div className="mt-5">
              <label
                htmlFor="message"
                className="
                  text-sm
                  font-medium
                  text-[var(--text-secondary)]
                "
              >
                {t('contact.message')}
              </label>

              <textarea
                id="message"
                required
                rows={7}
                value={message}
                onChange={(event) =>
                  setMessage(
                    event.target.value,
                  )
                }
                placeholder={t(
                  'contact.messagePlaceholder',
                )}
                className="
                  mt-2
                  w-full
                  resize-none
                  rounded-xl
                  border
                  border-[var(--border-color)]
                  bg-white/[0.025]
                  px-4
                  py-3.5
                  text-white
                  outline-none
                  transition
                  placeholder:text-[var(--text-muted)]
                  focus:border-blue-400/40
                  focus:bg-blue-500/[0.03]
                "
              />
            </div>

            <button
              type="submit"
              className="
                mt-6
                inline-flex
                w-full
                items-center
                justify-center
                gap-2
                rounded-xl
                bg-[var(--brand-primary)]
                px-6
                py-3.5
                font-semibold
                text-white
                transition
                duration-300
                hover:bg-[var(--brand-hover)]
                sm:w-auto
              "
            >
              <Send size={18} />

              {t('contact.send')}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}

export default Contact