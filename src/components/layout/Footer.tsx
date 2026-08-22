import {
  ArrowUp,
  Code2,
  Mail,
} from 'lucide-react'

import { useTranslation } from 'react-i18next'

import { contactInfo } from '../../data/contact'
import { navigationItems } from '../../data/navigation'

function Footer() {
  const { t } = useTranslation()

  const currentYear =
    new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  return (
    <footer
      className="
        relative
        border-t
        border-[var(--border-color)]
        bg-[var(--bg-secondary)]
      "
    >
      <div className="page-container">
        {/* MAIN FOOTER */}
        <div
          className="
            grid
            gap-12
            py-14
            md:grid-cols-2
            lg:grid-cols-[1.2fr_0.8fr_0.8fr]
          "
        >
          {/* BRAND */}
          <div>
            <a
              href="#home"
              className="
                inline-flex
                items-center
                gap-3
              "
            >
              <span
                className="
                  flex
                  h-11
                  w-11
                  items-center
                  justify-center
                  rounded-xl
                  bg-[var(--brand-primary)]
                  font-bold
                  text-white
                "
              >
                CZ
              </span>

              <div>
                <p
                  className="
                    text-lg
                    font-bold
                    text-white
                  "
                >
                  Chadrack Zeka
                </p>

                <p
                  className="
                    mt-0.5
                    text-sm
                    text-[var(--text-muted)]
                  "
                >
                  {t('hero.title')}
                </p>
              </div>
            </a>

            <p
              className="
                mt-6
                max-w-md
                text-sm
                leading-7
                text-[var(--text-muted)]
              "
            >
              {t('footer.description')}
            </p>

            {/* SOCIAL LINKS */}
            <div
              className="
                mt-6
                flex
                items-center
                gap-3
              "
            >
              <a
                href={contactInfo.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="
                  flex
                  h-10
                  w-10
                  items-center
                  justify-center
                  rounded-xl
                  border
                  border-[var(--border-color)]
                  bg-white/[0.025]
                  text-[var(--text-muted)]
                  transition
                  duration-300
                  hover:border-blue-400/30
                  hover:bg-blue-500/[0.05]
                  hover:text-white
                "
              >
                <Code2 size={18} />
              </a>

              {contactInfo.linkedin && (
                <a
                  href={contactInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="
                    flex
                    h-10
                    w-10
                    items-center
                    justify-center
                    rounded-xl
                    border
                    border-[var(--border-color)]
                    bg-white/[0.025]
                    text-[var(--text-muted)]
                    transition
                    duration-300
                    hover:border-blue-400/30
                    hover:bg-blue-500/[0.05]
                    hover:text-white
                  "
                >
                  <span className="text-sm font-bold">in</span>
                </a>
              )}

              <a
                href={`mailto:${contactInfo.email}`}
                aria-label="Email"
                className="
                  flex
                  h-10
                  w-10
                  items-center
                  justify-center
                  rounded-xl
                  border
                  border-[var(--border-color)]
                  bg-white/[0.025]
                  text-[var(--text-muted)]
                  transition
                  duration-300
                  hover:border-blue-400/30
                  hover:bg-blue-500/[0.05]
                  hover:text-white
                "
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* NAVIGATION */}
          <div>
            <p
              className="
                text-sm
                font-semibold
                uppercase
                tracking-[0.15em]
                text-white
              "
            >
              {t('footer.navigation')}
            </p>

            <div
              className="
                mt-5
                flex
                flex-col
                gap-3
              "
            >
              {navigationItems.map(
                (item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="
                      w-fit
                      text-sm
                      text-[var(--text-muted)]
                      transition
                      duration-300
                      hover:text-[var(--brand-primary)]
                    "
                  >
                    {t(item.labelKey)}
                  </a>
                ),
              )}
            </div>
          </div>

          {/* CONTACT */}
          <div>
            <p
              className="
                text-sm
                font-semibold
                uppercase
                tracking-[0.15em]
                text-white
              "
            >
              {t('footer.contact')}
            </p>

            <p
              className="
                mt-5
                text-sm
                leading-6
                text-[var(--text-muted)]
              "
            >
              {t('footer.contactText')}
            </p>

            <a
              href={`mailto:${contactInfo.email}`}
              className="
                mt-5
                inline-flex
                items-center
                gap-2
                text-sm
                font-semibold
                text-[var(--brand-primary)]
                transition
                hover:text-blue-300
              "
            >
              <Mail size={16} />

              {contactInfo.email}
            </a>
          </div>
        </div>

        {/* BOTTOM */}
        <div
          className="
            flex
            flex-col
            gap-5
            border-t
            border-[var(--border-color)]
            py-6
            sm:flex-row
            sm:items-center
            sm:justify-between
          "
        >
          <p
            className="
              text-sm
              text-[var(--text-muted)]
            "
          >
            © {currentYear} Chadrack Zeka.{' '}
            {t('footer.rights')}
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="
              inline-flex
              w-fit
              items-center
              gap-2
              rounded-xl
              border
              border-[var(--border-color)]
              bg-white/[0.025]
              px-4
              py-2.5
              text-sm
              font-medium
              text-[var(--text-secondary)]
              transition
              duration-300
              hover:border-blue-400/30
              hover:bg-blue-500/[0.05]
              hover:text-white
            "
          >
            {t('footer.backToTop')}

            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer