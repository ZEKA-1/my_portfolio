import {
  AnimatePresence,
  motion,
} from 'motion/react'

import { useTranslation } from 'react-i18next'

import {
  Award,
  ExternalLink,
  GraduationCap,
  ImageIcon,
  X,
} from 'lucide-react'

import { certifications } from '../../data/certifications'

interface CertificateModalProps {
  isOpen: boolean
  onClose: () => void
}

const categoryTranslationKeys: Record<
  string,
  string
> = {
  'Computer Engineering':
    'certifications.categories.computerEngineering',

  Programming:
    'certifications.categories.programming',

  'Web Development':
    'certifications.categories.webDevelopment',

  'Artificial Intelligence':
    'certifications.categories.ai',

  Cybersecurity:
    'certifications.categories.cybersecurity',
}

function CertificateModal({
  isOpen,
  onClose,
}: CertificateModalProps) {
  const { t } = useTranslation()

  const getCategoryLabel = (
    category: string,
  ) => {
    const translationKey =
      categoryTranslationKeys[category]

    return translationKey
      ? t(translationKey)
      : category
  }

  const getStatusLabel = (
    status: string,
  ) => {
    return status === 'Completed'
      ? t('certifications.completed')
      : t('certifications.inProgress')
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          exit={{
            opacity: 0,
          }}
          className="
            fixed
            inset-0
            z-[100]
            flex
            items-center
            justify-center
            bg-black/70
            p-4
            backdrop-blur-md
          "
          onClick={onClose}
        >
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.95,
              y: 30,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: 0.95,
              y: 30,
            }}
            transition={{
              duration: 0.25,
            }}
            onClick={(event) =>
              event.stopPropagation()
            }
            className="
              relative
              max-h-[90vh]
              w-full
              max-w-6xl
              overflow-y-auto
              rounded-[28px]
              border
              border-[var(--border-color)]
              bg-[var(--bg-primary)]
              p-6
              shadow-2xl
              sm:p-8
            "
          >
            {/* STICKY X BUTTON */}
            <div
              className="
                sticky
                top-4
                z-50
                flex
                justify-end
                pointer-events-none
              "
            >
              <button
                type="button"
                onClick={onClose}
                aria-label={t(
                  'certifications.close',
                )}
                className="
                  pointer-events-auto
                  flex
                  h-11
                  w-11
                  items-center
                  justify-center
                  rounded-xl
                  border
                  border-[var(--border-color)]
                  bg-[rgba(13,17,28,0.92)]
                  text-[var(--text-secondary)]
                  shadow-xl
                  backdrop-blur-xl
                  transition
                  duration-300
                  hover:border-blue-400/30
                  hover:bg-white/10
                  hover:text-white
                "
              >
                <X size={20} />
              </button>
            </div>

            {/* HEADER — SCROLLS NORMALLY */}
            <div
              className="
                border-b
                border-[var(--border-color)]
                pb-6
                pr-16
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
                {t(
                  'certifications.eyebrow',
                )}
              </p>

              <h2
                className="
                  mt-2
                  text-2xl
                  font-bold
                  text-white
                  sm:text-3xl
                "
              >
                {t('certifications.all')}
              </h2>

              <p
                className="
                  mt-2
                  text-sm
                  text-[var(--text-muted)]
                "
              >
                {t('certifications.count', {
                  count:
                    certifications.length,
                })}
              </p>
            </div>

            {/* CERTIFICATES */}
            <div
              className="
                mt-8
                grid
                gap-6
                md:grid-cols-2
                xl:grid-cols-3
              "
            >
              {certifications.map(
                (certification) => (
                  <article
                    key={certification.id}
                    className="
                      group
                      overflow-hidden
                      rounded-[22px]
                      border
                      border-[var(--border-color)]
                      bg-[var(--bg-secondary)]
                      transition
                      duration-300
                      hover:-translate-y-1
                      hover:border-blue-400/25
                    "
                  >
                    {/* IMAGE */}
                    <div
                      className="
                        relative
                        aspect-[16/10]
                        overflow-hidden
                        border-b
                        border-[var(--border-color)]
                        bg-gradient-to-br
                        from-blue-500/[0.08]
                        via-[var(--bg-secondary)]
                        to-violet-500/[0.06]
                      "
                    >
                      {certification.image ? (
                        certification.certificateUrl ? (
                          <a
                            href={
                              certification.certificateUrl
                            }
                            target="_blank"
                            rel="noreferrer"
                          >
                            <img
                              src={
                                certification.image
                              }
                              alt={`${certification.title} certificate`}
                              className="
                                h-full
                                w-full
                                object-cover
                                transition
                                duration-500
                                group-hover:scale-[1.03]
                              "
                            />
                          </a>
                        ) : (
                          <img
                            src={
                              certification.image
                            }
                            alt={`${certification.title} certificate`}
                            className="
                              h-full
                              w-full
                              object-cover
                              transition
                              duration-500
                              group-hover:scale-[1.03]
                            "
                          />
                        )
                      ) : (
                        <div
                          className="
                            flex
                            h-full
                            w-full
                            flex-col
                            items-center
                            justify-center
                            gap-3
                          "
                        >
                          <div
                            className="
                              flex
                              h-16
                              w-16
                              items-center
                              justify-center
                              rounded-2xl
                              border
                              border-blue-400/10
                              bg-blue-500/10
                              text-[var(--brand-primary)]
                            "
                          >
                            <ImageIcon
                              size={28}
                            />
                          </div>

                          <p
                            className="
                              text-sm
                              text-[var(--text-muted)]
                            "
                          >
                            {t(
                              'certifications.preview',
                            )}
                          </p>
                        </div>
                      )}

                      {/* STATUS */}
                      <span
                        className={`
                          absolute
                          right-4
                          top-4
                          rounded-full
                          border
                          px-3
                          py-1.5
                          text-[10px]
                          font-semibold
                          uppercase
                          tracking-[0.12em]
                          backdrop-blur-md

                          ${
                            certification.status ===
                            'Completed'
                              ? `
                                border-green-400/20
                                bg-green-500/15
                                text-green-400
                              `
                              : `
                                border-blue-400/20
                                bg-blue-500/15
                                text-blue-400
                              `
                          }
                        `}
                      >
                        {getStatusLabel(
                          certification.status,
                        )}
                      </span>
                    </div>

                    {/* CONTENT */}
                    <div className="p-5">
                      <div
                        className="
                          flex
                          h-10
                          w-10
                          items-center
                          justify-center
                          rounded-xl
                          bg-blue-500/10
                          text-[var(--brand-primary)]
                        "
                      >
                        <Award size={19} />
                      </div>

                      <p
                        className="
                          mt-5
                          text-xs
                          font-semibold
                          uppercase
                          tracking-[0.15em]
                          text-[var(--brand-primary)]
                        "
                      >
                        {getCategoryLabel(
                          certification.category,
                        )}
                      </p>

                      <h3
                        className="
                          mt-2
                          text-lg
                          font-semibold
                          text-white
                        "
                      >
                        {certification.title}
                      </h3>

                      <div
                        className="
                          mt-3
                          flex
                          items-center
                          gap-2
                          text-sm
                          text-[var(--text-muted)]
                        "
                      >
                        <GraduationCap
                          size={16}
                        />

                        {certification.provider}
                      </div>

                      {certification.certificateUrl && (
                        <a
                          href={
                            certification.certificateUrl
                          }
                          target="_blank"
                          rel="noreferrer"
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
                          {t(
                            'certifications.viewCertificate',
                          )}

                          <ExternalLink
                            size={14}
                          />
                        </a>
                      )}
                    </div>
                  </article>
                ),
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default CertificateModal