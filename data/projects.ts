import {
  scribeDiagram,
  shipmindDiagram,
  videoDiagram,
  type Diagram,
} from './diagrams'

export type CaseStudyBlock = {
  title: string
  body?: string
  points?: string[]
}

export type Project = {
  number: string
  slug: string
  name: string
  category: string
  description: string
  stack: string[]
  repo: string
  /** Only set when a real deployment exists. */
  liveUrl?: string
  diagram: Diagram
  highlights: string[]
  caseStudy: CaseStudyBlock[]
}

export const projects: Project[] = [
  {
    number: '01',
    slug: 'shipmind-ai',
    name: 'ShipMind-AI',
    category: 'Event-Driven Systems / Distributed Backend Architecture',
    description:
      'An event-driven shipment intelligence platform designed to detect shipment exceptions, coordinate asynchronous processing and support intelligent operational workflows.',
    stack: ['Node.js', 'Kafka', 'KafkaJS', 'Redis', 'Express', 'Docker'],
    repo: 'https://github.com/Adityaghodki/ShipMind-AI',
    diagram: shipmindDiagram,
    highlights: [
      'Dedicated Kafka topics per stage',
      'Dead-letter queue for failed events',
      'Redis caching and deduplication',
      'Configurable retry and cooldown',
    ],
    caseStudy: [
      {
        title: 'Problem',
        body: 'Shipment pipelines produce a continuous stream of status events. Exceptions need to be detected and acted on without coupling detection logic to the application that produces the events, and without one failing event stalling everything behind it.',
      },
      {
        title: 'Why this architecture',
        body: 'Kafka decouples producers from consumers, so exception detection, analysis and operational actions can scale and fail independently. Dedicated topics make each stage’s contract explicit, and a dead-letter topic isolates poison messages instead of blocking the stream.',
      },
      {
        title: 'How it works',
        points: [
          'Kafka-based event-driven architecture with KafkaJS producers and consumers.',
          'Dedicated topics for shipment events, exceptions, AI analysis and operational actions.',
          'Redis-based caching and event deduplication.',
          'Exception detection and processing on consumed events.',
          'Configurable retry and cooldown mechanisms, then a dead-letter queue.',
          'Mock integration with a MERN application.',
          'Health checks and operational metrics.',
        ],
      },
      {
        title: 'Engineering considerations',
        points: [
          'At-least-once delivery means duplicates are expected; deduplication keys keep processing idempotent.',
          'Retries need limits and cooldowns so transient failures recover without amplifying load.',
          'Clear separation between implemented services and external integration points.',
        ],
      },
      {
        title: 'My contribution',
        body: 'Personal project: system design, topic layout, services, Redis integration, retry policy and local Docker infrastructure.',
      },
    ],
  },
  {
    number: '02',
    slug: 'video-streaming-backend',
    name: 'Video Streaming Backend',
    category: 'Backend Engineering / Cloud Infrastructure',
    description:
      'A backend platform for a video-streaming application, built around scalable APIs, caching, cloud-based video storage and asynchronous video processing.',
    stack: [
      'Node.js',
      'Express 5',
      'MongoDB',
      'Mongoose',
      'Redis',
      'Azure Blob Storage',
      'BullMQ',
      'FFmpeg',
      'Docker',
    ],
    repo: 'https://github.com/Adityaghodki/ABackend',
    diagram: videoDiagram,
    highlights: [
      'Direct-to-cloud uploads via SAS URLs',
      'BullMQ + FFmpeg transcoding to HLS',
      'Sliding-window rate limiting in Lua',
      'Redis cache-aside reads',
    ],
    caseStudy: [
      {
        title: 'Problem',
        body: 'Video platforms combine latency-sensitive API traffic with very heavy, long-running media work. Handling both in the same request path makes uploads slow and APIs fragile.',
      },
      {
        title: 'Why this architecture',
        body: 'Uploads go straight to Azure Blob Storage with short-lived SAS URLs, so large files never pass through the API. Transcoding runs in BullMQ workers outside the request cycle, and Redis protects both the database (caching) and the API itself (rate limiting).',
      },
      {
        title: 'How it works',
        points: [
          'RESTful API architecture on Express 5.',
          'JWT authentication and authorization.',
          'MongoDB data modelling with Mongoose.',
          'Redis cache-aside caching.',
          'Sliding-window rate limiting using Redis sorted sets and Lua.',
          'Direct-to-cloud uploads using Azure Blob Storage and SAS URLs.',
          'Asynchronous processing with BullMQ, FFmpeg transcoding, thumbnails and HLS output.',
          'Processing lifecycle tracking and Docker-based local infrastructure.',
        ],
      },
      {
        title: 'Engineering considerations',
        points: [
          'Rate-limit checks must be atomic; a Lua script avoids race conditions between trimming, counting and inserting.',
          'Signed upload URLs should be narrowly scoped and short-lived.',
          'Processing status is persisted so clients can track a video through each lifecycle stage.',
        ],
      },
      {
        title: 'My contribution',
        body: 'Personal project: API design, data modelling, caching and rate limiting, upload flow and the processing pipeline. Not deployed to production; runs locally with Docker.',
      },
    ],
  },
]

export const research = {
  number: '03',
  name: 'SCRIBE / SARDI-LoRA',
  fullTitle:
    'SCRIBE — Step-wise Confidence Retrieval for Iterative, Bidirectional Evidence Diffusion',
  category: 'AI Research / Language Models',
  description:
    'Research into confidence-guided retrieval for diffusion language models, investigating how retrieval can improve evidence incorporation during iterative text generation.',
  stack: [
    'Python',
    'PyTorch',
    'Hugging Face Transformers',
    'FAISS',
    'Sentence Transformers',
    'LoRA',
  ],
  repo: 'https://github.com/ayanfarooque/scribe',
  diagram: scribeDiagram,
  sections: [
    {
      title: 'Research motivation',
      body: 'Diffusion language models refine an entire sequence over many steps instead of generating token by token. That raises a question autoregressive retrieval methods do not answer: when during refinement should external evidence be introduced?',
    },
    {
      title: 'Problem statement',
      body: 'Static retrieval fetches evidence once, up front. The project investigates whether retrieving dynamically, guided by step-wise model confidence, improves how evidence is incorporated during iterative denoising.',
    },
    {
      title: 'Methodology',
      points: [
        'Retrieval-augmented diffusion language modelling.',
        'Step-wise, confidence-based retrieval during iterative denoising.',
        'Semantic retrieval with FAISS over Sentence Transformer embeddings.',
        'LoRA-based model adaptation as an alternative configuration.',
      ],
    },
    {
      title: 'Experimental setup',
      points: [
        'Evaluation on question-answering datasets.',
        'Comparison of static retrieval, dynamic retrieval and LoRA-based approaches.',
      ],
    },
    {
      title: 'Evaluation approach',
      body: 'Configurations are compared under a shared evaluation pipeline, with reproducibility and evaluation-methodology audits to make sure comparisons are fair and repeatable.',
    },
    {
      title: 'Engineering contributions',
      points: [
        'Retrieval pipeline: embedding, indexing and top-k search.',
        'Experiment configuration for static, dynamic and LoRA variants.',
        'Reproducibility and evaluation-methodology audits.',
      ],
    },
  ],
} as const
