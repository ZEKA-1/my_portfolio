import { useState } from 'react'

import {
  AnimatePresence,
  motion,
} from 'motion/react'

import {
  ChevronDown,
  Download,
  Globe2,
  Menu,
  Moon,
  Sun,
  X,
} from 'lucide-react'

import { useTranslation } from 'react-i18next'

import { navigationItems } from '../../data/navigation'
import { useTheme } from '../../hooks/useTheme'

const languages = [
  {
    code: 'en',
    label: 'English',
    short: 'EN',
  },
  {
    code: 'fr',
    label: 'Français',
    short: 'FR',
  },
  {
    code: 'de',
    label: 'Deutsch',
    short: 'DE',
  },
  {
    code: 'es',
    label: 'Español',
    short: 'ES',
  },
  {
    code: 'pt',
    label: 'Português',
    short: 'PT',
  },
  {
    code: 'tr',
    label: 'Türkçe',
    short: 'TR',
  },
]

function Navbar() {
  const { t, i18n } = useTranslation()

  const {
    theme,
    toggleTheme,
  } = useTheme()

  const [isMenuOpen, setIsMenuOpen] =
    useState(false)

  const [isLanguageOpen, setIsLanguageOpen] =
    useState(false)

  const currentLanguageCode =
    i18n.resolvedLanguage?.split('-')[0] ??
    i18n.language.split('-')[0]

  const currentLanguage =
    languages.find(
      (language) =>
        language.code === currentLanguageCode,
    ) ?? languages[0]

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  const changeLanguage = (
    languageCode: string,
  ) => {
    i18n.changeLanguage(languageCode)

    localStorage.setItem(
      'portfolio-language',
      languageCode,
    )

    setIsLanguageOpen(false)
  }

  return (
    <header
      className="
        fixed
        left-0
        top-0
        z-50
        w-full
      "
    >
      <nav
        className="
          border-b
          border-[var(--border-color)]
          bg-[var(--navbar-bg)]
          backdrop-blur-xl
        "
      >
        <div
          className="
            page-container
            flex
            h-20
            items-center
            justify-between
          "
        >
          {/* =========================================
              LOGO
          ========================================= */}
          <a
            href="#home"
            onClick={closeMenu}
            className="
              group
              flex
              items-center
              gap-2
            "
          >
            <span
              className="
                flex
                h-9
                w-9
                items-center
                justify-center
                rounded-lg
                bg-[var(--brand-primary)]
                text-sm
                font-bold
                text-white
              "
            >
              CZ
            </span>

            <span
              className="
                text-lg
                font-bold
                tracking-tight
                text-[var(--text-primary)]
              "
            >
              Chadrack

              <span
                className="
                  text-[var(--brand-primary)]
                "
              >
                .
              </span>
            </span>
          </a>

          {/* =========================================
              DESKTOP NAVIGATION
          ========================================= */}
          <div
            className="
              hidden
              items-center
              gap-6
              xl:flex
            "
          >
            {navigationItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="
                  text-sm
                  font-medium
                  text-[var(--text-secondary)]
                  transition-colors
                  duration-300
                  hover:text-[var(--text-primary)]
                "
              >
                {t(item.labelKey)}
              </a>
            ))}
          </div>

          {/* =========================================
              DESKTOP ACTIONS
          ========================================= */}
          <div
            className="
              hidden
              items-center
              gap-3
              xl:flex
            "
          >
            {/* THEME BUTTON */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === 'dark'
                  ? 'Switch to light mode'
                  : 'Switch to dark mode'
              }
              title={
                theme === 'dark'
                  ? 'Light mode'
                  : 'Dark mode'
              }
              className="
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-xl
                border
                border-[var(--border-color)]
                bg-[var(--surface-soft)]
                text-[var(--text-secondary)]
                transition
                duration-300
                hover:border-blue-400/30
                hover:text-[var(--brand-primary)]
              "
            >
              {theme === 'dark' ? (
                <Sun size={18} />
              ) : (
                <Moon size={18} />
              )}
            </button>

            {/* LANGUAGE SELECTOR */}
            <div className="relative">
              <button
                type="button"
                onClick={() =>
                  setIsLanguageOpen(
                    (previous) => !previous,
                  )
                }
                className="
                  flex
                  items-center
                  gap-2
                  rounded-xl
                  border
                  border-[var(--border-color)]
                  bg-[var(--surface-soft)]
                  px-3.5
                  py-2.5
                  text-sm
                  font-medium
                  text-[var(--text-secondary)]
                  transition
                  duration-300
                  hover:border-blue-400/30
                  hover:text-[var(--text-primary)]
                "
              >
                <Globe2 size={17} />

                {currentLanguage.short}

                <ChevronDown
                  size={15}
                  className={`
                    transition-transform
                    duration-200

                    ${
                      isLanguageOpen
                        ? 'rotate-180'
                        : ''
                    }
                  `}
                />
              </button>

              <AnimatePresence>
                {isLanguageOpen && (
                  <motion.div
                    initial={{
                      opacity: 0,
                      y: 8,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    exit={{
                      opacity: 0,
                      y: 8,
                    }}
                    transition={{
                      duration: 0.18,
                    }}
                    className="
                      absolute
                      right-0
                      top-[calc(100%+10px)]
                      w-48
                      overflow-hidden
                      rounded-xl
                      border
                      border-[var(--border-color)]
                      bg-[var(--bg-secondary)]
                      p-2
                      shadow-2xl
                    "
                  >
                    {languages.map(
                      (language) => (
                        <button
                          key={language.code}
                          type="button"
                          onClick={() =>
                            changeLanguage(
                              language.code,
                            )
                          }
                          className={`
                            flex
                            w-full
                            items-center
                            justify-between
                            rounded-lg
                            px-3
                            py-2.5
                            text-left
                            text-sm
                            transition

                            ${
                              currentLanguage.code ===
                              language.code
                                ? `
                                  bg-blue-500/10
                                  text-[var(--brand-primary)]
                                `
                                : `
                                  text-[var(--text-secondary)]
                                  hover:bg-blue-500/[0.06]
                                  hover:text-[var(--text-primary)]
                                `
                            }
                          `}
                        >
                          {language.label}

                          <span
                            className="
                              text-xs
                              opacity-60
                            "
                          >
                            {language.short}
                          </span>
                        </button>
                      ),
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* DOWNLOAD CV */}
            <a
              href="/cv/Chadrack-Zeka-CV.pdf"
              download
              className="
                flex
                items-center
                gap-2
                rounded-xl
                bg-[var(--brand-primary)]
                px-5
                py-2.5
                text-sm
                font-semibold
                text-white
                transition
                duration-300
                hover:bg-[var(--brand-hover)]
              "
            >
              <Download size={17} />

              {t('navigation.downloadCV')}
            </a>
          </div>

          {/* =========================================
              MOBILE MENU BUTTON
          ========================================= */}
          <button
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={isMenuOpen}
            onClick={() =>
              setIsMenuOpen(
                (previous) => !previous,
              )
            }
            className="
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-lg
              border
              border-[var(--border-color)]
              bg-[var(--surface-soft)]
              text-[var(--text-primary)]
              transition
              duration-300
              hover:border-blue-400/30
              xl:hidden
            "
          >
            {isMenuOpen ? (
              <X size={21} />
            ) : (
              <Menu size={21} />
            )}
          </button>
        </div>

        {/* =========================================
            MOBILE NAVIGATION
        ========================================= */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{
                opacity: 0,
                height: 0,
              }}
              animate={{
                opacity: 1,
                height: 'auto',
              }}
              exit={{
                opacity: 0,
                height: 0,
              }}
              transition={{
                duration: 0.25,
              }}
              className="
                overflow-hidden
                border-t
                border-[var(--border-color)]
                bg-[var(--bg-primary)]
                xl:hidden
              "
            >
              <div
                className="
                  page-container
                  py-6
                "
              >
                <div className="flex flex-col">

                  {/* NAV LINKS */}
                  {navigationItems.map(
                    (item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        onClick={closeMenu}
                        className="
                          border-b
                          border-[var(--border-color)]
                          py-4
                          text-base
                          font-medium
                          text-[var(--text-secondary)]
                          transition-colors
                          duration-300
                          hover:text-[var(--text-primary)]
                        "
                      >
                        {t(item.labelKey)}
                      </a>
                    ),
                  )}

                  {/* MOBILE SETTINGS */}
                  <div
                    className="
                      mt-6
                      flex
                      items-center
                      justify-between
                      gap-3
                    "
                  >
                    {/* MOBILE THEME BUTTON */}
                    <button
                      type="button"
                      onClick={toggleTheme}
                      aria-label={
                        theme === 'dark'
                          ? 'Switch to light mode'
                          : 'Switch to dark mode'
                      }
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
                        bg-[var(--surface-soft)]
                        text-[var(--text-secondary)]
                        transition
                        duration-300
                        hover:border-blue-400/30
                        hover:text-[var(--brand-primary)]
                      "
                    >
                      {theme === 'dark' ? (
                        <Sun size={19} />
                      ) : (
                        <Moon size={19} />
                      )}
                    </button>

                    {/* CURRENT LANGUAGE */}
                    <div
                      className="
                        flex
                        flex-1
                        items-center
                        gap-2
                        rounded-xl
                        border
                        border-[var(--border-color)]
                        bg-[var(--surface-soft)]
                        px-4
                        py-3
                        text-sm
                        font-medium
                        text-[var(--text-secondary)]
                      "
                    >
                      <Globe2 size={17} />

                      {t('common.language')}

                      <span
                        className="
                          ml-auto
                          font-semibold
                          text-[var(--brand-primary)]
                        "
                      >
                        {currentLanguage.short}
                      </span>
                    </div>
                  </div>

                  {/* MOBILE LANGUAGES */}
                  <div className="mt-4">
                    <div
                      className="
                        grid
                        grid-cols-2
                        gap-2
                      "
                    >
                      {languages.map(
                        (language) => (
                          <button
                            key={language.code}
                            type="button"
                            onClick={() =>
                              changeLanguage(
                                language.code,
                              )
                            }
                            className={`
                              rounded-xl
                              border
                              px-3
                              py-2.5
                              text-sm
                              transition
                              duration-300

                              ${
                                currentLanguage.code ===
                                language.code
                                  ? `
                                    border-blue-400/30
                                    bg-blue-500/10
                                    text-[var(--brand-primary)]
                                  `
                                  : `
                                    border-[var(--border-color)]
                                    bg-[var(--surface-soft)]
                                    text-[var(--text-secondary)]
                                    hover:border-blue-400/20
                                  `
                              }
                            `}
                          >
                            {language.label}
                          </button>
                        ),
                      )}
                    </div>
                  </div>

                  {/* MOBILE CV */}
                  <a
                    href="/cv/Chadrack-Zeka-CV.pdf"
                    download
                    className="
                      mt-6
                      flex
                      items-center
                      justify-center
                      gap-2
                      rounded-xl
                      bg-[var(--brand-primary)]
                      px-5
                      py-3
                      font-semibold
                      text-white
                      transition
                      duration-300
                      hover:bg-[var(--brand-hover)]
                    "
                  >
                    <Download size={18} />

                    {t(
                      'navigation.downloadCV',
                    )}
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}

export default Navbar