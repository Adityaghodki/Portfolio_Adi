export type NodeKind = 'service' | 'store' | 'queue' | 'external' | 'client'

export type DiagramNode = {
  id: string
  label: string
  sub: string
  x: number
  y: number
  kind?: NodeKind
  detail: string
}

export type DiagramEdge = {
  from: string
  to: string
  label?: string
  /** Custom SVG path for edges that must route around other nodes. */
  route?: string
  labelAt?: [number, number]
}

export type DiagramScenario = {
  id: string
  label: string
  description: string
  /** Edge keys in the form `from>to`. */
  edges: string[]
}

export type Diagram = {
  id: string
  title: string
  caption: string
  status: string
  height: number
  nodes: DiagramNode[]
  edges: DiagramEdge[]
  scenarios: DiagramScenario[]
}

export const NODE_W = 150
export const NODE_H = 60
export const DIAGRAM_W = 950

const c = [0, 200, 400, 600, 800] as const

export const shipmindDiagram: Diagram = {
  id: 'shipmind',
  title: 'ShipMind-AI event flow',
  caption:
    'Implemented architecture. Dashed nodes mark integration boundaries rather than self-contained services.',
  status: 'Implemented architecture',
  height: 260,
  nodes: [
    {
      id: 'sim',
      label: 'Shipment Simulator',
      sub: 'Producer · MERN mock',
      x: c[0],
      y: 40,
      kind: 'client',
      detail:
        'Generates shipment lifecycle events. Also stands in for a mock integration with a MERN application that would emit real shipment updates.',
    },
    {
      id: 'evt',
      label: 'Event Service',
      sub: 'Express · KafkaJS',
      x: c[1],
      y: 40,
      detail:
        'Accepts shipment events over HTTP, checks Redis for duplicates and publishes accepted events to the shipment topic. Exposes health checks and operational metrics.',
    },
    {
      id: 'kafka',
      label: 'Kafka',
      sub: 'Dedicated topics',
      x: c[2],
      y: 40,
      kind: 'queue',
      detail:
        'Separate topics for shipment events, detected exceptions, AI analysis requests and operational actions keep each stage’s contract explicit and independently consumable.',
    },
    {
      id: 'cons',
      label: 'Event Consumers',
      sub: 'Consumer groups',
      x: c[3],
      y: 40,
      detail:
        'Consume shipment events and hand them to exception detection. Failed processing is retried with a configurable retry count and cooldown before being dead-lettered.',
    },
    {
      id: 'exc',
      label: 'Exception Detection',
      sub: 'Rule evaluation',
      x: c[4],
      y: 40,
      detail:
        'Evaluates each event for shipment exceptions and publishes detected exceptions for analysis and follow-up actions.',
    },
    {
      id: 'redis',
      label: 'Redis',
      sub: 'Cache · dedup keys',
      x: c[1],
      y: 180,
      kind: 'store',
      detail:
        'Caches shipment state and stores deduplication keys so that an event delivered more than once is only processed once.',
    },
    {
      id: 'dlq',
      label: 'Dead-letter Topic',
      sub: 'Failed events',
      x: c[2],
      y: 180,
      kind: 'queue',
      detail:
        'Events that still fail after the configured retries are routed here, isolating them for inspection instead of blocking the main stream.',
    },
    {
      id: 'actions',
      label: 'Operational Actions',
      sub: 'Actions topic',
      x: c[3],
      y: 180,
      detail:
        'Operational follow-ups derived from detected exceptions are published to a dedicated actions topic for downstream handling.',
    },
    {
      id: 'ai',
      label: 'AI Analysis',
      sub: 'Integration point',
      x: c[4],
      y: 180,
      kind: 'external',
      detail:
        'A dedicated Kafka topic carries exceptions to an AI analysis stage. The analysis model is treated as an external integration boundary.',
    },
  ],
  edges: [
    { from: 'sim', to: 'evt' },
    { from: 'evt', to: 'kafka' },
    { from: 'kafka', to: 'cons' },
    { from: 'cons', to: 'exc' },
    { from: 'evt', to: 'redis', label: 'dedup' },
    { from: 'cons', to: 'dlq', label: 'after retries' },
    { from: 'exc', to: 'ai', label: 'exception' },
    { from: 'ai', to: 'actions' },
  ],
  scenarios: [
    {
      id: 'normal',
      label: 'Normal event',
      description:
        'The event is checked against Redis, published to Kafka, consumed and evaluated. No exception is raised.',
      edges: ['sim>evt', 'evt>redis', 'evt>kafka', 'kafka>cons', 'cons>exc'],
    },
    {
      id: 'exception',
      label: 'Exception raised',
      description:
        'A detected exception is published for AI analysis, which produces an operational action.',
      edges: [
        'sim>evt',
        'evt>kafka',
        'kafka>cons',
        'cons>exc',
        'exc>ai',
        'ai>actions',
      ],
    },
    {
      id: 'failure',
      label: 'Processing failure',
      description:
        'Processing fails repeatedly. After the configured retries and cooldown, the event is routed to the dead-letter topic.',
      edges: ['sim>evt', 'evt>kafka', 'kafka>cons', 'cons>dlq'],
    },
  ],
}

