import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'

import {
  aboutAreas,
  aboutHighlights,
} from '../../data/about'

function About() {
  const { t } = useTranslation()

  return (
    <section
      id="about"
      className="
        relative
        scroll-mt-20
        overflow-hidden
        border-t
        border-[var(--border-color)]
      "
    >
      <div
        className="
          pointer-events-none
          absolute
          -right-48
          top-24
          h-96
          w-96
          rounded-full
          bg-violet-500/[0.04]
          blur-[120px]
        "
      />

      <div className="page-container section-spacing relative z-10">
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
          className="max-w-4xl"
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
            {t('about.eyebrow')}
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
            {t('about.title')}
          </h2>

          <div
            className="
              mt-8
              max-w-3xl
              space-y-5
              text-base
              leading-8
              text-[var(--text-muted)]
              sm:text-lg
            "
          >
            <p>{t('about.paragraphOne')}</p>
            <p>{t('about.paragraphTwo')}</p>
            <p>{t('about.paragraphThree')}</p>
          </div>
        </motion.div>

        {/* MAIN CONTENT */}
        <div
          className="
            mt-16
            grid
            gap-10
            lg:grid-cols-[1.05fr_0.95fr]
            lg:gap-12
          "
        >
          {/* TECHNICAL AREAS */}
          <div
            className="
              grid
              gap-5
              sm:grid-cols-2
            "
          >
            {aboutAreas.map((area, index) => {
              const Icon = area.icon

              return (
                <motion.article
                  key={area.titleKey}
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
                    amount: 0.2,
                  }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.06,
                  }}
                  className="
                    group
                    rounded-2xl
                    border
                    border-[var(--border-color)]
                    bg-[var(--bg-secondary)]
                    p-5
                    transition
                    duration-300
                    hover:-translate-y-1
                    hover:border-blue-400/25
                  "
                >
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className="
                        flex
                        h-11
                        w-11
                        items-center
                        justify-center
                        rounded-xl
                        bg-blue-500/10
                        text-[var(--brand-primary)]
                      "
                    >
                      <Icon size={20} />
                    </div>

                    {area.learning && (
                      <span
                        className="
                          rounded-full
                          border
                          border-blue-400/20
                          bg-blue-500/10
                          px-3
                          py-1
                          text-[10px]
                          font-semibold
                          uppercase
                          tracking-[0.12em]
                          text-blue-400
                        "
                      >
                        {t('about.learning')}
                      </span>
                    )}
                  </div>

                  <h3
                    className="
                      mt-5
                      text-lg
                      font-semibold
                      text-white
                    "
                  >
                    {t(area.titleKey)}
                  </h3>

                  <p
                    className="
                      mt-3
                      text-sm
                      leading-6
                      text-[var(--text-muted)]
                    "
                  >
                    {t(area.descriptionKey)}
                  </p>
                </motion.article>
              )
            })}
          </div>

          {/* ENGINEERING PROFILE */}
          <motion.div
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
            <p
              className="
                text-xs
                font-semibold
                uppercase
                tracking-[0.2em]
                text-[var(--brand-primary)]
              "
            >
              {t('about.profileLabel')}
            </p>

            <h3
              className="
                mt-4
                text-2xl
                font-bold
                text-white
                sm:text-3xl
              "
            >
              {t('about.profileTitle')}
            </h3>

            <div className="mt-8 space-y-7">
              {aboutHighlights.map((highlight) => {
                const Icon = highlight.icon

                return (
                  <div
                    key={highlight.titleKey}
                    className="flex gap-4"
                  >
                    <div
                      className="
                        flex
                        h-11
                        w-11
                        shrink-0
                        items-center
                        justify-center
                        rounded-xl
                        border
                        border-[var(--border-color)]
                        bg-white/[0.025]
                        text-[var(--brand-primary)]
                      "
                    >
                      <Icon size={20} />
                    </div>

                    <div>
                      <h4
                        className="
                          font-semibold
                          text-white
                        "
                      >
                        {t(highlight.titleKey)}
                      </h4>

                      <p
                        className="
                          mt-2
                          text-sm
                          leading-6
                          text-[var(--text-muted)]
                        "
                      >
                        {t(highlight.descriptionKey)}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About