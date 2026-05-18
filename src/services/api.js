import { getItem, setItem } from '../utils/localStorage';

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Mock Data
const MOCK_INTERNSHIPS = [
  {
    id: 1,
    title: 'Software Engineering Intern',
    company: 'Google',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/120px-Google_%22G%22_logo.svg.png',
    location: 'Mountain View, CA',
    stipend: '$8000/mo',
    type: 'Full-time',
    skills: ['C++', 'Java', 'Python'],
    description: 'Join Google to build products that help billions of people around the globe.',
    postedAt: '1 day ago'
  },
  {
    id: 2,
    title: 'Cloud Computing Intern',
    company: 'Microsoft',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/120px-Microsoft_logo.svg.png',
    location: 'Redmond, WA',
    stipend: '$7500/mo',
    type: 'Full-time',
    skills: ['C#', 'Azure', 'TypeScript'],
    description: 'Work with the Azure team to build scalable cloud infrastructure.',
    postedAt: '3 days ago'
  },
  {
    id: 3,
    title: 'Database Systems Intern',
    company: 'Oracle',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/Oracle_logo.svg/120px-Oracle_logo.svg.png',
    location: 'Austin, TX',
    stipend: '$7000/mo',
    type: 'Full-time',
    skills: ['SQL', 'Java', 'Linux'],
    description: 'Help optimize the next generation of Oracle autonomous databases.',
    postedAt: 'Just now'
  },
  {
    id: 4,
    title: 'Frontend Developer Intern',
    company: 'TechCorp',
    logo: 'https://ui-avatars.com/api/?name=TechCorp&background=random',
    location: 'Remote',
    stipend: '$1000/mo',
    type: 'Part-time',
    skills: ['React', 'JavaScript', 'CSS'],
    description: 'We are looking for an enthusiastic frontend developer intern to join our team.',
    postedAt: '2 days ago'
  },
  {
    id: 5,
    title: 'Backend Engineering Intern',
    company: 'DataFlow Inc.',
    logo: 'https://ui-avatars.com/api/?name=DataFlow+Inc.&background=random',
    location: 'New York, NY',
    stipend: '$1500/mo',
    type: 'Part-time',
    skills: ['Node.js', 'Express', 'MongoDB'],
    description: 'Help build scalable APIs and microservices. Great learning opportunity.',
    postedAt: '1 week ago'
  },
  {
    id: 6,
    title: 'UI/UX Design Intern',
    company: 'Creative Solutions',
    logo: 'https://ui-avatars.com/api/?name=Creative+Solutions&background=random',
    location: 'San Francisco, CA',
    stipend: 'Unpaid',
    type: 'Flexible',
    skills: ['Figma', 'Prototyping', 'User Research'],
    description: 'Assist in designing modern web and mobile interfaces for our clients.',
    postedAt: '3 days ago'
  },
  {
    id: 7,
    title: 'Data Science Intern',
    company: 'AI Innovators',
    logo: 'https://ui-avatars.com/api/?name=AI+Innovators&background=random',
    location: 'Remote',
    stipend: '$2000/mo',
    type: 'Full-time',
    skills: ['Python', 'Pandas', 'Machine Learning'],
    description: 'Work on cutting edge machine learning models and analyze big data.',
    postedAt: 'Just now'
  },
  {
    id: 8,
    title: 'Product Management Intern',
    company: 'Amazon',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/120px-Amazon_logo.svg.png',
    location: 'Seattle, WA',
    stipend: '$7800/mo',
    type: 'Full-time',
    skills: ['Agile', 'Jira', 'Data Analysis'],
    description: 'Drive the product vision and work cross-functionally with engineering and design.',
    postedAt: '4 hours ago'
  }
];

export const authAPI = {
  login: async (email, password) => {
    await delay(1000);
    const users = getItem('mock_users', []);
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
      return { token: `mock-jwt-token-${user.id}`, user: { id: user.id, name: user.name, email: user.email } };
    }
    throw new Error('Invalid email or password');
  },
  signup: async (name, email, password) => {
    await delay(1000);
    if (email && password && name) {
      const users = getItem('mock_users', []);
      if (users.some(u => u.email === email)) {
        throw new Error('Email already registered');
      }
      const newUser = { id: Date.now(), name, email, password };
      users.push(newUser);
      setItem('mock_users', users);
      
      return { token: `mock-jwt-token-${newUser.id}`, user: { id: newUser.id, name, email } };
    }
    throw new Error('All fields are required');
  }
};