export const videoDiagram: Diagram = {
  id: 'video',
  title: 'Video streaming backend',
  caption:
    'Implemented architecture for local development with Docker. Request path above, upload and processing path below.',
  status: 'Implemented architecture',
  height: 460,
  nodes: [
    {
      id: 'client',
      label: 'Client',
      sub: 'Web / mobile app',
      x: c[0],
      y: 20,
      kind: 'client',
      detail:
        'Calls the REST API for metadata and authenticated actions, and uploads video files directly to cloud storage using a signed URL.',
    },
    {
      id: 'api',
      label: 'Express API',
      sub: 'REST · Express 5',
      x: c[1],
      y: 20,
      detail:
        'RESTful API layer. Applies Redis-backed rate limiting, serves cached reads and issues SAS URLs for uploads.',
    },
    {
      id: 'auth',
      label: 'Auth Middleware',
      sub: 'JWT',
      x: c[2],
      y: 20,
      detail:
        'Verifies JWTs and enforces authorization rules before requests reach protected resources.',
    },
    {
      id: 'mongo',
      label: 'MongoDB',
      sub: 'Mongoose models',
      x: c[3],
      y: 20,
      kind: 'store',
      detail:
        'Stores users, video metadata and processing lifecycle state, modelled with Mongoose.',
    },
    {
      id: 'redis',
      label: 'Redis',
      sub: 'Cache · rate limit',
      x: c[2],
      y: 140,
      kind: 'store',
      detail:
        'Cache-aside caching for read-heavy endpoints, and sliding-window rate limiting implemented with sorted sets and a Lua script for atomicity.',
    },
    {
      id: 'sas',
      label: 'SAS URL',
      sub: 'Signed, short-lived',
      x: c[1],
      y: 260,
      detail:
        'The API issues a scoped, short-lived Shared Access Signature. The client uploads directly to Blob Storage, so large files never stream through the API server.',
    },
    {
      id: 'blob',
      label: 'Azure Blob',
      sub: 'Raw uploads',
      x: c[2],
      y: 260,
      kind: 'store',
      detail: 'Receives the original upload directly from the client.',
    },
    {
      id: 'queue',
      label: 'BullMQ Queue',
      sub: 'Redis-backed jobs',
      x: c[3],
      y: 260,
      kind: 'queue',
      detail:
        'A processing job is enqueued for the uploaded video so that transcoding happens asynchronously, outside the request cycle.',
    },
    {
      id: 'worker',
      label: 'BullMQ Worker',
      sub: 'Async processing',
      x: c[4],
      y: 260,
      detail:
        'Pulls jobs from the queue, runs FFmpeg and updates the processing lifecycle status in MongoDB.',
    },
    {
      id: 'ffmpeg',
      label: 'FFmpeg',
      sub: 'Transcode · thumbs',
      x: c[4],
      y: 380,
      detail:
        'Transcodes the source video into HLS renditions and generates thumbnails.',
    },
    {
      id: 'hls',
      label: 'HLS + Thumbnails',
      sub: 'Azure Blob',
      x: c[3],
      y: 380,
      kind: 'store',
      detail:
        'HLS segments, playlists and thumbnails are written back to Blob Storage for playback.',
    },
  ],
  edges: [
    { from: 'client', to: 'api' },
    { from: 'api', to: 'auth' },
    { from: 'auth', to: 'mongo' },
    { from: 'api', to: 'redis', label: 'cache · limit' },
    { from: 'api', to: 'sas', label: 'issue SAS' },
    { from: 'sas', to: 'blob', label: 'PUT' },
    { from: 'blob', to: 'queue', label: 'job' },
    { from: 'queue', to: 'worker' },
    { from: 'worker', to: 'ffmpeg' },
    { from: 'ffmpeg', to: 'hls' },
    { from: 'worker', to: 'mongo', label: 'status' },
  ],
  scenarios: [
    {
      id: 'request',
      label: 'API request',
      description:
        'Rate limit and cache are checked in Redis, the JWT is verified and data is read from MongoDB on a cache miss.',
      edges: ['client>api', 'api>redis', 'api>auth', 'auth>mongo'],
    },
    {
      id: 'upload',
      label: 'Video upload',
      description:
        'The client uploads directly with a SAS URL. A queued job transcodes the video to HLS and records progress.',
      edges: [
        'client>api',
        'api>sas',
        'sas>blob',
        'blob>queue',
        'queue>worker',
        'worker>ffmpeg',
        'ffmpeg>hls',
        'worker>mongo',
      ],
    },
  ],
}

