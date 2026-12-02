export type SkillGroup = {
  title: string
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Backend Development',
    items: [
      'JavaScript',
      'Node.js',
      'Express.js',
      'REST APIs',
      'JWT Authentication',
      'MongoDB',
      'Mongoose',
    ],
  },
  {
    title: 'Distributed Systems & Infrastructure',
    items: [
      'Apache Kafka',
      'Redis',
      'BullMQ',
      'Docker',
      'Azure',
      'Event-driven architecture',
      'Asynchronous processing',
    ],
  },
  {
    title: 'Programming & Fundamentals',
    items: [
      'Java',
      'Data Structures and Algorithms',
      'Object-Oriented Programming',
      'SQL',
    ],
  },
  {
    title: 'AI / Research',
    items: [
      'Python',
      'PyTorch',
      'Hugging Face',
      'FAISS',
      'Sentence Transformers',
      'LoRA',
      'Retrieval-Augmented Generation',
    ],
  },
  {
    title: 'Tools',
    items: ['Git', 'GitHub', 'VS Code', 'Postman'],
  },
]
