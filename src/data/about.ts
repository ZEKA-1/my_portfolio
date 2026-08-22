import {
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  Layers3,
  Network,
  TrendingUp,
} from 'lucide-react'

export const aboutAreas = [
  {
    titleKey: 'about.areas.programming.title',
    descriptionKey: 'about.areas.programming.description',
    icon: Code2,
  },
  {
    titleKey: 'about.areas.networks.title',
    descriptionKey: 'about.areas.networks.description',
    icon: Network,
  },
  {
    titleKey: 'about.areas.architecture.title',
    descriptionKey: 'about.areas.architecture.description',
    icon: Cpu,
  },
  {
    titleKey: 'about.areas.backend.title',
    descriptionKey: 'about.areas.backend.description',
    icon: Database,
  },
  {
    titleKey: 'about.areas.ai.title',
    descriptionKey: 'about.areas.ai.description',
    icon: BrainCircuit,
    learning: true,
  },
]

export const aboutHighlights = [
  {
    titleKey: 'about.highlights.engineering.title',
    descriptionKey: 'about.highlights.engineering.description',
    icon: BrainCircuit,
  },
  {
    titleKey: 'about.highlights.systems.title',
    descriptionKey: 'about.highlights.systems.description',
    icon: Layers3,
  },
  {
    titleKey: 'about.highlights.growth.title',
    descriptionKey: 'about.highlights.growth.description',
    icon: TrendingUp,
  },
]