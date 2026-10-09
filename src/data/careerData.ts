import { 
  StudentProfile, 
  CareerRecommendation, 
  Sector, 
  SkillGapItem, 
  RoadmapWeek, 
  ProjectRecommendation, 
  AssessmentQuestion, 
  JobMatch 
} from '../types/career';

export const SECTORS_DATA: Sector[] = [
  {
    id: 'it-software',
    name: 'IT & Software',
    iconName: 'Code',
    shortDescription: 'Software engineering, cloud architectures, DevOps, and enterprise systems development.',
    careerCount: 24,
    growthRate: '+18% YoY',
    sampleRoles: ['Full-Stack Developer', 'Cloud Engineer', 'DevOps Specialist'],
    tags: ['Tech', 'Coding', 'High Demand']
  },
  {
    id: 'data-ai',
    name: 'IT & Data Science',
    iconName: 'Database',
    shortDescription: 'Big data pipelines, business intelligence, machine learning, and statistical analytics.',
    careerCount: 19,
    growthRate: '+26% YoY',
    sampleRoles: ['Data Analyst', 'Data Scientist', 'BI Developer'],
    tags: ['Analytics', 'AI', 'Fastest Growing']
  },
  {
    id: 'banking-finance',
    name: 'Banking & Finance',
    iconName: 'Landmark',
    shortDescription: 'Investment banking, quantitative analysis, wealth advisory, and FinTech risk management.',
    careerCount: 16,
    growthRate: '+14% YoY',
    sampleRoles: ['Financial Analyst', 'Risk Modeler', 'FinTech Associate'],
    tags: ['Finance', 'Quantitative', 'High Pay']
  },
  {
    id: 'healthcare',
    name: 'Healthcare & Life Sciences',
    iconName: 'Activity',
    shortDescription: 'Health informatics, clinical research, biotechnology, and digital biomedical devices.',
    careerCount: 21,
    growthRate: '+19% YoY',
    sampleRoles: ['Health Informatics Specialist', 'Clinical Data Manager', 'Biomedical Engineer'],
    tags: ['Medical', 'Impact', 'Research']
  },
  {
    id: 'government',
    name: 'Government & Public Services',
    iconName: 'Shield',
    shortDescription: 'Civil services, public policy research, administrative logistics, and national e-governance.',
    careerCount: 15,
    growthRate: '+8% YoY',
    sampleRoles: ['Public Policy Analyst', 'Administrative Officer', 'E-Governance Manager'],
    tags: ['Stability', 'Public Good', 'Policy']
  },
  {
    id: 'engineering',
    name: 'Engineering & Manufacturing',
    iconName: 'Wrench',
    shortDescription: 'Mechanical systems, robotics, industrial automation, and smart factory operations.',
    careerCount: 22,
    growthRate: '+12% YoY',
    sampleRoles: ['Robotics Engineer', 'Process Specialist', 'CAD Designer'],
    tags: ['Industry 4.0', 'Hardware', 'Core']
  },
  {
    id: 'automotive-ev',
    name: 'Automotive & EV',
    iconName: 'Zap',
    shortDescription: 'Explore careers in EV powertrain systems, battery technology, and autonomous mobility.',
    careerCount: 14,
    growthRate: '+31% YoY',
    sampleRoles: ['Battery Systems Engineer', 'EV Powertrain Architect', 'Autonomous Systems Dev'],
    tags: ['CleanTech', 'Mobility', 'Emerging']
  },
  {
    id: 'aerospace-defence',
    name: 'Aerospace & Defence',
    iconName: 'Plane',
    shortDescription: 'Satellite communications, defense electronics, avionics, and space exploration technologies.',
    careerCount: 11,
    growthRate: '+15% YoY',
    sampleRoles: ['Avionics Specialist', 'Satellite Operations Analyst', 'Aerospace Systems Engineer'],
    tags: ['Defense', 'Space', 'Specialized']
  },
  {
    id: 'science-research',
    name: 'Science & Research',
    iconName: 'Microscope',
    shortDescription: 'Materials science, quantum computing research, physics instrumentation, and applied labs.',
    careerCount: 13,
    growthRate: '+11% YoY',
    sampleRoles: ['Research Scientist', 'Quantum Lab Associate', 'Materials Analyst'],
    tags: ['R&D', 'Innovation', 'Academia']
  },
  {
    id: 'business-consulting',
    name: 'Business & Consulting',
    iconName: 'Briefcase',
    shortDescription: 'Corporate strategy, management consulting, business analytics, and operational audit.',
    careerCount: 18,
    growthRate: '+13% YoY',
    sampleRoles: ['Management Consultant', 'Strategy Associate', 'Operations Lead'],
    tags: ['Strategy', 'Leadership', 'Consulting']
  },
  {
    id: 'design-creative',
    name: 'Design & Creative Arts',
    iconName: 'Palette',
    shortDescription: 'UI/UX design, digital product design, motion graphics, and interactive spatial design.',
    careerCount: 17,
    growthRate: '+16% YoY',
    sampleRoles: ['Product Designer', 'UI/UX Architect', 'Brand Identity Lead'],
    tags: ['Creative', 'Visual', 'User Experience']
  },
  {
    id: 'education-edtech',
    name: 'Education & EdTech',
    iconName: 'GraduationCap',
    shortDescription: 'Instructional design, learning analytics, educational technology platforms, and pedagogy.',
    careerCount: 12,
    growthRate: '+15% YoY',
    sampleRoles: ['Learning Experience Designer', 'Curriculum Architect', 'EdTech Product Manager'],
    tags: ['Education', 'EdTech', 'Social Impact']
  },
  {
    id: 'law-legal',
    name: 'Law & Legal Services',
    iconName: 'Scale',
    shortDescription: 'Corporate compliance, intellectual property, cyber law, and commercial contracts advisory.',
    careerCount: 10,
    growthRate: '+9% YoY',
    sampleRoles: ['Cyber Law Associate', 'Corporate Compliance Analyst', 'IP Specialist'],
    tags: ['Legal', 'Cyber Law', 'Compliance']
  },
  {
    id: 'agriculture-agritech',
    name: 'Agriculture & AgriTech',
    iconName: 'Sprout',
    shortDescription: 'Precision farming, drone analytics, climate-resilient agriculture, and supply cold chains.',
    careerCount: 12,
    growthRate: '+22% YoY',
    sampleRoles: ['AgriTech Data Specialist', 'Precision Agriculture Engineer', 'Crop Analytics Lead'],
    tags: ['AgriTech', 'Sustainability', 'Green']
  },
  {
    id: 'logistics-supply',
    name: 'Logistics & Supply Chain',
    iconName: 'Truck',
    shortDescription: 'Global freight logistics, predictive supply planning, warehouse automation, and routing.',
    careerCount: 15,
    growthRate: '+14% YoY',
    sampleRoles: ['Supply Chain Modeler', 'Logistics Operations Lead', 'Fulfillment Architect'],
    tags: ['Global Trade', 'Operations', 'Automation']
  },
  {
    id: 'hospitality-tourism',
    name: 'Hospitality & Tourism',
    iconName: 'Coffee',
    shortDescription: 'Luxury travel management, international hotel operations, event curation, and eco-tourism.',
    careerCount: 11,
    growthRate: '+10% YoY',
    sampleRoles: ['Hospitality Operations Manager', 'Tourism Experience Curator', 'Revenue Manager'],
    tags: ['Service', 'Travel', 'Global']
  },
  {
    id: 'retail-ecommerce',
    name: 'Retail & E-Commerce',
    iconName: 'ShoppingBag',
    shortDescription: 'Omnichannel merchandising, customer retention analytics, marketplace growth, and pricing.',
    careerCount: 16,
    growthRate: '+20% YoY',
    sampleRoles: ['E-Commerce Growth Specialist', 'Merchandising Analyst', 'Category Lead'],
    tags: ['Consumer', 'Growth', 'D2C']
  },
  {
    id: 'energy-sustainability',
    name: 'Energy & Sustainability',
    iconName: 'Sun',
    shortDescription: 'Solar power microgrids, renewable energy forecasting, carbon audit, and ESG reporting.',
    careerCount: 14,
    growthRate: '+27% YoY',
    sampleRoles: ['Renewable Energy Analyst', 'ESG Compliance Specialist', 'Smart Grid Engineer'],
    tags: ['ESG', 'Renewables', 'Climate']
  },
  {
    id: 'media-journalism',
    name: 'Media & Journalism',
    iconName: 'Tv',
    shortDescription: 'Digital journalism, podcast production, multi-platform storytelling, and data journalism.',
    careerCount: 12,
    growthRate: '+11% YoY',
    sampleRoles: ['Data Journalist', 'Digital Content Strategist', 'Broadcast Producer'],
    tags: ['Content', 'Broadcast', 'Storytelling']
  },
];

