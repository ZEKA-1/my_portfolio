import {
  Code2,
  Cpu,
  Network,
  SquareTerminal,
} from 'lucide-react'

export const profile = {
  name: 'Chadrack Zeka',

  title: 'Computer Engineer',

  photo: '/images/profile/chadrack-zeka.jpeg',

  introduction:
    'I design and build modern digital solutions across software development, computer systems, networking, and computer architecture.',

  description:
    'Passionate about technology and problem solving, I combine programming, web development, backend systems, computer networks, and hardware-oriented knowledge to turn ideas into practical solutions.',

  cvPath: '/cv/Chadrack-Zeka-CV.pdf',

  specialties: [
      {
        translationKey: 'hero.programming',
        icon: Code2,
      },
      {
        translationKey: 'hero.networks',
        icon: Network,
      },
      {
        translationKey: 'hero.architecture',
        icon: Cpu,
      },
      {
        translationKey: 'hero.webBackend',
        icon: SquareTerminal,
      },
    ],
}