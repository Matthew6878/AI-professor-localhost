// ─────────────────────────────────────────────────────────────────────────────
// Long-term Student Memory Service
// Persists a student profile in IndexedDB across sessions so the AI Professor
// can remember past topics, mistakes, strengths, and weaknesses.
// ─────────────────────────────────────────────────────────────────────────────

import { StudentProfile, TopicEntry, MistakeEntry } from '../types';

const DB_NAME = 'AIProf_DB';
const STORE_NAME = 'keyval';
const PROFILE_KEY = 'student_profile';

// ── IndexedDB helpers (reuse same DB as storageService) ──────────────────────

const getDB = (): Promise<IDBDatabase> => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);
    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
  });
};

const dbGet = async <T>(key: string): Promise<T | null> => {
  try {
    const db = await getDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(key);
      req.onerror = () => reject(req.error);
      req.onsuccess = () => resolve(req.result ?? null);
    });
  } catch { return null; }
};

const dbSet = async (key: string, value: any): Promise<void> => {
  try {
    const db = await getDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.put(value, key);
      req.onerror = () => reject(req.error);
      req.onsuccess = () => resolve();
    });
  } catch (e) { console.error('Memory write error', e); }
};

// ── Default empty profile ────────────────────────────────────────────────────

const createDefaultProfile = (): StudentProfile => ({
  id: 'default_student',
  topicsAsked: [],
  mistakesMade: [],
  skillLevels: {},
  totalInteractions: 0,
  lastActive: Date.now(),
  strengths: [],
  weaknesses: [],
});

// ── Public API ───────────────────────────────────────────────────────────────

export const getStudentProfile = async (): Promise<StudentProfile> => {
  const stored = await dbGet<StudentProfile>(PROFILE_KEY);
  return stored ?? createDefaultProfile();
};

export const saveStudentProfile = async (profile: StudentProfile): Promise<void> => {
  await dbSet(PROFILE_KEY, profile);
};

/** Record that the student asked about a topic */
export const recordTopic = async (topic: string, depth: TopicEntry['depth'] = 'intermediate') => {
  const profile = await getStudentProfile();
  profile.topicsAsked.push({ topic, timestamp: Date.now(), depth });
  // Keep last 100 topics to avoid unbounded growth
  if (profile.topicsAsked.length > 100) profile.topicsAsked = profile.topicsAsked.slice(-100);
  profile.totalInteractions += 1;
  profile.lastActive = Date.now();
  await saveStudentProfile(profile);
  return profile;
};

/** Record a mistake the student made */
export const recordMistake = async (topic: string, description: string) => {
  const profile = await getStudentProfile();
  profile.mistakesMade.push({ topic, description, timestamp: Date.now(), corrected: false });
  if (profile.mistakesMade.length > 50) profile.mistakesMade = profile.mistakesMade.slice(-50);

  // Auto-detect weaknesses: if ≥2 mistakes on same topic, flag as weakness
  const topicMistakes = profile.mistakesMade.filter(m => m.topic.toLowerCase() === topic.toLowerCase());
  if (topicMistakes.length >= 2 && !profile.weaknesses.includes(topic)) {
    profile.weaknesses.push(topic);
  }

  await saveStudentProfile(profile);
  return profile;
};

/** Update a skill level for a topic (1–5 scale) */
export const updateSkillLevel = async (topic: string, level: number) => {
  const profile = await getStudentProfile();
  profile.skillLevels[topic] = Math.max(1, Math.min(5, level));

  // Auto-detect strengths: if skill ≥4, mark as strength
  if (level >= 4 && !profile.strengths.includes(topic)) {
    profile.strengths.push(topic);
  }

  await saveStudentProfile(profile);
  return profile;
};

/** Mark a past mistake as corrected */
export const markMistakeCorrected = async (topic: string) => {
  const profile = await getStudentProfile();
  profile.mistakesMade.forEach(m => {
    if (m.topic.toLowerCase() === topic.toLowerCase() && !m.corrected) {
      m.corrected = true;
    }
  });
  await saveStudentProfile(profile);
  return profile;
};

/** Reset student profile (fresh start) */
export const resetStudentProfile = async () => {
  const fresh = createDefaultProfile();
  await saveStudentProfile(fresh);
  return fresh;
};

// ── Memory Context Builder ───────────────────────────────────────────────────
// Converts the student profile into a text block that can be injected into
// the system prompt so the LLM is aware of the student's history.

export const buildMemoryContext = (profile: StudentProfile): string => {
  if (profile.totalInteractions === 0) return '';

  const recentTopics = profile.topicsAsked
    .slice(-10)
    .map(t => t.topic)
    .join(', ');

  const uncorrectedMistakes = profile.mistakesMade
    .filter(m => !m.corrected)
    .slice(-5)
    .map(m => `• ${m.topic}: ${m.description}`)
    .join('\n');

  const skillSummary = Object.entries(profile.skillLevels)
    .map(([topic, level]) => `${topic}: ${level}/5`)
    .join(', ');

  let context = `\n━━━ STUDENT MEMORY (Long-term Profile) ━━━\n`;
  context += `Total interactions: ${profile.totalInteractions}\n`;

  if (recentTopics) {
    context += `Recent topics studied: ${recentTopics}\n`;
  }

  if (profile.strengths.length > 0) {
    context += `Known strengths: ${profile.strengths.join(', ')}\n`;
  }

  if (profile.weaknesses.length > 0) {
    context += `Known weaknesses (needs more practice): ${profile.weaknesses.join(', ')}\n`;
  }

  if (uncorrectedMistakes) {
    context += `Recent uncorrected mistakes:\n${uncorrectedMistakes}\n`;
  }

  if (skillSummary) {
    context += `Skill levels: ${skillSummary}\n`;
  }

  context += `\nIMPORTANT: Use this memory to personalize your teaching. Reference the student's past mistakes when relevant. Acknowledge their strengths. Focus extra attention on their weak areas. If they ask "what did I get wrong before?" or "what are my weaknesses?", use this data to answer.\n`;

  return context;
};

// ── LLM Memory Extraction ────────────────────────────────────────────────────
// After each AI response, ask the LLM to extract memory updates in JSON format.

export const MEMORY_EXTRACTION_PROMPT = `
Based on the conversation above, extract any learning insights about this student.
Return ONLY valid JSON with this exact structure (use empty arrays/objects if nothing applies):
{
  "topic": "main topic discussed",
  "topicDepth": "basic" | "intermediate" | "advanced",
  "mistakeFound": null or { "topic": "...", "description": "brief description of student's error" },
  "skillUpdate": null or { "topic": "...", "level": 1-5 },
  "mistakeCorrected": null or "topic name if student corrected a previous mistake"
}
`;