export const SAMPLE_STUDENTS: StudentProfile[] = [
  {
    id: 'STU-001',
    name: 'Aarav Sharma',
    email: 'aarav.sharma@campus.edu',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80',
    degree: 'B.Tech in Computer Science',
    specialization: 'Data & Applied Computing',
    university: 'National Institute of Technology (NIT)',
    graduationYear: 2026,
    gpa: '8.4 / 10.0',
    careerTwinScore: 82,
    readinessScore: 76,
    readinessStatus: 'Nearly Ready',
    targetCareerId: 'career-data-analyst',
    targetCareerTitle: 'Data Analyst',
    factors: {
      academic: 85,
      skills: 78,
      interests: 90,
      aptitude: 82,
      personality: 80,
      projects: 75,
    },
    currentSkills: [
      { name: 'Python', level: 60, category: 'Technical' },
      { name: 'SQL', level: 45, category: 'Technical' },
      { name: 'Statistics', level: 70, category: 'Analytical' },
      { name: 'Power BI', level: 30, category: 'Technical' },
      { name: 'Data Visualization', level: 50, category: 'Technical' },
      { name: 'Problem Solving', level: 82, category: 'Analytical' },
      { name: 'Communication', level: 75, category: 'Soft Skills' },
    ],
    interests: ['Data Analytics', 'Business Intelligence', 'FinTech', 'Machine Learning'],
    reassessmentDeltas: [
      { skill: 'SQL & Database Querying', before: 45, after: 76, delta: 31, metricType: 'Technical' },
      { skill: 'Python Data Wrangling', before: 60, after: 82, delta: 22, metricType: 'Technical' },
      { skill: 'Quantitative Aptitude', before: 70, after: 85, delta: 15, metricType: 'Aptitude' },
      { skill: 'Technical Communication', before: 65, after: 78, delta: 13, metricType: 'Communication' },
      { skill: 'Capstone Project Execution', before: 50, after: 75, delta: 25, metricType: 'Projects' },
    ]
  },
  {
    id: 'STU-002',
    name: 'Priya Nair',
    email: 'priya.nair@campus.edu',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=256&q=80',
    degree: 'B.Tech in Electrical & Electronics',
    specialization: 'Automotive & Embedded Systems',
    university: 'Vellore Institute of Technology (VIT)',
    graduationYear: 2026,
    gpa: '8.8 / 10.0',
    careerTwinScore: 86,
    readinessScore: 81,
    readinessStatus: 'Career Ready',
    targetCareerId: 'career-ev-engineer',
    targetCareerTitle: 'EV Powertrain & Battery Systems Engineer',
    factors: {
      academic: 88,
      skills: 82,
      interests: 92,
      aptitude: 85,
      personality: 84,
      projects: 80,
    },
    currentSkills: [
      { name: 'MATLAB / Simulink', level: 78, category: 'Technical' },
      { name: 'Battery Management Systems', level: 65, category: 'Core' },
      { name: 'Embedded C', level: 72, category: 'Technical' },
      { name: 'Thermal Modeling', level: 55, category: 'Core' },
      { name: 'Analytical Logic', level: 86, category: 'Analytical' },
    ],
    interests: ['Electric Vehicles', 'Clean Energy Storage', 'Autonomous Driving', 'Robotics'],
    reassessmentDeltas: [
      { skill: 'Battery Chemistry Simulation', before: 48, after: 79, delta: 31, metricType: 'Technical' },
      { skill: 'Simulink Motor Control', before: 60, after: 84, delta: 24, metricType: 'Technical' },
      { skill: 'Core Circuit Aptitude', before: 74, after: 88, delta: 14, metricType: 'Aptitude' },
    ]
  },
  {
    id: 'STU-003',
    name: 'Rohan Verma',
    email: 'rohan.verma@campus.edu',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&q=80',
    degree: 'B.Com (Hons) in Financial Analysis',
    specialization: 'Investment Banking & Corporate Finance',
    university: 'Delhi University (SRCC)',
    graduationYear: 2026,
    gpa: '8.9 / 10.0',
    careerTwinScore: 84,
    readinessScore: 78,
    readinessStatus: 'Nearly Ready',
    targetCareerId: 'career-fin-analyst',
    targetCareerTitle: 'Financial Valuation Analyst',
    factors: {
      academic: 89,
      skills: 76,
      interests: 88,
      aptitude: 86,
      personality: 82,
      projects: 72,
    },
    currentSkills: [
      { name: 'Financial Modeling (Excel)', level: 80, category: 'Technical' },
      { name: 'DCF & Valuation', level: 68, category: 'Core' },
      { name: 'Corporate Accounting', level: 85, category: 'Core' },
      { name: 'Python for Finance', level: 40, category: 'Technical' },
      { name: 'Commercial Awareness', level: 88, category: 'Domain' },
    ],
    interests: ['M&A Advisory', 'Private Equity', 'FinTech Analytics', 'Global Markets'],
    reassessmentDeltas: [
      { skill: 'LBO & M&A Modeling', before: 52, after: 81, delta: 29, metricType: 'Technical' },
      { skill: 'Python Portfolio Optimization', before: 35, after: 70, delta: 35, metricType: 'Technical' },
    ]
  }
];

