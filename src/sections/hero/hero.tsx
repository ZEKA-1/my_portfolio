import { useTranslation } from 'react-i18next'
import { motion } from 'motion/react'
import {
  ArrowDown,
  Download,
} from 'lucide-react'

import { profile } from '../../data/profile'

function Hero() {
  const { t } = useTranslation()

  return (
    <section
      id="home"
      className="
        relative
        w-full
        overflow-hidden
        pt-28
        lg:flex
        lg:min-h-screen
        lg:items-center
        lg:pt-20
      "
    >
      {/* Background decoration */}
      <div
        className="
          pointer-events-none
          absolute
          -left-40
          top-32
          h-96
          w-96
          rounded-full
          bg-blue-500/10
          blur-[120px]
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          -right-40
          bottom-20
          h-96
          w-96
          rounded-full
          bg-violet-500/10
          blur-[120px]
        "
      />

      <div
        className="
          page-container
          relative
          z-10
          grid
          w-full
          min-w-0
          items-center
          gap-12
          pb-20
          sm:gap-14
          lg:grid-cols-[1.2fr_0.8fr]
          lg:gap-20
        "
      >
        {/* LEFT CONTENT */}
        <div
          className="
            w-full
            min-w-0
          "
        >
          {/* Availability */}
          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.5,
            }}
            className="
              mb-6
              inline-flex
              max-w-full
              items-center
              gap-2
              rounded-full
              border
              border-[var(--border-color)]
              bg-white/5
              px-4
              py-2
            "
          >
            <span
              className="
                h-2
                w-2
                shrink-0
                rounded-full
                bg-green-400
              "
            />

            <span
              className="
                text-sm
                font-medium
                text-[var(--text-secondary)]
              "
            >
              {t('hero.availability')}
            </span>
          </motion.div>

          {/* Small intro */}
          <motion.p
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.5,
              delay: 0.1,
            }}
            className="
              mb-4
              text-xs
              font-semibold
              uppercase
              tracking-[0.25em]
              text-[var(--brand-primary)]
              sm:text-sm
              sm:tracking-[0.3em]
            "
          >
            {t('hero.hello')}
          </motion.p>

          {/* Name */}
          <motion.h1
            initial={{
              opacity: 0,
              y: 25,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.6,
              delay: 0.15,
            }}
            className="
              w-full
              max-w-4xl
              break-words
              text-5xl
              font-bold
              leading-[1.05]
              tracking-tight
              sm:text-6xl
              lg:text-7xl
              xl:text-8xl
            "
          >
            Chadrack

            <span
              className="
                block
                text-[var(--brand-primary)]
              "
            >
              Zeka.
            </span>
          </motion.h1>

          {/* Job title */}
          <motion.h2
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.6,
              delay: 0.25,
            }}
            className="
              mt-6
              text-2xl
              font-semibold
              text-[var(--text-secondary)]
              sm:text-3xl
            "
          >
            {t('hero.title')}
          </motion.h2>

          {/* Introduction */}
          <motion.p
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.6,
              delay: 0.35,
            }}
            className="
              mt-6
              w-full
              max-w-2xl
              break-words
              text-base
              leading-7
              text-[var(--text-muted)]
              sm:text-lg
              sm:leading-8
            "
          >
            {t('hero.introduction')}
          </motion.p>

          {/* SPECIALTIES */}
          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.6,
              delay: 0.45,
            }}
            className="
              mt-8
              grid
              w-full
              grid-cols-1
              gap-3
              sm:grid-cols-2
              lg:flex
              lg:flex-wrap
            "
          >
            {profile.specialties.map((specialty) => {
              const Icon = specialty.icon

              return (
                <div
                  key={specialty.translationKey}
                  className="
                    flex
                    min-w-0
                    items-center
                    gap-2
                    rounded-xl
                    border
                    border-[var(--border-color)]
                    bg-white/[0.03]
                    px-4
                    py-2.5
                    text-sm
                    text-[var(--text-secondary)]
                    transition
                    duration-300
                    hover:border-blue-400/30
                    hover:bg-blue-500/5
                  "
                >
                  <Icon
                    size={17}
                    className="
                      shrink-0
                      text-[var(--brand-primary)]
                    "
                  />

                  <span className="min-w-0">
                    {t(specialty.translationKey)}
                  </span>
                </div>
              )
            })}
          </motion.div>

          {/* BUTTONS */}
          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.6,
              delay: 0.55,
            }}
            className="
              mt-10
              flex
              w-full
              flex-col
              gap-4
              sm:flex-row
            "
          >
            {/* Projects Button */}
            <a
              href="#projects"
              className="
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
              {t('hero.projects')}

              <ArrowDown size={18} />
            </a>

            {/* CV Button */}
            <a
              href={profile.cvPath}
              download
              className="
                inline-flex
                w-full
                items-center
                justify-center
                gap-2
                rounded-xl
                border
                border-[var(--border-color)]
                bg-white/5
                px-6
                py-3.5
                font-semibold
                text-[var(--text-secondary)]
                transition
                duration-300
                hover:bg-white/10
                hover:text-white
                sm:w-auto
              "
            >
              <Download size={18} />

              {t('hero.downloadCV')}
            </a>
          </motion.div>
        </div>

        {/* RIGHT CONTENT / PHOTO */}
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.96,
            y: 20,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
          }}
          transition={{
            duration: 0.7,
            delay: 0.3,
          }}
          className="
            relative
            mx-auto
            block
            w-full
            max-w-[300px]
            sm:max-w-[360px]
            md:max-w-[400px]
            lg:max-w-md
          "
        >
          {/* Glow behind photo */}
          <div
            className="
              absolute
              -inset-4
              rounded-[40px]
              bg-blue-500/10
              blur-3xl
              sm:-inset-6
            "
          />

          {/* Photo Card */}
          <div
            className="
              relative
              overflow-hidden
              rounded-[28px]
              border
              border-[var(--border-color)]
              bg-white/[0.035]
              p-2.5
              shadow-[var(--shadow-card)]
              backdrop-blur-xl
              sm:rounded-[32px]
              sm:p-3
            "
          >
            <div
              className="
                relative
                aspect-[4/5]
                overflow-hidden
                rounded-[20px]
                sm:rounded-[24px]
              "
            >
              <img
                src={profile.photo}
                alt={profile.name}
                className="
                  h-full
                  w-full
                  object-cover
                  object-center
                "
              />

              {/* Gradient over bottom of photo */}
              <div
                className="
                  pointer-events-none
                  absolute
                  inset-x-0
                  bottom-0
                  h-32
                  bg-gradient-to-t
                  from-black/50
                  via-black/10
                  to-transparent
                  sm:h-40
                "
              />
            </div>
          </div>

          {/* Floating Badge */}
          <div
            className="
              relative
              mx-auto
              mt-4
              w-fit
              max-w-full
              rounded-2xl
              border
              border-[var(--border-color)]
              bg-[rgba(13,17,28,0.92)]
              px-4
              py-3
              shadow-xl
              backdrop-blur-xl

              sm:absolute
              sm:-bottom-5
              sm:left-1/2
              sm:mt-0
              sm:-translate-x-1/2
              sm:px-5
              sm:py-4

              lg:-bottom-6
              lg:-left-8
              lg:translate-x-0
            "
          >
            <div className="flex items-center gap-3">
              <span
                className="
                  h-2.5
                  w-2.5
                  shrink-0
                  rounded-full
                  bg-green-400
                "
              />

              <div className="min-w-0">
                <p
                  className="
                    text-xs
                    uppercase
                    tracking-[0.15em]
                    text-[var(--text-muted)]
                  "
                >
                  {t('hero.currently')}
                </p>

                <p
                  className="
                    mt-1
                    text-sm
                    font-semibold
                    text-white
                    sm:text-base
                  "
                >
                  {t('hero.building')}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero