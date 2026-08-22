export interface Experience {
  id: number
  role: string
  organization?: string
  type: string
  period?: string
  description: string
  responsibilities: string[]
  technologies: string[]
}

export const experiences: Experience[] = [
  {
    id: 1,

    role: 'AI & Backend Development — CleanCaption',

    type: 'Internship Project',

    description:
      'Worked on the development of an intelligent video processing application designed to generate subtitles automatically and censor inappropriate language in uploaded videos.',

    responsibilities: [
      'Integrated speech transcription into the video processing workflow.',
      'Implemented offensive-word detection and subtitle censorship.',
      'Worked with FFmpeg to process video and audio output.',
      'Developed and integrated backend functionality using FastAPI and Python.',
      'Connected frontend video-processing flows with backend API endpoints.',
      'Tested and improved the processing workflow from video upload to final downloadable output.',
    ],

    technologies: [
      'Python',
      'FastAPI',
      'FFmpeg',
      'Speech Processing',
      'REST API',
      'React',
    ],
  },

  {
    id: 2,

    role: 'Smart Glove Sign Language Translator',

    organization: 'Cyprus International University',

    type: 'Computer Engineering Capstone Project',

    description:
      'Contributed to the development of a smart glove system designed to recognize and translate sign language gestures using sensor data, embedded hardware, real-time communication, and AI-based processing.',

    responsibilities: [
      'Worked with the ESP32-S3 microcontroller for real-time sensor data acquisition.',
      'Integrated five flex sensors and an MPU6050 motion sensor for hand and gesture measurements.',
      'Handled sensor data filtering, normalization, and preparation for processing.',
      'Prepared structured and labeled sensor data for model training and evaluation.',
      'Implemented WebSocket communication between the ESP32-S3 and the Python backend.',
      'Contributed to the integration between embedded hardware, backend processing, and the web application.',
      'Collaborated with a multidisciplinary team across hardware, AI, backend, and frontend development.',
    ],

    technologies: [
      'ESP32-S3',
      'C++',
      'Flex Sensors',
      'MPU6050',
      'WebSocket',
      'Python',
      'FastAPI',
      'IoT',
      'Sensor Processing',
    ],
  },
]