export const CAREER_RECOMMENDATIONS_DATA: CareerRecommendation[] = [
  {
    id: 'career-data-analyst',
    title: 'Data Analyst',
    sector: 'IT & Data Science',
    sectorId: 'data-ai',
    matchPercentage: 87,
    salaryRange: '₹6.5L - ₹12.5L / year',
    demandLevel: 'Very High',
    description: 'Transform raw enterprise telemetry, user records, and financial numbers into actionable visual dashboards and strategic insights.',
    matchReasons: [
      'Strong analytical and statistical reasoning (82% aptitude test)',
      'Working programming foundation in Python and data manipulation',
      'High alignment with interests in business metrics and data modeling',
      'Relevant project experience in student performance analysis'
    ],
    whyRecommended: {
      academicMatch: 'Your Computer Science coursework in Database Systems and Applied Probability provides 85% core academic foundation.',
      skillsMatch: 'Demonstrated 60% proficiency in Python scripting, with an immediate 35-point addressable gap in advanced SQL querying.',
      aptitudeMatch: 'Ranked in the top 15th percentile for logical deduplication and pattern recognition.',
      industryOutlook: 'India and global markets project 11.5 million data analytics and engineering openings over the next 3 years.'
    },
    requiredSkills: [
      { name: 'SQL', requiredLevel: 80, priority: 'HIGH' },
      { name: 'Python', requiredLevel: 75, priority: 'MEDIUM' },
      { name: 'Statistics', requiredLevel: 80, priority: 'LOW' },
      { name: 'Power BI', requiredLevel: 70, priority: 'HIGH' },
      { name: 'Data Storytelling', requiredLevel: 75, priority: 'MEDIUM' }
    ]
  },
  {
    id: 'career-bi-developer',
    title: 'Business Intelligence Developer',
    sector: 'IT & Data Science',
    sectorId: 'data-ai',
    matchPercentage: 82,
    salaryRange: '₹7.0L - ₹14.0L / year',
    demandLevel: 'High',
    description: 'Architect automated ETL data warehouses, design enterprise semantic models, and deploy executive dashboards.',
    matchReasons: [
      'Strong grasp of business workflows and database relational logic',
      'Proficiency in translating complex business questions into visual KPIs',
      'Interest in scalable reporting architectures'
    ],
    whyRecommended: {
      academicMatch: 'Relational database management coursework matches enterprise BI data warehousing standards.',
      skillsMatch: 'Needs additional practice in star-schema modeling and DAX formulas in Power BI.',
      aptitudeMatch: 'Excellent spatial and interface presentation skills.',
      industryOutlook: 'Consistent demand across banking, e-commerce, and logistics corporate headquarters.'
    },
    requiredSkills: [
      { name: 'SQL & Data Warehousing', requiredLevel: 85, priority: 'HIGH' },
      { name: 'Power BI / Tableau', requiredLevel: 80, priority: 'HIGH' },
      { name: 'ETL Pipelines', requiredLevel: 65, priority: 'MEDIUM' }
    ]
  },
  {
    id: 'career-fin-analyst',
    title: 'Financial Quantitative Analyst',
    sector: 'Banking & Finance',
    sectorId: 'banking-finance',
    matchPercentage: 78,
    salaryRange: '₹8.0L - ₹16.0L / year',
    demandLevel: 'High',
    description: 'Build algorithmic pricing algorithms, evaluate asset risk factors, and conduct computational portfolio stress-testing.',
    matchReasons: [
      'High quantitative scores in statistical probability',
      'Solid programming capability to automate financial modeling',
      'Interest in capital markets and fintech innovations'
    ],
    whyRecommended: {
      academicMatch: 'Strong mathematical aptitude aligns with quantitative trading and risk division standards.',
      skillsMatch: 'Requires expanding familiarity with financial statements, DCF models, and Bloomberg/Yahoo finance APIs.',
      aptitudeMatch: 'Quick numeric calculations under time pressure.',
      industryOutlook: 'Rapidly growing FinTech hubs in Bengaluru, Mumbai, and Hyderabad.'
    },
    requiredSkills: [
      { name: 'Financial Modeling', requiredLevel: 75, priority: 'HIGH' },
      { name: 'Python for Finance', requiredLevel: 70, priority: 'MEDIUM' },
      { name: 'Advanced Excel', requiredLevel: 85, priority: 'HIGH' }
    ]
  },
  {
    id: 'career-ai-ml-engineer',
    title: 'Junior Machine Learning Engineer',
    sector: 'IT & Software',
    sectorId: 'it-software',
    matchPercentage: 75,
    salaryRange: '₹9.0L - ₹18.0L / year',
    demandLevel: 'Very High',
    description: 'Train, fine-tune, and deploy supervised machine learning models, neural classifiers, and predictive APIs.',
    matchReasons: [
      'Foundational Python coding capabilities',
      'Solid mathematical understanding of linear algebra and gradients',
      'Strong passion for artificial intelligence technologies'
    ],
    whyRecommended: {
      academicMatch: 'Computer science major provides the ideal base for algorithmic machine learning.',
      skillsMatch: 'Gap in deep learning frameworks (PyTorch/TensorFlow) and containerized model deployment (Docker).',
      aptitudeMatch: 'High abstract reasoning ability.',
      industryOutlook: 'Highest compensation growth sector across global tech ecosystems.'
    },
    requiredSkills: [
      { name: 'Machine Learning Algorithms', requiredLevel: 80, priority: 'HIGH' },
      { name: 'PyTorch / Scikit-Learn', requiredLevel: 75, priority: 'HIGH' },
      { name: 'Docker & API Deployment', requiredLevel: 65, priority: 'MEDIUM' }
    ]
  }
];

