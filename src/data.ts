export const profile = {
  name: 'Niranjan Ambekar',
  role: 'Software Engineer',
  email: 'niranjanambekar14@gmail.com',
  linkedin: 'https://www.linkedin.com/in/nick25/',
  github: 'https://github.com/nma43',
  taglines: [
    'building React/TypeScript web apps',
    'shipping Python/Flask REST APIs',
    'designing GenAI & RAG applications',
    'automating data pipelines on the cloud',
  ],
  summary:
    'Full-stack software engineer with 1+ years of experience building React/TypeScript web applications, Python/Flask REST APIs, and automated data integrations across operational systems. Strong in SQL and relational databases, with CI/CD and automated testing skills. I also bring industrial equipment maintenance and operations analytics experience, including predictive models that reduced unplanned downtime by 15%.',
}

export const stats = [
  { value: '1+', label: 'years building full-stack apps' },
  { value: '15%', label: 'less unplanned downtime via ML models' },
  { value: '3.9', label: 'GPA, M.S. Data Science (RIT)' },
  { value: '96%', label: 'accuracy on deepfake detection' },
]

export const experience = [
  {
    company: 'Novatio Solutions LLC',
    title: 'Software Engineer, AI/ML and Generative AI',
    dates: 'Apr 2025 – Nov 2026',
    blurb:
      'Built AI/ML and generative AI applications with Python, Flask and React, and developed GCP data pipelines and BigQuery analytics.',
    points: [
      'Developed React/TypeScript frontend components for user-facing GenAI applications that give conversational access to enterprise knowledge through LLMs; also used Angular, HTML and XML.',
      'Built Python/Flask REST APIs and backend services connecting AI inference, prompt processing and application workflows.',
      'Built automated cloud ETL pipelines with Cloud Functions, Cloud Scheduler, Dataflow, Firestore and BigQuery; validated data for an analytics dashboard, cutting lookup time from hours to near-instant.',
      'Built and maintained CI/CD pipelines with GitHub Actions and Azure DevOps to automate builds and deployments.',
      'Implemented Vertex AI RAG pipelines for document ingestion, semantic chunking, embedding generation and knowledge retrieval.',
      'Applied prompt engineering and parameter tuning to reduce hallucinations and repetitive outputs; built LangChain context-management pipelines for summarization and conversational workflows.',
    ],
  },
  {
    company: 'Rochester Institute of Technology',
    title: 'Graduate Teaching Assistant',
    dates: 'Aug 2023 – Dec 2023',
    blurb: 'Python, R, Financial APIs, Mentoring',
    points: [
      'Supported Data Management for Business Analytics and Financial Analytics courses: held office hours, graded assignments and projects, and mentored students.',
    ],
  },
  {
    company: 'Reliance Industries Limited',
    title: 'Analyst',
    dates: 'Feb 2021 – Feb 2022',
    blurb:
      'Supported maintenance decisions and raw material planning through machine learning, SAP reporting and time-series forecasting.',
    points: [
      'Partnered with maintenance and operations teams to develop predictive models that identify early failure patterns in rotary equipment, reducing unplanned downtime by 15%.',
      'Built SAP ERP reporting dashboards to visualize maintenance KPIs.',
      'Analyzed historical consumption data with time-series analysis to forecast raw material demand.',
    ],
  },
]

export const projects = [
  {
    title: 'Deepfake Detection Capstone',
    metric: '96%',
    metricLabel: 'accuracy on FaceForensics',
    text: 'Reimplemented and extended an XceptionNet-based deepfake detection model in PyTorch, using attention maps to highlight forged facial regions.',
    tags: ['PyTorch', 'CNN', 'Computer Vision'],
  },
  {
    title: 'Trigger Word Detection',
    metric: '96%',
    metricLabel: 'detection accuracy',
    text: 'Processed audio data and built a Keras-based RNN that detects the trigger word “activate”.',
    tags: ['Keras', 'RNN', 'Audio'],
  },
  {
    title: 'Emojify',
    metric: '85%',
    metricLabel: 'prediction accuracy',
    text: 'Trained and optimized an LSTM model in Keras to predict the right emoji for a sentence.',
    tags: ['Keras', 'LSTM', 'NLP'],
  },
]

export const skills: Record<string, string[]> = {
  Programming: [
    'TypeScript', 'JavaScript', 'React', 'Python', 'Flask', 'REST APIs', 'Angular', 'Java',
    'HTML', 'XML', 'NumPy', 'Object-Oriented Design', 'Data Structures', 'Algorithms',
  ],
  'Data & Databases': [
    'SQL', 'PostgreSQL', 'BigQuery', 'NoSQL', 'ETL Pipelines', 'Data Validation', 'Data Modeling',
    'Power BI', 'SAP Analytics', 'Time Series Forecasting', 'Predictive Modeling', 'KPI Reporting',
  ],
  'Cloud & DevOps': [
    'Git', 'CI/CD', 'GitHub Actions', 'Azure DevOps', 'AWS', 'GCP', 'Cloud Functions', 'Cloud Run',
    'Dataflow', 'Firestore', 'Vertex AI', 'Firebase', 'Supabase', 'Automated Testing',
  ],
  'AI / ML': [
    'PyTorch', 'Keras', 'LangChain', 'LLMs', 'Generative AI', 'RAG', 'Prompt Engineering',
    'LLM Fine-Tuning', 'Neural Networks (FNN, CNN, RNN)', 'Supervised Learning', 'Unsupervised Learning',
  ],
}

export const education = [
  {
    school: 'Rochester Institute of Technology',
    degree: 'M.S., Data Science',
    detail: 'GPA 3.9/4 · Database Systems, Applied Statistics, Machine Learning, Regression Analysis, Software Engineering, Visual Analytics',
    dates: 'Aug 2022 – Dec 2024',
    place: 'Rochester, NY',
  },
  {
    school: 'College of Engineering',
    degree: 'B.Tech, Mechanical Engineering',
    detail: 'GPA 3.5/4',
    dates: 'Jun 2016 – May 2020',
    place: 'Pune, Maharashtra',
  },
]
