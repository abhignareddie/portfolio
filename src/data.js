// ✏️ EDIT HERE: add project github/demo URLs and drop resume.pdf into /public/resume.pdf.
const asset = (path) => `${import.meta.env.BASE_URL}${path}`

export const profile = {
  brand: 'Cheerla Abhigna Reddy',
  name: 'Cheerla Abhigna Reddy',
  titleLine: 'Full-Stack Developer | Java | Spring Boot | React.js | Python | AWS',
  eyebrow: "Hey, I'm a",
  roles: [
    ['Full-Stack', 'Developer'],
    ['Cloud & AI', 'Engineer'],
    ['Software', 'Engineer'],
  ],
  heroRightTitle: 'Great software should feel effortless.',
  heroRightSub: 'From cloud backends to AI apps, I build products that scale and connect.',
  location: 'Hyderabad, India',
  photo: asset('Cinematic%20portrait%20with%20magenta%20and%20red%20rim%20light.png'),
  resumeUrl: asset('resume.pdf'),
  email: 'abhireddy2709@gmail.com',
  github: 'https://github.com/abhignareddie',
  linkedin: 'https://www.linkedin.com/in/abhiireddie/',
  aboutEyebrow: 'Behind the Code',
  aboutHeadline: 'Shaping Systems\nThat Make Life\nSimpler',
  aboutRight:
    "I'm Cheerla Abhigna Reddy, a Full-Stack Developer focused on Java, Spring Boot, React.js, Python, and AWS.",
  aboutCtaText: "Let's Build Something\nMeaningful Together",
  aboutBody:
    'Previously an AWS Support Engineer Intern at Amazon in Bengaluru, I worked hands-on with serverless AI workflows, Amazon Bedrock, and cloud infrastructure to build reliable, scalable products.',
}

export const pillars = [
  { num: '#01', title: 'Full-Stack Development' },
  { num: '#02', title: 'Cloud & AWS Systems' },
  { num: '#03', title: 'Applied AI & RAG' },
  { num: '#04', title: 'Java, Spring & APIs' },
]

export const trustItems = [
  { label: 'Amazon AWS', icon: 'Cloud' },
  { label: 'Webathon 2.0', icon: 'Trophy' },
  { label: 'HackerRank', icon: 'Award' },
  { label: 'Cisco', icon: 'Sparkles' },
]

export const showcaseCards = [
  {
    id: 'cloud',
    num: '01',
    icon: 'Cloud',
    art: 'cloud',
    title: 'Cloud & Engineering',
    desc: 'Building scalable cloud applications and serverless solutions.',
    stack: 'AWS | Lambda | API Gateway | S3 | Bedrock',
  },
  {
    id: 'fullstack',
    num: '02',
    icon: 'Layers',
    art: 'fullstack',
    title: 'Full-Stack Development',
    desc: 'Turning ideas into responsive, functional web applications.',
    stack: 'Java | Spring Boot | React | REST APIs | SQL',
  },
  {
    id: 'ai',
    num: '03',
    icon: 'BrainCircuit',
    art: 'ai',
    title: 'AI & Innovation',
    desc: 'Exploring intelligent applications and AI-powered solutions.',
    stack: 'Python | TensorFlow | RAG | Gemini | LangGraph',
  },
]

export const workflow = {
  badge: 'WORKFLOW & EXPERIENCE',
  description:
    'Hands-on internship experience as an AWS Support Engineer Intern at Amazon (June 2025 – July 2025, Bengaluru, India) combined with full-stack and AI engineering from architecture to deployment.',
  steps: [
    {
      num: '01',
      title: 'Architect & Plan',
      desc: 'Design clean REST APIs, database schemas, and serverless AWS workflows.',
    },
    {
      num: '02',
      title: 'Full-Stack Build',
      desc: 'Build responsive React.js UIs connected to Java, Spring Boot, or Python backends.',
    },
    {
      num: '03',
      title: 'AI & Cloud Integration',
      desc: 'Integrate Amazon Bedrock, Gemini, LangGraph, RAG retrieval, and Cognito auth.',
    },
    {
      num: '04',
      title: 'Secure & Ship',
      desc: 'Apply IAM best practices, troubleshoot via CloudWatch, and deploy reliably.',
    },
  ],
}

export const experience = {
  company: 'Amazon',
  role: 'AWS Support Engineer Intern',
  place: 'Bengaluru, India',
  period: 'June 2025 – July 2025',
  points: [
    'Collaborated with AWS Solutions Architects on cloud infrastructure issues and AWS security best practices.',
    'Worked on a serverless AI-powered document analysis web application.',
    'Worked with AWS Lambda, API Gateway, Amazon Bedrock and RDS.',
    'Implemented authentication using Amazon Cognito.',
    'Gained exposure to EC2, S3, IAM and CloudWatch.',
  ],
  tags: ['AWS Lambda', 'API Gateway', 'Amazon Bedrock', 'RDS', 'Cognito', 'EC2', 'S3', 'IAM', 'CloudWatch'],
}