export const SKILL_GAPS_DATA: SkillGapItem[] = [
  {
    id: 'sg-sql',
    skill: 'SQL & Database Querying',
    current: 45,
    required: 80,
    gap: 35,
    priority: 'HIGH',
    status: 'Weak',
    explanation: 'Basic SELECT and WHERE queries are solid, but advanced multi-table joins, subqueries, and window functions (ROW_NUMBER, DENSE_RANK) are missing.',
    recommendedAction: 'Complete Week 1 & 2 Roadmap SQL challenges on HackerRank.'
  },
  {
    id: 'sg-python',
    skill: 'Python (Pandas & NumPy)',
    current: 60,
    required: 75,
    gap: 15,
    priority: 'MEDIUM',
    status: 'Weak',
    explanation: 'General Python syntax is familiar. Need hands-on experience handling missing values, pivoting, and grouping messy datasets.',
    recommendedAction: 'Build an end-to-end data cleaning notebook on Kaggle.'
  },
  {
    id: 'sg-powerbi',
    skill: 'Power BI / Tableau Dashboarding',
    current: 30,
    required: 70,
    gap: 40,
    priority: 'HIGH',
    status: 'Missing',
    explanation: 'Limited exposure to interactive drill-through visual dashboards, calculated DAX columns, and dashboard publishing.',
    recommendedAction: 'Follow the Week 4 guided dashboard build module.'
  },
  {
    id: 'sg-stats',
    skill: 'Applied Statistics & Probability',
    current: 70,
    required: 80,
    gap: 10,
    priority: 'LOW',
    status: 'Met',
    explanation: 'Strong conceptual grasp of mean, median, standard deviation, and normal distributions. Minor review of hypothesis testing (p-values) required.',
    recommendedAction: 'Review statistical significance testing cheat-sheet.'
  },
  {
    id: 'sg-comm',
    skill: 'Data Storytelling & Communication',
    current: 75,
    required: 80,
    gap: 5,
    priority: 'LOW',
    status: 'Met',
    explanation: 'Well-articulated presentation style. Focus on explaining technical numbers to non-technical business stakeholders.',
    recommendedAction: 'Record a 3-minute executive video walkthrough of your project.'
  },
  {
    id: 'sg-etl',
    skill: 'Data Warehousing & ETL Basics',
    current: 25,
    required: 60,
    gap: 35,
    priority: 'MEDIUM',
    status: 'Missing',
    explanation: 'Understanding of dimension tables, fact tables, and scheduled pipeline batch jobs.',
    recommendedAction: 'Study star schema principles and build a sample warehouse staging pipeline.'
  }
];

