export type StudentLevel = 'beginner' | 'intermediate' | 'advanced';

export enum Role {
  USER = 'user',
  MODEL = 'model'
}

export interface Message {
  id: string;
  role: Role;
  content: string;
  isStreaming?: boolean;
  timestamp: number;
  attachments?: Attachment[];
}

export interface Attachment {
  name: string;
  mimeType: string;
  data: string; // Base64 string
}

export interface ChatState {
  messages: Message[];
  isLoading: boolean;
  error: string | null;
}

export enum AppView {
  LECTURE_HALL = 'lecture-hall',
  EXAM_CENTER = 'exam-center',
  ADMIN_HUB = 'admin-hub',
  RESOURCE = 'resource',
  VISUALIZER = 'visualizer',
  LIVE_SEMINAR = 'live-seminar'
}

export interface Resource {
  id: string;
  name: string;
  type: 'folder' | 'file';
  parentId: string | null;
  content?: string; // Base64 for files
  mimeType?: string;
  createdAt: number;
}

export interface ChatSession {
  id: string;
  title: string;
  view: AppView;
  messages: Message[];
  lastModified: number;
}

// ─── Long-term Memory Types ──────────────────────────────────────────────────

export interface StudentProfile {
  id: string;
  topicsAsked: TopicEntry[];
  mistakesMade: MistakeEntry[];
  skillLevels: Record<string, number>; // topic → 1-5 proficiency
  totalInteractions: number;
  lastActive: number;
  strengths: string[];
  weaknesses: string[];
}

export interface TopicEntry {
  topic: string;
  timestamp: number;
  depth: 'basic' | 'intermediate' | 'advanced';
}

export interface MistakeEntry {
  topic: string;
  description: string;
  timestamp: number;
  corrected: boolean;
}

// ─── Rubric Grading Types ────────────────────────────────────────────────────

export interface RubricDimension {
  name: string;
  maxScore: number;
  score: number;
  feedback: string;
}

export interface GradingResult {
  dimensions: RubricDimension[];
  totalScore: number;
  maxTotalScore: number;
  overallFeedback: string;
  suggestions: string[];
}