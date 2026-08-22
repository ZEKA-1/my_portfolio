import { useState } from 'react'

import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'

import {
  ArrowRight,
  Award,
  ExternalLink,
  GraduationCap,
  ImageIcon,
} from 'lucide-react'

import { certifications } from '../../data/certifications'

import CertificateModal from './CertificateModal'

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

function Certifications() {
  const { t } = useTranslation()

  const [isModalOpen, setIsModalOpen] =
    useState(false)

  const featuredCertifications =
    certifications.slice(0, 3)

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
    <>
      <section
        id="certifications"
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
            -left-40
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
              {t('certifications.eyebrow')}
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
              {t('certifications.title')}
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
              {t('certifications.description')}
            </p>
          </motion.div>

          {/* ONLY 3 CERTIFICATES */}
          <div
            className="
              mt-14
              grid
              gap-6
              md:grid-cols-2
              xl:grid-cols-3
            "
          >
            {featuredCertifications.map(
              (certification, index) => (
                <motion.article
                  key={certification.id}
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
                    duration: 0.55,
                    delay: index * 0.07,
                  }}
                  className="
                    group
                    overflow-hidden
                    rounded-[24px]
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
                            src={certification.image}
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
                          src={certification.image}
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
                          flex-col
                          items-center
                          justify-center
                          gap-3
                        "
                      >
                        <ImageIcon
                          size={28}
                          className="
                            text-[var(--brand-primary)]
                          "
                        />

                        <span
                          className="
                            text-sm
                            text-[var(--text-muted)]
                          "
                        >
                          {t(
                            'certifications.preview',
                          )}
                        </span>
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
                  <div className="p-6">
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
                      <Award size={20} />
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
                        mt-3
                        text-xl
                        font-semibold
                        text-white
                      "
                    >
                      {certification.title}
                    </h3>

                    <div
                      className="
                        mt-4
                        flex
                        items-center
                        gap-2
                        text-sm
                        text-[var(--text-muted)]
                      "
                    >
                      <GraduationCap size={17} />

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

                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </motion.article>
              ),
            )}
          </div>

          {/* VIEW ALL */}
          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.5,
            }}
            className="
              mt-10
              flex
              justify-center
            "
          >
            <button
              type="button"
              onClick={() =>
                setIsModalOpen(true)
              }
              className="
                inline-flex
                items-center
                gap-3
                rounded-xl
                border
                border-[var(--border-color)]
                bg-white/[0.035]
                px-6
                py-3.5
                font-semibold
                text-[var(--text-secondary)]
                transition
                duration-300
                hover:border-blue-400/30
                hover:bg-blue-500/[0.06]
                hover:text-white
              "
            >
              {t('certifications.viewAll')}

              <span
                className="
                  rounded-full
                  bg-blue-500/10
                  px-2
                  py-0.5
                  text-xs
                  text-[var(--brand-primary)]
                "
              >
                {certifications.length}
              </span>

              <ArrowRight size={17} />
            </button>
          </motion.div>
        </div>
      </section>

      <CertificateModal
        isOpen={isModalOpen}
        onClose={() =>
          setIsModalOpen(false)
        }
      />
    </>
  )
}

export default Certifications