export const ROADMAP_WEEKS_DATA: RoadmapWeek[] = [
  {
    weekNumber: 1,
    title: 'Week 1: SQL Fundamentals & Relational Modeling',
    theme: 'Core Querying Mastery',
    tasks: [
      { id: 'w1-t1', type: 'Learning', title: 'Master SELECT, WHERE, GROUP BY, HAVING, and Aggregations', duration: '2.5 hrs', completed: true },
      { id: 'w1-t2', type: 'Practice', title: 'Solve 15 relational query exercises on LeetCode SQL 50', duration: '3.0 hrs', completed: true },
      { id: 'w1-t3', type: 'Assessment', title: 'Take SQL Diagnostics Quiz 01 (Score: 88%)', duration: '30 mins', completed: true },
      { id: 'w1-t4', type: 'Project', title: 'Design an E-Commerce relational database schema in PostgreSQL', duration: '2.0 hrs', completed: true }
    ]
  },
  {
    weekNumber: 2,
    title: 'Week 2: Advanced SQL & Complex Window Functions',
    theme: 'Enterprise Analytical Queries',
    tasks: [
      { id: 'w2-t1', type: 'Learning', title: 'Study Window Functions: OVER, PARTITION BY, RANK, LEAD/LAG', duration: '3.0 hrs', completed: true },
      { id: 'w2-t2', type: 'Practice', title: 'Implement Running Totals and Month-over-Month Growth Queries', duration: '2.5 hrs', completed: true },
      { id: 'w2-t3', type: 'Assessment', title: 'Complete Mid-Level SQL Benchmark Exam', duration: '45 mins', completed: false },
      { id: 'w2-t4', type: 'Project', title: 'Customer Cohort Retention query notebook in SQLite', duration: '2.0 hrs', completed: false }
    ]
  },
  {
    weekNumber: 3,
    title: 'Week 3: Applied Statistics & Probability in Python',
    theme: 'Quantitative Insight Discovery',
    tasks: [
      { id: 'w3-t1', type: 'Learning', title: 'Distributions, Z-scores, Central Limit Theorem, Hypothesis Testing', duration: '2.5 hrs', completed: true },
      { id: 'w3-t2', type: 'Practice', title: 'Perform A/B Test validation on simulated website conversion rates', duration: '2.0 hrs', completed: false },
      { id: 'w3-t3', type: 'Assessment', title: 'Statistics for Analysts Diagnostic Quiz', duration: '30 mins', completed: false }
    ]
  },
  {
    weekNumber: 4,
    title: 'Week 4: Power BI & Executive Visual Dashboarding',
    theme: 'Business Intelligence & DAX',
    tasks: [
      { id: 'w4-t1', type: 'Learning', title: 'Power BI Architecture: Power Query ETL, Data Modeling, DAX measures', duration: '3.5 hrs', completed: false },
      { id: 'w4-t2', type: 'Practice', title: 'Build visual KPIs: Gauge meters, Drill-down hierarchies, and Slicers', duration: '3.0 hrs', completed: false },
      { id: 'w4-t3', type: 'Project', title: 'Deliver interactive Executive Sales Performance Dashboard', duration: '4.0 hrs', completed: false }
    ]
  },
  {
    weekNumber: 5,
    title: 'Week 5: Python Data Wrangling (Pandas & Seaborn)',
    theme: 'Exploratory Data Analysis (EDA)',
    tasks: [
      { id: 'w5-t1', type: 'Learning', title: 'Clean real-world missing data, handle outliers, and datetime indices', duration: '3.0 hrs', completed: false },
      { id: 'w5-t2', type: 'Practice', title: 'Correlate multivariable features using heatmaps and scatter matrices', duration: '2.5 hrs', completed: false },
      { id: 'w5-t3', type: 'Assessment', title: 'Python Pandas Coding Skills Challenge', duration: '45 mins', completed: false }
    ]
  },
  {
    weekNumber: 6,
    title: 'Week 6: End-to-End Capstone Project & Portfolio',
    theme: 'Job-Ready Portfolio Deployment',
    tasks: [
      { id: 'w6-t1', type: 'Project', title: 'Complete "Student Performance Analytics" end-to-end report', duration: '6.0 hrs', completed: false },
      { id: 'w6-t2', type: 'Practice', title: 'Publish GitHub repository with clean README and live dashboard links', duration: '2.0 hrs', completed: false },
      { id: 'w6-t3', type: 'Assessment', title: 'Final Career Readiness Verification Assessment', duration: '60 mins', completed: false }
    ]
  }
];

