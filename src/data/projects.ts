export interface Project {
  id: number
  title: string
  shortTitle: string
  category: string
  description: string
  technologies: string[]
  image?: string
  github?: string
  demo?: string
  featured?: boolean
}

export const projects: Project[] = [
  {
    id: 1,

    title: 'CleanCaption',

    shortTitle: 'CC',

    category: 'AI & Video Processing',

    description:
      'A video moderation application that automatically processes uploaded videos, transcribes speech, detects offensive language, censors inappropriate audio with a beep, and generates a cleaned video ready for download.',

    technologies: [
      'React',
      'Python',
      'FastAPI',
      'FFmpeg',
      'Faster Whisper',
      'MediaPipe',
    ],

    github: 'https://github.com/ZEKA-1/clean_caption',

    featured: true,

    image: '/images/projects/cleanCapt_1.png',

    // Second screenshot available:
    // '/images/projects/cleanCapt_2.png'

    // demo: 'https://your-cleancaption-demo.com',
  },

  {
    id: 2,

    title: 'Smart Glove Sign Language Translator',

    shortTitle: 'SG',

    category: 'Computer Engineering, IoT & AI',

    description:
      'A real-time sign language recognition system that combines a smart glove equipped with flex sensors and an MPU6050 motion sensor, an ESP32-S3 microcontroller, WebSocket communication, a Python backend, and AI-based gesture recognition to translate hand movements into text and speech.',

    technologies: [
      'ESP32-S3',
      'C++',
      'Flex Sensors',
      'MPU6050',
      'WebSocket',
      'Python',
      'FastAPI',
      'TensorFlow',
    ],

    github:
      'https://github.com/FerdawsAnzer/Smart-Glove-Sign-Translator',

    featured: true,

    image: '/images/projects/smart_g_1.jpeg',

    // demo: 'https://your-smart-glove-demo.com',
  },

  {
    id: 3,

    title: 'Workopia',

    shortTitle: 'WP',

    category: 'PHP Full-Stack Web Application',

    description:
      'A database-driven job listing application developed with PHP using a custom application structure. It includes user authentication, sessions, routing, form validation, job listing management, PDO database operations, and complete CRUD functionality.',

    technologies: [
      'PHP',
      'MySQL',
      'MariaDB',
      'PDO',
      'Composer',
      'HTML',
      'CSS',
    ],

    github: 'https://github.com/ZEKA-1/workopia-php',

    featured: true,

    image: '/images/projects/workopia_1.png',

    // demo: 'https://your-workopia-demo.com',
  },

  {
    id: 4,

    title: 'CIU Computer Engineering — CPU Scheduler Simulation',

    shortTitle: 'CPU',

    category: 'C++ & Operating Systems',

    description:
      'A C++ computer engineering project focused on simulating CPU scheduling concepts and process execution. The project applies algorithmic thinking and operating system principles to demonstrate how CPU scheduling decisions affect process management.',

    technologies: [
      'C++',
      'CPU Scheduling',
      'Algorithms',
      'Operating Systems',
      'Simulation',
    ],

    github:
      'https://github.com/CIU-Computer-Engineering/2025-2026-cmpe351-project-ZEKA-1',

    featured: true,

    // Add the real image when available:
    // image: '/images/projects/your-real-cpu-image.png',

    // demo: 'https://your-cpu-scheduler-demo.com',
  },
]