export const scribeDiagram: Diagram = {
  id: 'scribe',
  title: 'SCRIBE methodology',
  caption:
    'Conceptual methodology diagram. It describes the approach under study and does not represent measured results.',
  status: 'Research methodology',
  height: 270,
  nodes: [
    {
      id: 'query',
      label: 'Question',
      sub: 'QA prompt',
      x: c[0],
      y: 60,
      kind: 'client',
      detail: 'A question from a question-answering dataset starts generation.',
    },
    {
      id: 'denoise',
      label: 'Denoising Step t',
      sub: 'Diffusion LM',
      x: c[1],
      y: 60,
      detail:
        'The diffusion language model iteratively refines the full sequence over a series of denoising steps rather than generating left to right.',
    },
    {
      id: 'conf',
      label: 'Confidence Check',
      sub: 'Per-step signal',
      x: c[2],
      y: 60,
      detail:
        'At each step, model confidence decides whether additional evidence should be retrieved before the next refinement.',
    },
    {
      id: 'retrieve',
      label: 'FAISS Retrieval',
      sub: 'Top-k passages',
      x: c[3],
      y: 60,
      kind: 'store',
      detail:
        'Semantic search over an indexed corpus returns candidate evidence passages.',
    },
    {
      id: 'evidence',
      label: 'Evidence Conditioning',
      sub: 'Inject context',
      x: c[4],
      y: 60,
      detail:
        'Retrieved passages are incorporated into the conditioning context for the following denoising step.',
    },
    {
      id: 'lora',
      label: 'LoRA Adapter',
      sub: 'Low-rank adaptation',
      x: c[1],
      y: 190,
      kind: 'external',
      detail:
        'An alternative configuration that adapts the model with LoRA, compared against retrieval-based approaches.',
    },
    {
      id: 'output',
      label: 'Final Answer',
      sub: 'After final step',
      x: c[2],
      y: 190,
      kind: 'client',
      detail: 'The refined sequence after the last denoising step.',
    },
    {
      id: 'embed',
      label: 'Sentence Transformers',
      sub: 'Embeddings',
      x: c[3],
      y: 190,
      kind: 'store',
      detail:
        'Encode queries and corpus passages into dense vectors used by the FAISS index.',
    },
  ],
  edges: [
    { from: 'query', to: 'denoise' },
    { from: 'denoise', to: 'conf' },
    { from: 'conf', to: 'retrieve', label: 'low' },
    { from: 'retrieve', to: 'evidence' },
    {
      from: 'evidence',
      to: 'denoise',
      route: 'M875 60 V18 H275 V60',
      labelAt: [575, 12],
      label: 'next step',
    },
    { from: 'lora', to: 'denoise', label: 'adapts' },
    { from: 'embed', to: 'retrieve' },
    { from: 'conf', to: 'output', label: 'final' },
  ],
  scenarios: [
    {
      id: 'dynamic',
      label: 'Dynamic retrieval',
      description:
        'A low-confidence step triggers retrieval, and the evidence conditions the next denoising step.',
      edges: [
        'query>denoise',
        'denoise>conf',
        'conf>retrieve',
        'embed>retrieve',
        'retrieve>evidence',
        'evidence>denoise',
      ],
    },
    {
      id: 'lora',
      label: 'LoRA variant',
      description:
        'The adapted model generates without step-wise retrieval, used as a point of comparison.',
      edges: ['query>denoise', 'lora>denoise', 'denoise>conf', 'conf>output'],
    },
  ],
}

