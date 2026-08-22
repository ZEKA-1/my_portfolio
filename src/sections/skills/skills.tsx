import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'

import { skillCategories } from '../../data/skills'

function Skills() {
  const { t } = useTranslation()

  return (
    <section
      id="skills"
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
          -left-48
          top-40
          h-96
          w-96
          rounded-full
          bg-blue-500/[0.05]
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
            {t('skills.eyebrow')}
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
            {t('skills.title')}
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
            {t('skills.description')}
          </p>
        </motion.div>

        {/* SKILLS GRID */}
        <div
          className="
            mt-14
            grid
            gap-6
            md:grid-cols-2
            xl:grid-cols-3
          "
        >
          {skillCategories.map((category, index) => {
            const Icon = category.icon

            return (
              <motion.article
                key={category.titleKey}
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
                  duration: 0.55,
                  delay: index * 0.06,
                }}
                className="
                  group
                  rounded-[24px]
                  border
                  border-[var(--border-color)]
                  bg-[var(--bg-secondary)]
                  p-6
                  transition
                  duration-300
                  hover:-translate-y-1
                  hover:border-blue-400/25
                  hover:shadow-[var(--shadow-card)]
                "
              >
                {/* ICON + LEARNING */}
                <div className="flex items-start justify-between gap-4">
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
                    <Icon size={22} />
                  </div>

                  {category.learning && (
                    <span
                      className="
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
                      {t('skills.learning')}
                    </span>
                  )}
                </div>

                {/* TITLE */}
                <h3
                  className="
                    mt-6
                    text-xl
                    font-semibold
                    text-white
                  "
                >
                  {t(category.titleKey)}
                </h3>

                {/* DESCRIPTION */}
                <p
                  className="
                    mt-3
                    text-sm
                    leading-6
                    text-[var(--text-muted)]
                  "
                >
                  {t(category.descriptionKey)}
                </p>

                {/* SKILLS */}
                <div
                  className="
                    mt-6
                    flex
                    flex-wrap
                    gap-2
                  "
                >
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={
                        skill.labelKey ??
                        `${skill.label}-${skillIndex}`
                      }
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
                      {skill.labelKey
                        ? t(skill.labelKey)
                        : skill.label}
                    </span>
                  ))}
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Skills