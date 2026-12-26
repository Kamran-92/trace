// Progress is saved in the visitor's browser (localStorage), so it works
// the same on localhost and when deployed (e.g. Vercel). No server file.
const KEY = "trace-progress-v1";
const seed = { completedLessons: ["rules-of-hooks"], completedSteps: ["jsx", "components", "state"], currentLesson: "usestate" };

export function readProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (saved && Array.isArray(saved.completedLessons)) return { ...seed, ...saved };
  } catch {}
  return { ...seed, completedLessons: [...seed.completedLessons], completedSteps: [...seed.completedSteps] };
}
function save(data) { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch {} return data; }
export function isLessonComplete(id) { return readProgress().completedLessons.includes(id); }
export function markLessonComplete(id, completed = true) {
  const data = readProgress(); const set = new Set(data.completedLessons);
  completed ? set.add(id) : set.delete(id);
  data.completedLessons = [...set]; return save(data);
}
export function isStepComplete(id) { return readProgress().completedSteps.includes(id); }
export function markStepComplete(id, completed = true) {
  const data = readProgress(); const set = new Set(data.completedSteps || []);
  completed ? set.add(id) : set.delete(id);
  data.completedSteps = [...set]; return save(data);
}
