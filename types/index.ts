export type DifficultyLevel = "Beginner" | "Intermediate" | "Advanced";

export type YearLevel = 1 | 2 | 3 | 4;

export interface SpecializationTrack {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  iconName: string;
  category: "Full-Stack" | "Cloud & DevOps" | "Cybersecurity" | "Data & AI" | "Systems & Networks";
  difficulty: DifficultyLevel;
  estimatedHours: number;
  featured: boolean;
  skills: string[];
  moduleCount: number;
  color: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonTopic {
  id: string;
  title: string;
  duration: string;
  summary: string;
  contentMarkdown: string;
  codeSnippet?: string;
}

export interface SubjectModule {
  id: string;
  title: string;
  duration: string;
  topicsCount: number;
  completed?: boolean;
  description?: string;
  lessons?: LessonTopic[];
  quiz?: QuizQuestion[];
}

export interface BSITSubject {
  id: string;
  code: string;
  title: string;
  description: string;
  yearLevel: YearLevel;
  semester: 1 | 2;
  units: number;
  prerequisites: string[];
  tags: string[];
  modules: SubjectModule[];
  careerRelevance?: string;
}

export interface LearningResource {
  id: string;
  title: string;
  description: string;
  type: "Documentation" | "Interactive Lab" | "Video Course" | "Open Source Project" | "Cheat Sheet";
  url: string;
  category: string;
  isPopular?: boolean;
  author: string;
}

export interface RoadmapNode {
  id: string;
  title: string;
  description: string;
  status: "completed" | "in-progress" | "locked";
  subtopics: string[];
  subjectCode?: string;
}

export interface RoadmapLevel {
  level: number;
  title: string;
  description: string;
  nodes: RoadmapNode[];
}