export const PROJECTS_DATA: ProjectRecommendation[] = [
  {
    id: 'proj-01',
    projectCode: 'PROJECT 01',
    title: 'Student Performance & Dropout Risk Analytics',
    difficulty: 'Intermediate',
    skills: ['Python', 'Pandas', 'Data Visualization', 'Statistical Analysis'],
    careerValue: 'HIGH',
    estimatedHours: '8-10 Hours',
    description: 'Analyze multi-semester academic records, attendance logs, and socio-economic variables to discover key indicators correlated with student dropouts.',
    deliverables: [
      'Interactive Jupyter Notebook with cleaned data pipeline',
      'Multivariate correlation heatmaps of GPA vs attendance',
      'Actionable recommendations memo for institutional advisors'
    ],
    completed: false
  },
  {
    id: 'proj-02',
    projectCode: 'PROJECT 02',
    title: 'E-Commerce Retail Customer Segmentation (RFM Analysis)',
    difficulty: 'Intermediate',
    skills: ['SQL', 'Recency-Frequency-Monetary Model', 'Power BI'],
    careerValue: 'VERY HIGH',
    estimatedHours: '10-12 Hours',
    description: 'Group 500,000 transaction records into Champions, Loyalists, Potential Churners, and Lost Customers using RFM percentile scoring.',
    deliverables: [
      'SQL queries generating dynamic customer percentile ranks',
      'Power BI visual dashboard with drill-through customer lists',
      'Targeted email marketing strategy recommendations'
    ],
    completed: true
  },
  {
    id: 'proj-03',
    projectCode: 'PROJECT 03',
    title: 'Financial Loan Default Risk Modeling & Dashboard',
    difficulty: 'Advanced',
    skills: ['Python', 'Scikit-Learn', 'Feature Engineering', 'Tableau'],
    careerValue: 'CRITICAL',
    estimatedHours: '14-16 Hours',
    description: 'Build a predictive risk model scoring borrower creditworthiness, quantifying expected credit loss, and displaying risk curves to bank underwriting teams.',
    deliverables: [
      'Trained Logistic Regression & Random Forest baseline models',
      'Precision-Recall optimization curve balancing false positives',
      'Underwriter risk tier classification interface'
    ],
    completed: false
  },
  {
    id: 'proj-04',
    projectCode: 'PROJECT 04',
    title: 'Real-Time Air Quality & Weather Telemetry Visualizer',
    difficulty: 'Beginner',
    skills: ['Python', 'REST APIs', 'Plotly', 'Streamlit'],
    careerValue: 'HIGH',
    estimatedHours: '5-6 Hours',
    description: 'Fetch live open data from public IoT weather stations across 10 metropolitan cities and plot hourly air quality index (AQI) trends.',
    deliverables: [
      'Python script fetching and parsing REST JSON payloads',
      'Real-time Streamlit web app deployed with auto-refresh',
      'Public GitHub repository with documentation'
    ],
    completed: false
  }
];

