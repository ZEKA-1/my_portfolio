import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'

import {
  BookOpen,
  CalendarDays,
  GraduationCap,
  MapPin,
} from 'lucide-react'

const courseworkKeys = [
  'programming',
  'algorithms',
  'networks',
  'architecture',
  'operatingSystems',
  'databases',
  'ai',
  'embedded',
]

function Education() {
  const { t } = useTranslation()

  return (
    <section
      id="education"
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
            {t('education.eyebrow')}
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
            {t('education.title')}
          </h2>
        </motion.div>

        {/* EDUCATION CARD */}
        <motion.article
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
            amount: 0.2,
          }}
          transition={{
            duration: 0.65,
          }}
          className="
            mt-14
            rounded-[28px]
            border
            border-[var(--border-color)]
            bg-[var(--bg-secondary)]
            p-6
            shadow-[var(--shadow-card)]
            sm:p-8
            lg:p-10
          "
        >
          <div
            className="
              grid
              gap-10
              lg:grid-cols-[0.9fr_1.1fr]
              lg:gap-14
            "
          >
            {/* LEFT */}
            <div>
              <div
                className="
                  flex
                  h-14
                  w-14
                  items-center
                  justify-center
                  rounded-2xl
                  bg-blue-500/10
                  text-[var(--brand-primary)]
                "
              >
                <GraduationCap size={26} />
              </div>

              <h3
                className="
                  mt-6
                  text-2xl
                  font-bold
                  leading-tight
                  text-white
                  sm:text-3xl
                "
              >
                {t('education.degree')}
              </h3>

              <p
                className="
                  mt-3
                  text-base
                  font-semibold
                  text-[var(--brand-primary)]
                "
              >
                {t('education.institution')}
              </p>

              <div
                className="
                  mt-6
                  space-y-3
                  text-sm
                  text-[var(--text-muted)]
                "
              >
                <div className="flex items-center gap-3">
                  <MapPin size={17} />

                  <span>
                    {t('education.location')}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <CalendarDays size={17} />

                  <span>
                    {t('education.period')}
                  </span>
                </div>
              </div>
            </div>

            {/* RIGHT */}
            <div>
              <div className="flex items-center gap-3">
                <BookOpen
                  size={20}
                  className="text-[var(--brand-primary)]"
                />

                <p
                  className="
                    text-sm
                    font-semibold
                    uppercase
                    tracking-[0.15em]
                    text-white
                  "
                >
                  {t('education.academicFocus')}
                </p>
              </div>

              <p
                className="
                  mt-5
                  text-base
                  leading-8
                  text-[var(--text-muted)]
                "
              >
                {t('education.description')}
              </p>

              <div
                className="
                  mt-7
                  flex
                  flex-wrap
                  gap-2
                "
              >
                {courseworkKeys.map((key) => (
                  <span
                    key={key}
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
                    {t(`education.coursework.${key}`)}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  )
}

export default Education