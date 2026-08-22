import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'

import {
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
} from 'lucide-react'

import { experiences } from '../../data/experience'

const experienceTranslationKeys: Record<number, string> = {
  1: 'cleancaption',
  2: 'smartGlove',
}

const responsibilityKeys: Record<number, string[]> = {
  1: [
    'one',
    'two',
    'three',
    'four',
    'five',
    'six',
  ],

  2: [
    'one',
    'two',
    'three',
    'four',
    'five',
    'six',
    'seven',
  ],
}

function Experience() {
  const { t } = useTranslation()

  return (
    <section
      id="experience"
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
          -left-44
          top-40
          h-96
          w-96
          rounded-full
          bg-blue-500/[0.05]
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
            {t('experience.eyebrow')}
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
            {t('experience.title')}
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
            {t('experience.description')}
          </p>
        </motion.div>

        {/* EXPERIENCES */}
        <div className="mt-14 space-y-7">
          {experiences.map((experience, index) => {
            const translationKey =
              experienceTranslationKeys[experience.id]

            const role = translationKey
              ? t(
                  `experience.${translationKey}.role`,
                )
              : experience.role

            const type = translationKey
              ? t(
                  `experience.${translationKey}.type`,
                )
              : experience.type

            const description = translationKey
              ? t(
                  `experience.${translationKey}.description`,
                )
              : experience.description

            const keys =
              responsibilityKeys[experience.id] ?? []

            const responsibilities =
              translationKey && keys.length > 0
                ? keys.map((key) =>
                    t(
                      `experience.${translationKey}.responsibilities.${key}`,
                    ),
                  )
                : experience.responsibilities

            return (
              <motion.article
                key={experience.id}
                initial={{
                  opacity: 0,
                  y: 30,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.15,
                }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                }}
                className="
                  rounded-[28px]
                  border
                  border-[var(--border-color)]
                  bg-[var(--bg-secondary)]
                  p-6
                  transition
                  duration-300
                  hover:border-blue-400/20
                  sm:p-8
                "
              >
                <div
                  className="
                    grid
                    gap-10
                    lg:grid-cols-[0.85fr_1.15fr]
                    lg:gap-14
                  "
                >
                  {/* LEFT SIDE */}
                  <div>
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
                      <BriefcaseBusiness size={22} />
                    </div>

                    <span
                      className="
                        mt-6
                        inline-flex
                        rounded-full
                        border
                        border-blue-400/20
                        bg-blue-500/10
                        px-3
                        py-1.5
                        text-[10px]
                        font-semibold
                        uppercase
                        tracking-[0.12em]
                        text-blue-400
                      "
                    >
                      {type}
                    </span>

                    <h3
                      className="
                        mt-5
                        text-2xl
                        font-bold
                        leading-tight
                        text-white
                      "
                    >
                      {role}
                    </h3>

                    {experience.organization && (
                      <div
                        className="
                          mt-4
                          flex
                          items-center
                          gap-2
                          text-sm
                          text-[var(--text-secondary)]
                        "
                      >
                        <Building2 size={17} />

                        {experience.organization}
                      </div>
                    )}

                    {experience.period && (
                      <p
                        className="
                          mt-3
                          text-sm
                          text-[var(--text-muted)]
                        "
                      >
                        {experience.period}
                      </p>
                    )}

                    <p
                      className="
                        mt-6
                        text-sm
                        leading-7
                        text-[var(--text-muted)]
                      "
                    >
                      {description}
                    </p>
                  </div>

                  {/* RIGHT SIDE */}
                  <div>
                    <p
                      className="
                        text-xs
                        font-semibold
                        uppercase
                        tracking-[0.16em]
                        text-[var(--brand-primary)]
                      "
                    >
                      {t('experience.contributions')}
                    </p>

                    <div className="mt-5 space-y-4">
                      {responsibilities.map(
                        (responsibility, itemIndex) => (
                          <div
                            key={itemIndex}
                            className="
                              flex
                              items-start
                              gap-3
                            "
                          >
                            <CheckCircle2
                              size={17}
                              className="
                                mt-1
                                shrink-0
                                text-[var(--brand-primary)]
                              "
                            />

                            <p
                              className="
                                text-sm
                                leading-6
                                text-[var(--text-secondary)]
                              "
                            >
                              {responsibility}
                            </p>
                          </div>
                        ),
                      )}
                    </div>

                    <p
                      className="
                        mt-8
                        text-xs
                        font-semibold
                        uppercase
                        tracking-[0.16em]
                        text-[var(--brand-primary)]
                      "
                    >
                      {t('experience.technologies')}
                    </p>

                    <div
                      className="
                        mt-4
                        flex
                        flex-wrap
                        gap-2
                      "
                    >
                      {experience.technologies.map(
                        (technology) => (
                          <span
                            key={technology}
                            className="
                              rounded-lg
                              border
                              border-[var(--border-color)]
                              bg-white/[0.025]
                              px-3
                              py-2
                              text-xs
                              font-medium
                              text-[var(--text-secondary)]
                            "
                          >
                            {technology}
                          </span>
                        ),
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Experience