export const eventDrivenDiagram: Diagram = {
  id: 'event-driven',
  title: 'Event-driven architecture',
  caption:
    'Producers publish without knowing who consumes. Consumers scale and fail independently.',
  status: 'Pattern',
  height: 230,
  nodes: [
    {
      id: 'pa',
      label: 'Producer A',
      sub: 'Service',
      x: c[0],
      y: 40,
      kind: 'client',
      detail: 'Publishes domain events and moves on; no direct calls to consumers.',
    },
    {
      id: 'pb',
      label: 'Producer B',
      sub: 'Service',
      x: c[0],
      y: 150,
      kind: 'client',
      detail: 'Multiple producers can write to the same topic independently.',
    },
    {
      id: 'kafka',
      label: 'Kafka',
      sub: 'Partitioned log',
      x: c[1],
      y: 40,
      kind: 'queue',
      detail:
        'Durable, ordered per partition and replayable. Consumers track their own offsets.',
    },
    {
      id: 'cons',
      label: 'Consumers',
      sub: 'Consumer group',
      x: c[2],
      y: 40,
      detail:
        'Partitions are distributed across group members, so throughput scales horizontally.',
    },
    {
      id: 'proc',
      label: 'Processing',
      sub: 'Idempotent handlers',
      x: c[3],
      y: 40,
      detail:
        'Delivery is at-least-once, so handlers must tolerate duplicates.',
    },
    {
      id: 'db',
      label: 'Database',
      sub: 'State',
      x: c[4],
      y: 40,
      kind: 'store',
      detail: 'Processed results are persisted.',
    },
    {
      id: 'act',
      label: 'Actions',
      sub: 'Side effects',
      x: c[4],
      y: 150,
      detail: 'Notifications or downstream events triggered by processing.',
    },
  ],
  edges: [
    { from: 'pa', to: 'kafka', label: 'publish' },
    { from: 'pb', to: 'kafka' },
    { from: 'kafka', to: 'cons', label: 'poll' },
    { from: 'cons', to: 'proc' },
    { from: 'proc', to: 'db' },
    { from: 'proc', to: 'act' },
  ],
  scenarios: [
    {
      id: 'persist',
      label: 'Persist state',
      description: 'An event flows through the log and its result is stored.',
      edges: ['pa>kafka', 'kafka>cons', 'cons>proc', 'proc>db'],
    },
    {
      id: 'act',
      label: 'Trigger action',
      description: 'The same pipeline can fan out to side effects.',
      edges: ['pb>kafka', 'kafka>cons', 'cons>proc', 'proc>act'],
    },
  ],
}

