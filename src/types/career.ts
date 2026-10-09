export type ReadinessStatus = 'Needs Improvement' | 'Nearly Ready' | 'Career Ready';

export interface SkillItem {
  name: string;
  level: number; // 0 - 100
  category: 'Technical' | 'Analytical' | 'Core' | 'Soft Skills' | 'Domain';
}

export interface StudentProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  degree: string;
  specialization: string;
  university: string;
  graduationYear: number;
  gpa: string;
  careerTwinScore: number; // 0 - 100
  readinessScore: number; // 0 - 100
  readinessStatus: ReadinessStatus;
  targetCareerId: string;
  targetCareerTitle: string;
  factors: {
    academic: number;
    skills: number;
    interests: number;
    aptitude: number;
    personality: number;
    projects: number;
  };
  currentSkills: SkillItem[];
  interests: string[];
  reassessmentDeltas: {
    skill: string;
    before: number;
    after: number;
    delta: number;
    metricType: 'Technical' | 'Aptitude' | 'Communication' | 'Projects';
  }[];
}

export interface CareerRecommendation {
  id: string;
  title: string;
  sector: string;
  sectorId: string;
  matchPercentage: number;
  salaryRange: string;
  demandLevel: 'High' | 'Very High' | 'Growing' | 'Moderate';
  description: string;
  matchReasons: string[];
  whyRecommended: {
    academicMatch: string;
    skillsMatch: string;
    aptitudeMatch: string;
    industryOutlook: string;
  };
  requiredSkills: {
    name: string;
    requiredLevel: number;
    priority: 'HIGH' | 'MEDIUM' | 'LOW';
  }[];
}

export interface Sector {
  id: string;
  name: string;
  iconName: string;
  shortDescription: string;
  careerCount: number;
  growthRate: string;
  sampleRoles: string[];
  tags: string[];
}

export interface SkillGapItem {
  id: string;
  skill: string;
  current: number;
  required: number;
  gap: number;
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
  status: 'Met' | 'Weak' | 'Missing';
  explanation: string;
  recommendedAction: string;
}

export interface RoadmapTask {
  id: string;
  type: 'Learning' | 'Practice' | 'Assessment' | 'Project';
  title: string;
  duration: string;
  completed: boolean;
}

export interface RoadmapWeek {
  weekNumber: number;
  title: string;
  theme: string;
  tasks: RoadmapTask[];
}

export interface ProjectRecommendation {
  id: string;
  projectCode: string;
  title: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  skills: string[];
  careerValue: 'HIGH' | 'VERY HIGH' | 'CRITICAL';
  estimatedHours: string;
  description: string;
  deliverables: string[];
  completed: boolean;
}

export interface AssessmentQuestion {
  id: number;
  question: string;
  category: 'Analytical & Aptitude' | 'SQL & Data' | 'Python & Logic' | 'Business & Communication';
  options: string[];
  correctOptionIndex: number;
  explanation: string;
}

export interface JobMatch {
  id: string;
  title: string;
  company: string;
  sector: string;
  location: string;
  salary: string;
  matchPercentage: number;
  skillsMatchedCount: number;
  totalSkillsCount: number;
  readinessLabel: 'Career Ready' | 'Nearly Ready' | 'Improve Skills';
  missingSkill: string;
  postedTime: string;
  type: 'Full-time' | 'Internship' | 'Graduate Trainee';
}
