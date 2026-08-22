import {
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  Globe2,
} from 'lucide-react'

export interface SkillItem {
  label?: string
  labelKey?: string
}

export interface SkillCategory {
  titleKey: string
  descriptionKey: string
  icon: typeof Code2
  learning?: boolean
  skills: SkillItem[]
}

export const skillCategories: SkillCategory[] = [
  {
    titleKey: 'skills.categories.programming.title',
    descriptionKey: 'skills.categories.programming.description',
    icon: Code2,
    skills: [
      { label: 'C++' },
      { label: 'Python' },
      { label: 'Java' },
      { label: 'JavaScript' },
      { label: 'TypeScript' },
      { label: 'PHP' },
      { label: 'SQL' },
    ],
  },

  {
    titleKey: 'skills.categories.web.title',
    descriptionKey: 'skills.categories.web.description',
    icon: Globe2,
    skills: [
      { label: 'React' },
      { label: 'HTML' },
      { label: 'CSS' },
      { label: 'Tailwind CSS' },
      { label: 'FastAPI' },
      { label: 'Node.js' },
      { label: 'Express' },
      { label: 'REST APIs' },
    ],
  },

  {
    titleKey: 'skills.categories.engineering.title',
    descriptionKey: 'skills.categories.engineering.description',
    icon: Cpu,
    skills: [
      {
        labelKey: 'skills.items.computerNetworks',
      },
      {
        labelKey: 'skills.items.computerArchitecture',
      },
      {
        labelKey: 'skills.items.computerSystems',
      },
      {
        labelKey: 'skills.items.hardwareSoftware',
      },
      {
        label: 'ESP32',
      },
      {
        labelKey: 'skills.items.sensorIntegration',
      },
    ],
  },

  {
    titleKey: 'skills.categories.databases.title',
    descriptionKey: 'skills.categories.databases.description',
    icon: Database,
    skills: [
      { label: 'MySQL' },
      { label: 'MariaDB' },
      { label: 'Git' },
      { label: 'GitHub' },
      { label: 'VS Code' },
      { label: 'Postman' },
    ],
  },

  {
    titleKey: 'skills.categories.ai.title',
    descriptionKey: 'skills.categories.ai.description',
    icon: BrainCircuit,
    learning: true,
    skills: [
      {
        labelKey: 'skills.items.pythonAI',
      },
      {
        labelKey: 'skills.items.aiIntegration',
      },
      {
        labelKey: 'skills.items.dataProcessing',
      },
      {
        labelKey: 'skills.items.speechProcessing',
      },
      {
        labelKey: 'skills.items.machineLearning',
      },
    ],
  },
]