export const pipelineDiagram: Diagram = {
  id: 'pipeline',
  title: 'Video processing pipeline',
  caption:
    'Heavy work moves out of the request cycle. The API only signs uploads and enqueues work.',
  status: 'Pattern',
  height: 220,
  nodes: [
    {
      id: 'client',
      label: 'Client',
      sub: 'Uploader',
      x: c[0],
      y: 30,
      kind: 'client',
      detail: 'Requests an upload URL, then uploads directly to storage.',
    },
    {
      id: 'api',
      label: 'API',
      sub: 'Signs uploads',
      x: c[1],
      y: 30,
      detail: 'Never streams the file itself; it issues a scoped upload credential.',
    },
    {
      id: 'storage',
      label: 'Cloud Storage',
      sub: 'Object store',
      x: c[2],
      y: 30,
      kind: 'store',
      detail: 'Holds the raw upload.',
    },
    {
      id: 'queue',
      label: 'Queue',
      sub: 'Job backlog',
      x: c[3],
      y: 30,
      kind: 'queue',
      detail: 'Absorbs bursts. Jobs can be retried without re-uploading.',
    },
    {
      id: 'worker',
      label: 'Worker',
      sub: 'Scales separately',
      x: c[4],
      y: 30,
      detail: 'CPU-bound work runs on its own process pool.',
    },
    {
      id: 'ffmpeg',
      label: 'FFmpeg',
      sub: 'Transcode',
      x: c[4],
      y: 150,
      detail: 'Produces renditions and thumbnails.',
    },
    {
      id: 'hls',
      label: 'HLS Output',
      sub: 'Segments · playlist',
      x: c[3],
      y: 150,
      kind: 'store',
      detail: 'Adaptive streaming output, served from storage.',
    },
  ],
  edges: [
    { from: 'client', to: 'api' },
    { from: 'api', to: 'storage', label: 'SAS' },
    { from: 'storage', to: 'queue', label: 'job' },
    { from: 'queue', to: 'worker' },
    { from: 'worker', to: 'ffmpeg' },
    { from: 'ffmpeg', to: 'hls' },
  ],
  scenarios: [
    {
      id: 'all',
      label: 'Full pipeline',
      description: 'From upload request to streamable output.',
      edges: [
        'client>api',
        'api>storage',
        'storage>queue',
        'queue>worker',
        'worker>ffmpeg',
        'ffmpeg>hls',
      ],
    },
  ],
}

export const cachingDiagram: Diagram = {
  id: 'caching',
  title: 'Caching and rate limiting',
  caption:
    'Rate limiting runs first so rejected traffic never reaches the cache or the database.',
  status: 'Pattern',
  height: 320,
  nodes: [
    {
      id: 'client',
      label: 'Client',
      sub: 'Request',
      x: c[0],
      y: 130,
      kind: 'client',
      detail: 'Sends a read request.',
    },
    {
      id: 'api',
      label: 'API',
      sub: 'Route handler',
      x: c[1],
      y: 130,
      detail: 'Applies the limiter, then attempts a cache read.',
    },
    {
      id: 'limit',
      label: 'Rate Limiter',
      sub: 'Redis ZSET + Lua',
      x: c[2],
      y: 130,
      kind: 'store',
      detail:
        'Sliding window: trim old timestamps, count, and add the current one in a single atomic Lua script.',
    },
    {
      id: 'reject',
      label: '429 Too Many',
      sub: 'Retry-After',
      x: c[2],
      y: 20,
      kind: 'external',
      detail: 'Requests over the window limit are rejected early and cheaply.',
    },
    {
      id: 'cache',
      label: 'Cache Lookup',
      sub: 'Redis GET',
      x: c[3],
      y: 130,
      kind: 'store',
      detail: 'Cache-aside: the application checks the cache before the database.',
    },
    {
      id: 'resp',
      label: 'Response',
      sub: '200 OK',
      x: c[4],
      y: 20,
      kind: 'client',
      detail: 'Served from cache on a hit, or from the database on a miss.',
    },
    {
      id: 'db',
      label: 'Database',
      sub: 'Source of truth',
      x: c[4],
      y: 240,
      kind: 'store',
      detail:
        'Read on a miss; the result is written to Redis with a TTL before responding.',
    },
  ],
  edges: [
    { from: 'client', to: 'api' },
    { from: 'api', to: 'limit' },
    { from: 'limit', to: 'reject', label: 'over limit' },
    { from: 'limit', to: 'cache', label: 'ok' },
    { from: 'cache', to: 'resp', label: 'hit' },
    { from: 'cache', to: 'db', label: 'miss' },
    { from: 'db', to: 'resp', label: 'SET + return' },
  ],
  scenarios: [
    {
      id: 'hit',
      label: 'Cache hit',
      description: 'Allowed by the limiter and served directly from Redis.',
      edges: ['client>api', 'api>limit', 'limit>cache', 'cache>resp'],
    },
    {
      id: 'miss',
      label: 'Cache miss',
      description: 'Read from the database, written to Redis, then returned.',
      edges: ['client>api', 'api>limit', 'limit>cache', 'cache>db', 'db>resp'],
    },
    {
      id: 'limited',
      label: 'Rate limited',
      description: 'Rejected before touching the cache or database.',
      edges: ['client>api', 'api>limit', 'limit>reject'],
    },
  ],
}
