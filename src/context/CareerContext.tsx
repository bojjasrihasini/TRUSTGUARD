import React, { createContext, useContext, useState } from 'react';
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
import { 
  SAMPLE_STUDENTS, 
  SECTORS_DATA, 
  CAREER_RECOMMENDATIONS_DATA, 
  SKILL_GAPS_DATA, 
  ROADMAP_WEEKS_DATA, 
  PROJECTS_DATA, 
  ASSESSMENT_QUESTIONS_DATA, 
  JOB_MATCHES_DATA 
} from '../data/careerData';

export type CareerTab = 
  | 'dashboard'
  | 'profile'
  | 'assessment'
  | 'career-analysis'
  | 'skill-gap'
  | 'roadmap'
  | 'projects'
  | 'readiness'
  | 'reassessment'
  | 'jobs'
  | 'sectors';

interface CareerContextType {
  activeTab: CareerTab;
  setActiveTab: (tab: CareerTab) => void;
  student: StudentProfile;
  allStudents: StudentProfile[];
  selectStudent: (studentId: string) => void;
  selectedCareer: CareerRecommendation;
  allCareers: CareerRecommendation[];
  selectCareer: (careerId: string) => void;
  sectors: Sector[];
  selectedSector: Sector | null;
  selectSector: (sectorId: string | null) => void;
  skillGaps: SkillGapItem[];
  roadmapWeeks: RoadmapWeek[];
  toggleRoadmapTask: (weekNumber: number, taskId: string) => void;
  projects: ProjectRecommendation[];
  toggleProjectCompleted: (projectId: string) => void;
  assessmentQuestions: AssessmentQuestion[];
  activeQuestionIndex: number;
  setActiveQuestionIndex: (idx: number) => void;
  userAnswers: Record<number, number>;
  recordAssessmentAnswer: (questionId: number, optionIndex: number) => void;
  assessmentSubmitted: boolean;
  submitAssessment: () => void;
  resetAssessment: () => void;
  assessmentScore: number;
  jobs: JobMatch[];
  isMentorOpen: boolean;
  setMentorOpen: (open: boolean) => void;
}

const CareerContext = createContext<CareerContextType | undefined>(undefined);

export const CareerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTab] = useState<CareerTab>('dashboard');
  const [studentId, setStudentId] = useState<string>('STU-001');
  const [selectedCareerId, setSelectedCareerId] = useState<string>('career-data-analyst');
  const [selectedSectorId, setSelectedSectorId] = useState<string | null>(null);
  
  const [roadmapWeeks, setRoadmapWeeks] = useState<RoadmapWeek[]>(ROADMAP_WEEKS_DATA);
  const [projects, setProjects] = useState<ProjectRecommendation[]>(PROJECTS_DATA);
  const [skillGaps, setSkillGaps] = useState<SkillGapItem[]>(SKILL_GAPS_DATA);

  // Assessment State
  const [activeQuestionIndex, setActiveQuestionIndex] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({ 1: 1, 2: 1 });
  const [assessmentSubmitted, setAssessmentSubmitted] = useState<boolean>(false);
  const [assessmentScore, setAssessmentScore] = useState<number>(85);

  // AI Mentor Slideout State
  const [isMentorOpen, setMentorOpen] = useState<boolean>(false);

  const student = SAMPLE_STUDENTS.find(s => s.id === studentId) || SAMPLE_STUDENTS[0];
  const selectedCareer = CAREER_RECOMMENDATIONS_DATA.find(c => c.id === selectedCareerId) || CAREER_RECOMMENDATIONS_DATA[0];
  const selectedSector = SECTORS_DATA.find(s => s.id === selectedSectorId) || null;

  const selectStudent = (id: string) => {
    setStudentId(id);
    const newStudent = SAMPLE_STUDENTS.find(s => s.id === id);
    if (newStudent) {
      setSelectedCareerId(newStudent.targetCareerId);
    }
  };

  const selectCareer = (id: string) => {
    setSelectedCareerId(id);
  };

  const selectSector = (id: string | null) => {
    setSelectedSectorId(id);
  };

  const toggleRoadmapTask = (weekNumber: number, taskId: string) => {
    setRoadmapWeeks(prev => prev.map(w => {
      if (w.weekNumber === weekNumber) {
        return {
          ...w,
          tasks: w.tasks.map(t => t.id === taskId ? { ...t, completed: !t.completed } : t)
        };
      }
      return w;
    }));
  };

  const toggleProjectCompleted = (projectId: string) => {
    setProjects(prev => prev.map(p => {
      if (p.id === projectId) {
        return { ...p, completed: !p.completed };
      }
      return p;
    }));
  };

  const recordAssessmentAnswer = (questionId: number, optionIndex: number) => {
    setUserAnswers(prev => ({ ...prev, [questionId]: optionIndex }));
  };

  const submitAssessment = () => {
    // Calculate score
    let correct = 0;
    ASSESSMENT_QUESTIONS_DATA.forEach(q => {
      if (userAnswers[q.id] === q.correctOptionIndex) {
        correct++;
      }
    });
    const calculated = Math.round((correct / ASSESSMENT_QUESTIONS_DATA.length) * 100);
    setAssessmentScore(calculated > 0 ? calculated : 85);
    setAssessmentSubmitted(true);
  };

  const resetAssessment = () => {
    setUserAnswers({});
    setActiveQuestionIndex(0);
    setAssessmentSubmitted(false);
  };

  return (
    <CareerContext.Provider
      value={{
        activeTab,
        setActiveTab,
        student,
        allStudents: SAMPLE_STUDENTS,
        selectStudent,
        selectedCareer,
        allCareers: CAREER_RECOMMENDATIONS_DATA,
        selectCareer,
        sectors: SECTORS_DATA,
        selectedSector,
        selectSector,
        skillGaps,
        roadmapWeeks,
        toggleRoadmapTask,
        projects,
        toggleProjectCompleted,
        assessmentQuestions: ASSESSMENT_QUESTIONS_DATA,
        activeQuestionIndex,
        setActiveQuestionIndex,
        userAnswers,
        recordAssessmentAnswer,
        assessmentSubmitted,
        submitAssessment,
        resetAssessment,
        assessmentScore,
        jobs: JOB_MATCHES_DATA,
        isMentorOpen,
        setMentorOpen,
      }}
    >
      {children}
    </CareerContext.Provider>
  );
};

export const useCareer = () => {
  const context = useContext(CareerContext);
  if (!context) {
    throw new Error('useCareer must be used within a CareerProvider');
  }
  return context;
};
