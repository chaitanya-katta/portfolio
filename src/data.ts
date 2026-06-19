import {
  Brain,
  Code2,
  BarChart3,
  Wrench,
  GraduationCap,
  Github,
  Linkedin,
  Mail,
  ArrowRight,
  ArrowDown,
  ExternalLink,
  MapPin,
  Sparkles,
  Trophy,
  Zap,
  Layers,
  TrendingUp,
  Cpu,
  Database,
  Send,
  ChevronUp,
} from 'lucide-react';

export const icons = {
  Brain,
  Code2,
  BarChart3,
  Wrench,
  GraduationCap,
  Github,
  Linkedin,
  Mail,
  ArrowRight,
  ArrowDown,
  ExternalLink,
  MapPin,
  Sparkles,
  Trophy,
  Zap,
  Layers,
  TrendingUp,
  Cpu,
  Database,
  Send,
  ChevronUp,
};

export const profile = {
  name: 'Chaitanya',
  title: 'Machine Learning & Deep Learning Enthusiast',
  subtitle:
    'Building intelligent solutions using Machine Learning, Data Analysis, and Python.',
  location: 'Computer Science Student',
};

export const socials = {
  github: 'https://github.com/',
  linkedin: 'https://www.linkedin.com/',
  email: 'mailto:chaitanya@example.com',
};

export type SkillGroup = {
  icon: keyof typeof icons;
  title: string;
  accent: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    icon: 'Code2',
    title: 'Programming',
    accent: 'from-blue-500 to-cyan-400',
    skills: ['Python', 'C++'],
  },
  {
    icon: 'Brain',
    title: 'Machine Learning',
    accent: 'from-violet-500 to-purple-500',
    skills: ['Scikit-Learn', 'Regression', 'Classification', 'Feature Engineering'],
  },
  {
    icon: 'BarChart3',
    title: 'Data Analysis',
    accent: 'from-cyan-500 to-blue-500',
    skills: ['Pandas', 'NumPy', 'Matplotlib'],
  },
  {
    icon: 'Wrench',
    title: 'Tools',
    accent: 'from-purple-500 to-violet-500',
    skills: ['Git', 'GitHub', 'Jupyter Notebook', 'VS Code'],
  },
  {
    icon: 'GraduationCap',
    title: 'Learning',
    accent: 'from-blue-500 to-violet-500',
    skills: ['PyTorch', 'Neural Networks', 'Deep Learning'],
  },
];

export type Project = {
  title: string;
  summary: string;
  tech: string[];
  features: string[];
  icon: keyof typeof icons;
  accent: string;
};

export const projects: Project[] = [
  {
    title: 'House Price Prediction',
    summary:
      'Built a machine learning model to predict house prices using historical housing data.',
    tech: ['Python', 'Pandas', 'Scikit-Learn', 'Matplotlib'],
    features: [
      'Data Cleaning',
      'Feature Engineering',
      'Regression Models',
      'Model Evaluation',
    ],
    icon: 'TrendingUp',
    accent: 'from-blue-500 to-cyan-400',
  },
  {
    title: 'Email Spam Classifier',
    summary:
      'Developed a text classification model that identifies spam and legitimate emails.',
    tech: ['Python', 'Pandas', 'Scikit-Learn'],
    features: [
      'Text Preprocessing',
      'Feature Extraction',
      'Classification',
      'Accuracy Evaluation',
    ],
    icon: 'Layers',
    accent: 'from-violet-500 to-purple-500',
  },
];

export const leetcode = {
  solved: '50+',
  topics: ['Arrays', 'Hashing', 'Linked Lists', 'Strings', 'Binary Search'],
  milestones: [
    {
      label: 'Started Problem Solving',
      desc: 'Began with fundamentals — arrays, strings, and basic data structures.',
      tag: 'Foundation',
    },
    {
      label: '25 Problems Solved',
      desc: 'Gained confidence with hashing and two-pointer techniques.',
      tag: 'Momentum',
    },
    {
      label: '50+ Problems Solved',
      desc: 'Comfortable with linked lists, binary search, and patterns.',
      tag: 'Consistent',
    },
    {
      label: 'Expanding Horizons',
      desc: 'Moving into trees, graphs, and dynamic programming next.',
      tag: 'Next',
    },
  ],
};

export const roadmap = [
  { title: 'Python', desc: 'Strong scripting foundation', status: 'done' },
  { title: 'Data Analysis', desc: 'Pandas, NumPy, Matplotlib', status: 'done' },
  {
    title: 'Machine Learning',
    desc: 'Regression, Classification, Scikit-Learn',
    status: 'done',
  },
  { title: 'Deep Learning', desc: 'PyTorch & Neural Networks', status: 'active' },
  { title: 'AI Projects', desc: 'End-to-end intelligent systems', status: 'todo' },
] as const;

export const upcoming = [
  {
    title: 'Customer Churn Prediction',
    desc: 'Predict which customers are likely to leave a service using historical behavior data.',
    icon: 'TrendingUp' as const,
    accent: 'from-blue-500 to-cyan-400',
  },
  {
    title: 'Recommendation System',
    desc: 'Build a collaborative filtering engine to suggest relevant items to users.',
    icon: 'Sparkles' as const,
    accent: 'from-violet-500 to-purple-500',
  },
  {
    title: 'CNN Image Classifier',
    desc: 'Train a convolutional neural network to classify images into categories.',
    icon: 'Cpu' as const,
    accent: 'from-cyan-500 to-blue-500',
  },
  {
    title: 'Sentiment Analysis',
    desc: 'Analyze text to detect positive, negative, and neutral sentiment using NLP.',
    icon: 'Database' as const,
    accent: 'from-purple-500 to-violet-500',
  },
];