export const ASSESSMENT_QUESTIONS_DATA: AssessmentQuestion[] = [
  {
    id: 1,
    question: 'In SQL, which clause is specifically used to filter the groups of rows returned by a GROUP BY clause based on aggregate calculations?',
    category: 'SQL & Data',
    options: ['WHERE', 'HAVING', 'FILTER', 'ORDER BY'],
    correctOptionIndex: 1,
    explanation: 'HAVING filters aggregated groups after the GROUP BY operation, while WHERE filters individual rows before grouping.'
  },
  {
    id: 2,
    question: 'You are analyzing monthly customer sign-ups. What SQL window function allows you to retrieve the previous month value on the current row without an expensive self-join?',
    category: 'SQL & Data',
    options: ['LEAD()', 'LAG()', 'PREV()', 'OFFSET()'],
    correctOptionIndex: 1,
    explanation: 'LAG() accesses data from a previous row in the partition at a specified physical offset.'
  },
  {
    id: 3,
    question: 'In statistical analysis, if a dataset has an extreme positive skew (long right tail), which metric of central tendency is least distorted by the outliers?',
    category: 'Analytical & Aptitude',
    options: ['Arithmetic Mean', 'Median', 'Mode', 'Variance'],
    correctOptionIndex: 1,
    explanation: 'The median is a robust statistic resistant to extreme tail outliers, whereas the mean is pulled heavily in the direction of the skew.'
  },
  {
    id: 4,
    question: 'In Python Pandas, what is the most efficient vector method to calculate summary statistics (count, mean, std, percentiles) for all numeric columns in a DataFrame `df`?',
    category: 'Python & Logic',
    options: ['df.info()', 'df.summary()', 'df.describe()', 'df.stats()'],
    correctOptionIndex: 2,
    explanation: 'df.describe() returns a quick statistical summary including count, mean, std, min, 25%, 50%, 75%, and max.'
  },
  {
    id: 5,
    question: 'When presenting data insights to the Chief Marketing Officer who has only 5 minutes, what is the best opening approach?',
    category: 'Business & Communication',
    options: [
      'Show your full 20-slide code methodology first',
      'Lead with the primary business bottom-line takeaway and recommended decision',
      'Explain the mathematical assumptions of your statistical formula',
      'Ask the CMO to read through raw data tables'
    ],
    correctOptionIndex: 1,
    explanation: 'Executive communication adheres to the Pyramid Principle: lead with the core finding and recommendation, followed by supporting evidence.'
  },
  {
    id: 6,
    question: 'A retail client reports that sales revenue grew by 15% this quarter, but total units sold declined by 5%. What is the most plausible primary driver?',
    category: 'Analytical & Aptitude',
    options: [
      'Average selling price per unit increased significantly',
      'Shipping costs declined',
      'Customer return rates doubled',
      'Inventory was completely depleted'
    ],
    correctOptionIndex: 0,
    explanation: 'Revenue = Units Sold × Price. If volume drops 5% but total revenue increases 15%, the average price per unit must have increased by ~21%.'
  }
];