export const skills = {
  Programming: ['Java', 'Python', 'C', 'JavaScript', 'SQL'],
  Frontend: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Bootstrap'],
  Backend: ['Java', 'Spring Boot', 'REST APIs'],
  Databases: ['MySQL', 'MongoDB', 'SQLite'],
  Cloud: ['AWS Lambda', 'S3', 'EC2', 'API Gateway', 'Bedrock', 'Cognito', 'RDS', 'IAM', 'DynamoDB'],
  Tools: ['Git', 'GitHub', 'VS Code', 'Eclipse'],
}

// Add each project's real GitHub / Live demo URL when ready.
export const projects = [
  {
    id: 'cloud-ai',
    category: 'CLOUD & SERVERLESS AI',
    year: '2025',
    title: 'Cloud AI File Analyzer',
    image: asset('images/project-cloud-ai.jpg'),
    stack: ['AWS Lambda', 'API Gateway', 'Bedrock', 'RDS', 'Cognito', 'HTML', 'CSS', 'JavaScript'],
    short:
      'Built a serverless AI-powered document analysis application with Cognito authentication and Amazon Bedrock summarization.',
    long: 'A serverless AI-powered document analysis web application architected on AWS. Users authenticate securely with Amazon Cognito, upload documents through API Gateway to AWS Lambda, receive AI summaries powered by Amazon Bedrock, and store structured metadata in Amazon RDS.',
    highlights: [
      'Serverless AWS architecture using Lambda and API Gateway',
      'AI-powered document summarization with Amazon Bedrock',
      'Secure user authentication with Cognito and persistence via RDS',
    ],
    confidential: true,
    github: '',
    demo: '',
  },
  {
    id: 'ai-drive',
    category: 'AI & COMPUTER VISION',
    year: '2025',
    title: 'AI-DRIVE – Diabetic Eye Disease Detection',
    image: asset('images/project-ai-drive.jpg'),
    stack: ['Python', 'TensorFlow', 'Gradio', 'Grad-CAM', 'SQLite', 'Gemini'],
    short:
      'Developed an AI-based eye disease detection application with visual Grad-CAM explainability and Gemini insights.',
    long: 'An AI-powered medical imaging application designed for diabetic eye disease detection. Built with Python and TensorFlow, it pairs Grad-CAM heatmaps for interpretable visual predictions with Gemini explanations, a clean Gradio web interface, and SQLite storage.',
    highlights: [
      'Deep learning classification pipeline built with TensorFlow',
      'Grad-CAM visual heatmaps highlighting key retinal regions',
      'Gradio interface integrated with Gemini explanations and SQLite',
    ],
    github: 'https://github.com/abhignareddie/ai-driven-system-for-early-diagnosis-of-eye-diseases',
    demo: '',
  },
  {
    id: 'ai-sales-copilot',
    category: 'RAG & AGENT WORKFLOWS',
    year: '2025',
    title: 'AI Sales Copilot',
    image: asset('images/project-sales-copilot.jpg'),
    stack: ['React', 'TypeScript', 'FastAPI', 'ChromaDB', 'Redis', 'Gemini', 'LangGraph'],
    short:
      'Developed an AI-powered sales assistant with RAG-based knowledge retrieval and multi-step conversational workflows.',
    long: 'An intelligent sales copilot powered by Retrieval-Augmented Generation (RAG) and LangGraph conversational workflows. Uses ChromaDB for semantic vector retrieval, Redis for low-latency state/caching, Gemini for grounded responses, a FastAPI backend, and a React + TypeScript interface.',
    highlights: [
      'RAG knowledge retrieval powered by ChromaDB vector search',
      'Stateful conversational workflows orchestrated with LangGraph & Gemini',
      'React + TypeScript frontend backed by FastAPI and Redis',
    ],
    github: 'https://github.com/abhignareddie/AI-Sales-Copilot',
    demo: 'https://ai-sales-copilot-lime.vercel.app',
  },
  {
    id: 'task-scheduler-openenv',
    category: 'RL & AGENTIC SYSTEMS',
    year: '2026',
    title: 'Task Scheduler OpenEnv',
    art: 'task-scheduler',
    stack: ['Python', 'FastAPI', 'OpenEnv', 'Docker', 'uv', 'GitHub Actions'],
    short:
      'Dockerized OpenEnv scheduling environment where LLM agents learn to prioritize tasks across deadlines and priority tiers.',
    long: 'A containerized OpenEnv reinforcement-learning environment designed for training and evaluating LLM agents on real-world task prioritization. Agents observe pending tasks (deadline, priority, duration) and elapsed time across Easy, Medium, and Hard difficulty tiers to maximize cumulative reward.',
    highlights: [
      'Structured action/observation spaces with Easy, Medium, and Hard tiers',
      'Custom reward grader scoring on-time completion and priority weighting',
      'Dockerized FastAPI server (port 7860) with uv and GitHub Actions CI',
    ],
    github: 'https://github.com/abhignareddie/task-scheduler-openenv',
    demo: 'https://huggingface.co/spaces/Abhiirdy/task-scheduler-openenv',
  },
  {
    id: 'ai-voice-detection',
    category: 'AUDIO & DEEP LEARNING',
    year: '2024',
    title: 'AI Voice Detection',
    art: 'voice-detection',
    stack: ['Python', 'TensorFlow', 'Keras', 'Librosa', 'PyAudio', 'Scikit-learn', 'Tkinter'],
    short:
      'Deep learning voice-based gender classifier combining Librosa MFCC extraction, LSTM/Dense networks, and a desktop GUI.',
    long: 'An end-to-end audio classification system and desktop app for voice-based gender detection. Extracts MFCC and chroma acoustic features with Librosa from WAV files or live microphone input (PyAudio), classifies them via a TensorFlow/Keras LSTM & Dense neural network, and presents predictions inside a Tkinter GUI.',
    highlights: [
      'Acoustic feature pipeline extracting MFCC & chroma features via Librosa',
      'TensorFlow/Keras LSTM & Dense classifier with Dropout & EarlyStopping',
      'Interactive Tkinter GUI supporting WAV files, live recording, and playback',
    ],
    github: 'https://github.com/abhignareddie/ai-voice-detection',
    demo: 'https://ai-voice-detection-123.streamlit.app/',
    demoLinks: [
      { label: 'Streamlit App', url: 'https://ai-voice-detection-123.streamlit.app/' },
      { label: 'HF Space', url: 'https://huggingface.co/spaces/Abhiirdy/ai-voice-detection' },
    ],
  },
  {
    id: 'healthcare-dashboard',
    category: 'FULL-STACK & DATA VIZ',
    year: '2026',
    title: 'Healthcare Patient Dashboard',
    art: 'healthcare-dashboard',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Chart.js', 'Axios', 'GitHub Pages'],
    short:
      'Responsive clinical dashboard displaying live patient vitals, blood pressure trends, diagnostic history, and lab results.',
    long: 'A responsive React + Vite healthcare dashboard consuming live REST API data to visualize patient profiles, blood pressure trend charts with Chart.js, respiratory/heart-rate/temperature vitals, diagnostic lists, and downloadable lab results. Deployed automatically via GitHub Actions to GitHub Pages.',
    highlights: [
      'Interactive systolic & diastolic blood pressure line chart built with Chart.js',
      'Live patient vitals, diagnostic history table, and lab results panel',
      'Automated CI/CD deployment to GitHub Pages via GitHub Actions',
    ],
    github: 'https://github.com/abhignareddie/healthcare-dashboard',
    demo: 'https://abhignareddie.github.io/healthcare-dashboard/',
  },
  {
    id: 'ai-crm-hcp-module',
    category: 'RAG & AGENT WORKFLOWS',
    year: '2026',
    title: 'AI CRM HCP Module',
    art: 'crm-hcp',
    stack: ['Python', 'FastAPI', 'LangGraph', 'LangChain', 'React', 'SQLite'],
    short:
      'AI-powered CRM module for healthcare professionals featuring interaction logging, meeting note summarization, and follow-up email drafting.',
    long: 'A full-stack AI CRM module built specifically for Healthcare Professionals (HCPs). Pairs a React frontend with a FastAPI backend, SQLite persistence, and a LangGraph agent workflow that logs interactions, summarizes meeting notes, and generates tailored follow-up emails.',
    highlights: [
      'LangGraph & LangChain agent workflow for note summarization and email drafting',
      'FastAPI REST backend with SQLite persistence and automated pytest tests',
      'Modular React frontend tailored for managing HCP interactions',
    ],
    github: 'https://github.com/abhignareddie/ai-crm-hcp-module',
    demo: '',
  },
]

export const education = [
  {
    school: 'Vallurupalli Nageswara Rao Vignana Jyothi Institute of Engineering & Technology',
    degree: 'B.Tech in Information Technology',
    period: '2023–2027',
    note: 'CGPA: 8.56',
  },
]

export const certs = [
  { t: '2nd Place in Webathon 2.0', o: 'Hackathon Achievement', i: 'Trophy', highlight: true },
  { t: 'Java Basic Certification', o: 'HackerRank', i: 'Award' },
  { t: 'JavaScript Essentials 1', o: 'Cisco', i: 'Award' },
  { t: 'SQL Certification', o: 'OneRoadMap', i: 'Award' },
]

export const nav = ['Home', 'About', 'Experience', 'Projects', 'Contact']
