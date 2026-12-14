const STORAGE_KEY = "study-desk-progress-v1";

export function createInitialState() {
  return {
    completed: [],
    bookmarks: [],
    attempts: [],
    tests: [],
    english: {
      learnedWords: [],
      completedTopics: [],
      storyChapters: [],
      wordAttempts: [],
      lastLearning: null
    },
    lastStudy: null,
    preferences: { theme: "system" }
  };
}

export function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return { state: createInitialState(), error: null };
    const parsed = JSON.parse(saved);
    const initial = createInitialState();
    const english = parsed.english && typeof parsed.english === "object" ? parsed.english : {};
    return {
      state: {
        ...initial,
        ...parsed,
        completed: Array.isArray(parsed.completed) ? parsed.completed : [],
        bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
        attempts: Array.isArray(parsed.attempts) ? parsed.attempts : [],
        tests: Array.isArray(parsed.tests) ? parsed.tests : [],
        english: {
          ...initial.english,
          ...english,
          learnedWords: Array.isArray(english.learnedWords) ? english.learnedWords : [],
          completedTopics: Array.isArray(english.completedTopics) ? english.completedTopics : [],
          storyChapters: Array.isArray(english.storyChapters) ? english.storyChapters : [],
          wordAttempts: Array.isArray(english.wordAttempts) ? english.wordAttempts : []
        }
      },
      error: null
    };
  } catch (error) {
    console.error("Could not load saved study progress.", error);
    return { state: createInitialState(), error: "Saved progress could not be read. New progress will be saved from now on." };
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch (error) {
    console.error("Could not save study progress.", error);
    return false;
  }
}