export const JOB_MATCHES_DATA: JobMatch[] = [
  {
    id: 'job-01',
    title: 'Junior Data Analyst',
    company: 'FinTech Velocity India',
    sector: 'Banking & Finance',
    location: 'Hyderabad (Hybrid)',
    salary: '₹7.5L - ₹9.5L / year',
    matchPercentage: 89,
    skillsMatchedCount: 8,
    totalSkillsCount: 10,
    readinessLabel: 'Career Ready',
    missingSkill: 'Advanced Window Functions',
    postedTime: '2 days ago',
    type: 'Full-time'
  },
  {
    id: 'job-02',
    title: 'Business Intelligence Associate',
    company: 'CloudNova Systems',
    sector: 'IT & Software',
    location: 'Bengaluru (On-site)',
    salary: '₹8.0L - ₹10.5L / year',
    matchPercentage: 84,
    skillsMatchedCount: 7,
    totalSkillsCount: 9,
    readinessLabel: 'Nearly Ready',
    missingSkill: 'Power BI DAX Formulas',
    postedTime: 'Just now',
    type: 'Full-time'
  },
  {
    id: 'job-03',
    title: 'Graduate Data & Analytics Trainee',
    company: 'Global Retail Logistics Corp',
    sector: 'Retail & E-Commerce',
    location: 'Remote (India)',
    salary: '₹6.0L - ₹7.8L / year',
    matchPercentage: 92,
    skillsMatchedCount: 9,
    totalSkillsCount: 10,
    readinessLabel: 'Career Ready',
    missingSkill: 'None (Direct Fit)',
    postedTime: '3 days ago',
    type: 'Graduate Trainee'
  },
  {
    id: 'job-04',
    title: 'Data Operations & Visualization Intern',
    company: 'HealthVibe HealthTech Labs',
    sector: 'Healthcare & Life Sciences',
    location: 'Pune / Mumbai (Hybrid)',
    salary: '₹35,000 / month Stipend',
    matchPercentage: 88,
    skillsMatchedCount: 8,
    totalSkillsCount: 9,
    readinessLabel: 'Career Ready',
    missingSkill: 'Healthcare Terminology',
    postedTime: '1 week ago',
    type: 'Internship'
  },
  {
    id: 'job-05',
    title: 'Junior Quantitative Research Analyst',
    company: 'Apex Capital Management',
    sector: 'Banking & Finance',
    location: 'Mumbai (BKC)',
    salary: '₹10.0L - ₹14.0L / year',
    matchPercentage: 78,
    skillsMatchedCount: 6,
    totalSkillsCount: 9,
    readinessLabel: 'Nearly Ready',
    missingSkill: 'Financial Statement Modeling',
    postedTime: '4 days ago',
    type: 'Full-time'
  }
];