export const internshipAPI = {
  getAll: async (filters = {}) => {
    await delay(800);
    let results = [...MOCK_INTERNSHIPS];
    
    if (filters.search) {
      results = results.filter(i => i.title.toLowerCase().includes(filters.search.toLowerCase()) || i.company.toLowerCase().includes(filters.search.toLowerCase()));
    }
    if (filters.location && filters.location !== 'All') {
      if (filters.location === 'Remote') {
        results = results.filter(i => i.location === 'Remote');
      } else {
        results = results.filter(i => i.location !== 'Remote');
      }
    }
    if (filters.type && filters.type !== 'All') {
      results = results.filter(i => i.type === filters.type);
    }
    
    return results;
  },
  getById: async (id) => {
    await delay(600);
    const internship = MOCK_INTERNSHIPS.find(i => i.id === parseInt(id));
    if (!internship) throw new Error('Internship not found');
    return internship;
  }
};

const MOCK_PREPARATION_DATA = {
  1: { // Google Frontend
    difficulty: 'Advanced',
    timeToPrepare: '4-6 weeks',
    skills: ['React Advanced', 'System Design', 'Algorithms', 'CSS Mastery'],
    roadmap: [
      { step: 1, title: 'Master Core JS', desc: 'Closures, Event Loop, Promises' },
      { step: 2, title: 'React Deep Dive', desc: 'Hooks, Context, Performance' },
      { step: 3, title: 'DSA Practice', desc: 'Arrays, Strings, HashMaps' },
      { step: 4, title: 'System Design', desc: 'Component Architecture' }
    ],
    questions: [
      { id: 1, category: 'Technical', difficulty: 'Hard', question: 'How does React Fiber work under the hood?', answer: 'React Fiber is a reimplementation of Reacts core algorithm. It allows pause, abort, or reuse of work.' },
      { id: 2, category: 'Coding', difficulty: 'Medium', question: 'Implement a debounce function from scratch.', answer: 'Use a closure to store the timeout ID and clear it on subsequent calls before triggering the function.' },
      { id: 3, category: 'HR', difficulty: 'Easy', question: 'Tell me about a time you had a conflict with a team member.', answer: 'Focus on communication, empathy, and the resolution process.' }
    ],
    resources: [
      { title: 'React Official Docs', type: 'Documentation', url: '#' },
      { title: 'Frontend System Design', type: 'Video', url: '#' }
    ]
  },
  2: { // Microsoft Cloud
    difficulty: 'Medium',
    timeToPrepare: '3-4 weeks',
    skills: ['Azure', 'Networking', 'C#', 'Docker'],
    roadmap: [
      { step: 1, title: 'Cloud Basics', desc: 'IaaS, PaaS, SaaS concepts' },
      { step: 2, title: 'Azure Fundamentals', desc: 'VMs, Storage, App Services' },
      { step: 3, title: 'Networking', desc: 'VNETs, Subnets, DNS' }
    ],
    questions: [
      { id: 1, category: 'Technical', difficulty: 'Medium', question: 'What is the difference between an Availability Set and an Availability Zone?', answer: 'Zones are physically separate datacenters; Sets protect against hardware failures within a datacenter.' },
      { id: 2, category: 'HR', difficulty: 'Easy', question: 'Why do you want to work at Microsoft?', answer: 'Mention their mission to empower every person and organization, and your alignment with Azure.' }
    ],
    resources: [
      { title: 'AZ-900 Study Guide', type: 'Documentation', url: '#' }
    ]
  }
};

export const preparationAPI = {
  getPrepDataByInternshipId: async (id) => {
    await delay(600);
    const data = MOCK_PREPARATION_DATA[parseInt(id)];
    if (!data) {
      // Return default generic data if specific ID not found
      return {
        difficulty: 'Medium',
        timeToPrepare: '2-3 weeks',
        skills: ['Communication', 'Problem Solving', 'Basics of the Role'],
        roadmap: [
          { step: 1, title: 'Understand the Role', desc: 'Read JD carefully' },
          { step: 2, title: 'Resume Review', desc: 'Tailor resume to role' },
          { step: 3, title: 'Mock Interview', desc: 'Practice speaking out loud' }
        ],
        questions: [
          { id: 1, category: 'HR', difficulty: 'Easy', question: 'Introduce yourself.', answer: 'Give a brief overview of your education, projects, and why you fit the role.' },
          { id: 2, category: 'Technical', difficulty: 'Medium', question: 'Explain a project you built recently.', answer: 'Use STAR method: Situation, Task, Action, Result.' }
        ],
        resources: [
          { title: 'General Interview Tips', type: 'Article', url: '#' }
        ]
      };
    }
    return data;
  }
};
