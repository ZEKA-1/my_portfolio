export type CertificationStatus =
  | 'Completed'
  | 'In Progress'

export interface Certification {
  id: number
  title: string
  provider: string
  category: string
  status: CertificationStatus

  image?: string
  certificateUrl?: string
}

export const certifications: Certification[] = [
  {
    id: 1,
    title: 'Computer Engineering',
    provider: 'Udemy',
    category: 'Computer Engineering',
    status: 'In Progress',

    // image: '/images/certificates/computer-engineering.jpg',
    // certificateUrl: 'https://www.udemy.com/certificate/...',
  },

  {
    id: 2,
    title: 'Python Programming',
    provider: 'Udemy',
    category: 'Programming',
    status: 'In Progress',

    // image: '/images/certificates/python.jpg',
    // certificateUrl: 'https://www.udemy.com/certificate/...',
  },

  {
    id: 3,
    title: 'C++ Programming',
    provider: 'Udemy',
    category: 'Programming',
    status: 'In Progress',

    // image: '/images/certificates/cpp.jpg',
    // certificateUrl: 'https://www.udemy.com/certificate/...',
  },

  {
    id: 4,
    title: 'Java Programming',
    provider: 'Sololearn',
    category: 'Programming',
    status: 'Completed',

    image: '/images/certificates/c-java.png',
    certificateUrl: 'https://www.sololearn.com/certificates/CC-QOCCKZKG',
  },

  {
    id: 5,
    title: 'Full-Stack Web Development',
    provider: 'Udemy',
    category: 'Web Development',
    status: 'In Progress',

    // image: '/images/certificates/full-stack.jpg',
    // certificateUrl: 'https://www.udemy.com/certificate/...',
  },

  {
    id: 6,
    title: 'Artificial Intelligence',
    provider: 'Udemy',
    category: 'Artificial Intelligence',
    status: 'In Progress',

    // image: '/images/certificates/artificial-intelligence.jpg',
    // certificateUrl: 'https://www.udemy.com/certificate/...',
  }
]