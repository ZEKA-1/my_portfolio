import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'

import {
  ExternalLink,
  GitBranch,
} from 'lucide-react'

import { projects } from '../../data/projects'

const projectTranslationKeys: Record<number, string> = {
  1: 'cleancaption',
  2: 'smartGlove',
  3: 'workopia',
  4: 'cpuScheduler',
}

function Projects() {
  const { t } = useTranslation()

  return (
    <section
      id="projects"
      className="
        relative
        scroll-mt-20
        overflow-hidden
        border-t
        border-[var(--border-color)]
      "
    >
      {/* Background glow */}
      <div
        className="
          pointer-events-none
          absolute
          -right-48
          top-40
          h-96
          w-96
          rounded-full
          bg-violet-500/[0.05]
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
            {t('projects.eyebrow')}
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
            {t('projects.title')}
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
            {t('projects.description')}
          </p>
        </motion.div>

        {/* PROJECT GRID */}
        <div
          className="
            mt-14
            grid
            gap-7
            lg:grid-cols-2
          "
        >
          {projects.map((project, index) => {
            const translationKey =
              projectTranslationKeys[project.id]

            const category = translationKey
              ? t(
                  `projects.items.${translationKey}.category`,
                )
              : project.category

            const description = translationKey
              ? t(
                  `projects.items.${translationKey}.description`,
                )
              : project.description

            return (
              <motion.article
                key={project.id}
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
                  delay: index * 0.07,
                }}
                className="
                  group
                  overflow-hidden
                  rounded-[26px]
                  border
                  border-[var(--border-color)]
                  bg-[var(--bg-secondary)]
                  transition
                  duration-300
                  hover:-translate-y-1
                  hover:border-blue-400/25
                  hover:shadow-[var(--shadow-card)]
                "
              >
                {/* IMAGE */}
                <div
                  className="
                    relative
                    aspect-[16/9]
                    overflow-hidden
                    border-b
                    border-[var(--border-color)]
                    bg-gradient-to-br
                    from-blue-500/[0.08]
                    via-[var(--bg-secondary)]
                    to-violet-500/[0.08]
                  "
                >
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="
                        h-full
                        w-full
                        object-cover
                        transition
                        duration-500
                        group-hover:scale-[1.03]
                      "
                    />
                  ) : (
                    <div
                      className="
                        flex
                        h-full
                        items-center
                        justify-center
                      "
                    >
                      <span
                        className="
                          text-5xl
                          font-bold
                          tracking-tight
                          text-blue-400/30
                          sm:text-6xl
                        "
                      >
                        {project.shortTitle}
                      </span>
                    </div>
                  )}

                  {project.featured && (
                    <span
                      className="
                        absolute
                        left-5
                        top-5
                        rounded-full
                        border
                        border-blue-400/20
                        bg-[rgba(8,11,18,0.75)]
                        px-3
                        py-1.5
                        text-[10px]
                        font-semibold
                        uppercase
                        tracking-[0.14em]
                        text-blue-400
                        backdrop-blur-lg
                      "
                    >
                      {category}
                    </span>
                  )}
                </div>

                {/* CONTENT */}
                <div className="p-6 sm:p-7">
                  {!project.featured && (
                    <p
                      className="
                        text-xs
                        font-semibold
                        uppercase
                        tracking-[0.16em]
                        text-[var(--brand-primary)]
                      "
                    >
                      {category}
                    </p>
                  )}

                  <h3
                    className="
                      mt-3
                      text-2xl
                      font-bold
                      text-white
                    "
                  >
                    {project.title}
                  </h3>

                  <p
                    className="
                      mt-4
                      text-sm
                      leading-7
                      text-[var(--text-muted)]
                    "
                  >
                    {description}
                  </p>

                  {/* TECHNOLOGIES */}
                  <div
                    className="
                      mt-6
                      flex
                      flex-wrap
                      gap-2
                    "
                  >
                    {project.technologies.map(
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

                  {/* LINKS */}
                  <div
                    className="
                      mt-7
                      flex
                      flex-wrap
                      gap-3
                    "
                  >
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="
                          inline-flex
                          items-center
                          gap-2
                          rounded-xl
                          border
                          border-[var(--border-color)]
                          bg-white/[0.025]
                          px-4
                          py-2.5
                          text-sm
                          font-semibold
                          text-[var(--text-secondary)]
                          transition
                          duration-300
                          hover:border-blue-400/30
                          hover:bg-blue-500/[0.05]
                          hover:text-white
                        "
                      >
                        <GitBranch size={17} />

                        {t('projects.viewCode')}
                      </a>
                    )}

                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="
                          inline-flex
                          items-center
                          gap-2
                          rounded-xl
                          bg-[var(--brand-primary)]
                          px-4
                          py-2.5
                          text-sm
                          font-semibold
                          text-white
                          transition
                          duration-300
                          hover:bg-[var(--brand-hover)]
                        "
                      >
                        {t('projects.liveDemo')}

                        <ExternalLink size={16} />
                      </a>
                    )}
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

export default Projects