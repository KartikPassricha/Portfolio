/**
 * Single source of truth for Kartik Passricha's portfolio.
 *
 * All external URLs (GitHub, LinkedIn, repo links, live demos, contact endpoint)
 * are intentionally left unpopulated (`''`) rather than guessed. Update them
 * here and the UI will automatically enable direct links / form submission.
 */

export const PORTFOLIO = {
  profile: {
    name: 'Kartik Passricha',
    monogram: 'KP',
    headline: "Hi, I'm Kartik Passricha.",
    roles: [
      'AI/ML Engineer',
      'Aspiring Software Developer',
      'Agentic AI Enthusiast',
      'Problem Solver',
    ],
    identity: 'Aspiring AI/ML Engineer | Software Developer',
    heroSummary:
      "I'm a Computer Science undergraduate passionate about building intelligent systems, exploring emerging AI technologies, and developing solutions that solve real-world problems.",
    location: 'Noida, India',
    email: 'kartikpassricha1312@gmail.com',
    phone: '+91-9315393325',
    phoneHref: 'tel:+919315393325',
    availability: 'Open to AI/ML & SWE opportunities',
    tagline:
      'Building reliable, intelligent software across Agentic AI, RAG, NLP, and modern web engineering.',
  },

  /**
   * External profile URLs — paste your real URLs here.
   * When left empty, icons stay accessible and prompt cleanly instead of linking nowhere.
   */
  socials: {
    github: 'https://github.com/KartikPassricha', // e.g. 'https://github.com/your-username'
    linkedin: 'https://www.linkedin.com/in/kartik-passricha-97b200293/', // e.g. 'https://www.linkedin.com/in/your-handle'
    leetcode: 'https://leetcode.com/u/Kartik1312/', // e.g. 'https://leetcode.com/u/your-username'
  },

  /**
   * Resume PDF configuration.
   * Drop your PDF into: public/assets/Kartik_Passricha_Resume.pdf
   */
  resume: {
    url: './assets/Kartik_Passricha_Resume.pdf',
    fileName: 'Kartik_Passricha_Resume.pdf',
    expectedLocation: 'public/assets/Kartik_Passricha_Resume.pdf',
  },

  /**
   * Optional contact form backend endpoint (e.g. Formspree or Web3Forms).
   * Leave empty to keep honest client-side validation + prefilled email handoff.
   */
  contact: {
    formEndpoint: '', // e.g. 'https://formspree.io/f/xxxxxxx'
  },

  navLinks: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' },
  ],

  heroStats: [
    { value: '250+', label: 'LeetCode Solved' },
    { value: '7.8', label: 'CGPA / 10 (JIIT)' },
    { value: '3× Elite', label: 'NPTEL AI & LLM' },
    { value: '2027', label: 'B.Tech CSE' },
  ],

  about: {
    heading: 'A Little About Me',
    paragraphs: [
      "I'm a B.Tech Computer Science and Engineering undergraduate at Jaypee Institute of Information Technology (JIIT), Noida, graduating in 2027. My curiosity sits at the intersection of software engineering rigor and modern artificial intelligence.",
      'I spend my time exploring how Large Language Models, Retrieval-Augmented Generation (RAG), and Agentic AI workflows can be engineered into reliable, practical applications — moving beyond notebooks into structured backends, data pipelines, and clean user interfaces.',
      'Grounded in Data Structures & Algorithms (250+ LeetCode problems solved), Python, and C++, I care about understanding fundamentals deeply, evaluating models honestly, and shipping systems that solve real problems.',
    ],
    education: {
      degree: 'B.Tech — Computer Science and Engineering',
      institution: 'Jaypee Institute of Information Technology (JIIT)',
      location: 'Noida, India',
      period: 'Aug 2023 – May 2027',
      cgpa: '7.8 / 10',
    },
    highlights: [
      {
        id: 'ai-ml',
        title: 'AI & Machine Learning',
        description:
          'Hands-on work with PyTorch, Transformers, DistilBERT, XGBoost, and time-series forecasting with disciplined precision/recall/F1 evaluation.',
      },
      {
        id: 'intelligent-systems',
        title: 'Intelligent Systems',
        description:
          'Designing Agentic AI architectures and hybrid RAG pipelines combining dense embeddings, BM25 retrieval, and cross-encoder reranking.',
      },
      {
        id: 'software-dev',
        title: 'Software Development',
        description:
          'Building modular backends with FastAPI, PostgreSQL, SQLAlchemy, and Discord API alongside clean, responsive React interfaces.',
      },
    ],
  },

  skillCategories: [
    {
      id: 'languages',
      title: 'Programming Languages',
      subtitle: 'Core languages for algorithms, ML & web systems',
      accent: 'primary',
      items: ['C++', 'Python', 'SQL', 'JavaScript', 'PHP'],
    },
    {
      id: 'genai',
      title: 'Generative AI & Agentic Systems',
      subtitle: 'LLM orchestration, retrieval & applied AI workflows',
      accent: 'secondary',
      items: [
        'Agentic AI',
        'Large Language Models',
        'Retrieval-Augmented Generation (RAG)',
        'LangGraph',
        'Prompt Engineering',
        'LLM APIs',
        'Vector Embeddings',
        'Gemini API',
        'Groq API',
      ],
    },
    {
      id: 'ml',
      title: 'ML & Deep Learning',
      subtitle: 'Model training, NLP & classical forecasting',
      accent: 'primary',
      items: [
        'Machine Learning',
        'PyTorch',
        'Transformers',
        'DistilBERT',
        'scikit-learn',
        'XGBoost',
        'Pandas',
        'NumPy',
      ],
    },
    {
      id: 'dev',
      title: 'Development Technologies',
      subtitle: 'APIs, async services & responsive interfaces',
      accent: 'secondary',
      items: [
        'React',
        'FastAPI',
        'REST APIs',
        'HTML',
        'CSS',
        'SQLAlchemy',
        'Discord API',
        'AsyncIO',
      ],
    },
    {
      id: 'tools',
      title: 'Databases, Tools & CS Fundamentals',
      subtitle: 'Persistence, tooling & engineering foundations',
      accent: 'primary',
      items: [
        'PostgreSQL',
        'Git',
        'GitHub',
        'VS Code',
        'DSA',
        'OOP',
        'DBMS',
        'Operating Systems',
        'Computer Networks',
      ],
    },
  ],

  projects: [
    {
      id: 'airguard',
      featured: true,
      category: 'Flagship · Agentic AI',
      title: 'AirGuard',
      subtitle: 'Agentic AI Air Quality Intelligence & Health Advisory Platform',
      period: '2026 – Present',
      status: 'In Active Development',
      visualType: 'airguard',
      shortDescription:
        'An AI-powered air quality intelligence platform integrating CPCB monitoring data, weather feeds, and historical pollutant readings across Delhi NCR — driven by specialized AI agents, hybrid RAG, and 7-day forecasting models.',
      highlights: [
        'Integrates CPCB monitoring data, live weather information, and historical pollutant readings across Delhi NCR.',
        'Implements an Agentic AI architecture with specialized agents for AQI analysis, weather context, forecasting, knowledge retrieval, and personalized health recommendations.',
        'Built a hybrid RAG pipeline combining MiniLM dense embeddings, BM25 lexical retrieval, and cross-encoder reranking for higher-precision air quality and health retrieval.',
        'Integrates machine learning models for seven-day daily peak forecasting of seven pollutants using historical station-level data and time-series feature engineering.',
      ],
      architectureSteps: [
        { label: 'Data Ingestion', detail: 'CPCB stations, weather & historical pollutant logs' },
        { label: 'Forecasting Engine', detail: 'ML 7-day daily peak predictions across 7 pollutants' },
        { label: 'Hybrid RAG', detail: 'MiniLM + BM25 retrieval with cross-encoder reranking' },
        { label: 'Agent Orchestrator', detail: 'AQI, weather, forecast & health advisory agents' },
        { label: 'Delivery Layer', detail: 'FastAPI + PostgreSQL/SQLAlchemy + React UI' },
      ],
      techStack: [
        'Python',
        'FastAPI',
        'React',
        'PostgreSQL',
        'SQLAlchemy',
        'Agentic AI',
        'RAG',
        'ML',
      ],
      githubUrl: '', // Paste real repo URL here when ready
      liveUrl: '', // Only shown when a real deployed URL is supplied
    },
    {
      id: 'nexusbot',
      featured: false,
      category: 'Automation · Discord',
      title: 'NexusBot',
      subtitle: 'Discord Automation & Entertainment Platform',
      period: '2025 – 2026',
      status: 'Built & Modular',
      visualType: 'nexusbot',
      shortDescription:
        'A modular asynchronous Discord bot supporting music streaming, playlist management, server moderation, persistent configs, and Markov-chain interactive gaming.',
      highlights: [
        'Engineered a modular Discord bot covering music streaming, playlist management, automated moderation, and interactive server games.',
        'Developed a Markov-chain text generator using Markovify for dynamic Truth-or-Dare prompts trained on a curated corpus.',
        'Implemented asynchronous YouTube media playback with yt-dlp and FFmpeg alongside warning tracking and persistent JSON server configurations.',
      ],
      architectureSteps: [
        { label: 'Discord Gateway', detail: 'Event & slash-command router over AsyncIO' },
        { label: 'Media Pipeline', detail: 'yt-dlp extraction → FFmpeg async audio stream' },
        { label: 'Text Engine', detail: 'Markovify prompt synthesis from curated corpus' },
        { label: 'Moderation & State', detail: 'Warnings & per-server persistent JSON configs' },
      ],
      techStack: [
        'Python',
        'Discord API',
        'AsyncIO',
        'yt-dlp',
        'FFmpeg',
        'Markovify',
        'JSON',
      ],
      githubUrl: '', // Paste real repo URL here when ready
      liveUrl: '',
    },
    {
      id: 'mental-health-nlp',
      featured: false,
      category: 'Group · Applied NLP',
      title: 'AI-Powered Mental Health Detection System',
      subtitle: 'Multi-Class Transformer Classification & Inference Backend',
      period: '2026 – Present',
      status: 'Group Project',
      visualType: 'nlp',
      shortDescription:
        'A multi-class NLP classification system fine-tuned with DistilBERT to detect patterns across mental-health-related text categories, achieving 81%+ validation accuracy with a FastAPI and PostgreSQL backend.',
      highlights: [
        'Developed a multi-class NLP classifier using DistilBERT and Hugging Face Transformers to identify patterns across multiple mental-health-related text categories.',
        'Trained and evaluated on a large labeled dataset, achieving over 81% validation accuracy with evaluation tracked across precision, recall, and F1-score.',
        'Built a FastAPI inference backend integrated with a PostgreSQL-backed application architecture for structured request handling and persistence.',
      ],
      architectureSteps: [
        { label: 'Text Preprocessing', detail: 'Tokenization & balanced multi-class labeling' },
        { label: 'DistilBERT Model', detail: 'PyTorch Transformer fine-tuning & validation' },
        { label: 'Evaluation Suite', detail: '81%+ accuracy with precision, recall & F1 metrics' },
        { label: 'Inference API', detail: 'FastAPI serving layer backed by PostgreSQL' },
      ],
      techStack: [
        'Python',
        'PyTorch',
        'DistilBERT',
        'Transformers',
        'FastAPI',
        'PostgreSQL',
      ],
      githubUrl: '', // Paste real repo URL here when ready
      liveUrl: '',
    },
  ],

  /**
   * Toggle whether to display the extensible "Next Project Slot" card.
   * Add new objects to `projects` above as you ship them.
   */
  showFutureProjectSlot: false,

  experienceTimeline: [
    {
      id: 'independent-ai',
      type: 'Independent Development',
      title: 'AI/ML & Full-Stack Project Engineering',
      organization: 'Self-Directed · Personal Projects',
      period: '2025 – Present',
      location: 'Noida, India',
      description:
        'Designing, implementing, and iterating on applied AI systems — including AirGuard (Agentic AI + hybrid RAG + forecasting), NexusBot, and a collaborative DistilBERT NLP classifier.',
      tags: ['Agentic AI', 'RAG', 'PyTorch', 'FastAPI', 'React'],
    },
    {
      id: 'solana-outreach',
      type: 'Position of Responsibility',
      title: 'Outreach Volunteer',
      organization: 'International Solana Hackathon Global',
      period: '2024 – 2025',
      location: 'Remote',
      description:
        'Promoted an international Solana hackathon through outreach and social media initiatives, helping engage a global developer audience.',
      tags: ['Community Outreach', 'Developer Ecosystem', 'Communication'],
    },
    {
      id: 'jiit-foundation',
      type: 'Technical Learning',
      title: 'B.Tech CSE Foundations & Competitive DSA',
      organization: 'Jaypee Institute of Information Technology (JIIT)',
      period: 'Aug 2023 – Present',
      location: 'Noida, India',
      description:
        'Building strong engineering fundamentals across DSA, OOP, DBMS, Operating Systems, and Computer Networks alongside consistent algorithmic practice (250+ LeetCode problems solved).',
      tags: ['C++', 'DSA', 'DBMS', 'OS', 'Computer Networks'],
    },
  ],

  /**
   * Verified certifications from resume PDF.
   * Add credentialUrl when you want a clickable "Verify" link on any card.
   */
  certifications: [
    {
      id: 'oci-ai',
      issuer: 'Oracle',
      category: 'Oracle Certification',
      title: 'Oracle Cloud Infrastructure AI Foundations Associate',
      year: '2025',
      badge: 'Certified',
      institution: 'Oracle Cloud Infrastructure',
      credentialUrl: '',
    },
    {
      id: 'nptel-cv',
      issuer: 'NPTEL',
      category: 'NPTEL Certification',
      title: 'Generative AI for Computer Vision',
      year: '2026',
      badge: 'Elite · 96%',
      institution: 'IIT Guwahati',
      credentialUrl: '',
    },
    {
      id: 'nptel-genai-llm',
      issuer: 'NPTEL',
      category: 'NPTEL Certification',
      title: 'Fundamentals of Generative AI and Large Language Models: Theory and Practice',
      year: '2026',
      badge: 'Elite · 85%',
      institution: 'IISc Bangalore',
      credentialUrl: '',
    },
    {
      id: 'nptel-nlp',
      issuer: 'NPTEL',
      category: 'NPTEL Certification',
      title: 'Deep Learning for Natural Language Processing',
      year: '2026',
      badge: 'Elite · 75%',
      institution: 'IIT Kharagpur',
      credentialUrl: '',
    },
  ],

  /**
   * Verified achievements & milestones — strictly grounded in the resume PDF + updated CGPA.
   */
  achievements: [
    {
      id: 'leetcode',
      metric: '250+',
      category: 'DSA',
      title: 'LeetCode Problems Solved',
      description:
        'Consistent problem solving across data structures, algorithms, dynamic programming, and graph theory.',
    },
    {
      id: 'nptel-top',
      metric: '96%',
      category: 'Top Score',
      title: 'NPTEL Elite — IIT Guwahati',
      description:
        'Top score across three NPTEL Elite certifications: Generative AI for Computer Vision (96%).',
    },
    {
      id: 'nlp-accuracy',
      metric: '81%+',
      category: 'NLP Metric',
      title: 'DistilBERT Validation Accuracy',
      description:
        'Achieved 81%+ validation accuracy on multi-class mental-health text classification with precision, recall, and F1 evaluation.',
    },
    {
      id: 'hackstreet',
      metric: 'Qualified',
      category: 'Hackathon',
      title: 'ICAT & IEEE Hackstreet 2.0',
      description:
        'Qualified rounds in ICAT & IEEE Hackstreet 2.0 technical competitions.',
    },
    {
      id: 'nptel-trio',
      metric: '3× Elite',
      category: 'NPTEL Track',
      title: 'IITs & IISc NPTEL Track',
      description:
        'Completed Elite certifications from IIT Guwahati (96%), IISc Bangalore (85%), and IIT Kharagpur (75%).',
    },
    {
      id: 'oracle-ai',
      metric: '2025',
      category: 'Credential',
      title: 'Oracle OCI AI Foundations',
      description:
        'Earned the Oracle Cloud Infrastructure AI Foundations Associate certification.',
    },
  ],
};
