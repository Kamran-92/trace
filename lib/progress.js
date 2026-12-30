// Learning progress, stored per Firebase user in localStorage:
// key `trace-progress-<uid>`. No seed/fake progress; signed-out = empty.
// Legacy shared progress (trace-progress-v1) is discarded, never migrated:
// its owner cannot be identified safely.
const LEGACY_KEY = "trace-progress-v1";
const empty = () => ({ completedLessons: [], completedSteps: [], currentLesson: null, roadmapSteps: {} });
const keyFor = (uid) => (uid ? `trace-progress-${uid}` : null);

function parse(raw) {
  try {
    const saved = JSON.parse(raw);
    if (saved && Array.isArray(saved.completedLessons)) {
      return {
        completedLessons: saved.completedLessons,
        completedSteps: Array.isArray(saved.completedSteps) ? saved.completedSteps : [],
        currentLesson: saved.currentLesson || null,
        roadmapSteps: saved.roadmapSteps && typeof saved.roadmapSteps === "object" ? saved.roadmapSteps : {},
      };
    }
  } catch {}
  return null;
}
function save(uid, data) {
  const key = keyFor(uid);
  if (key) { try { localStorage.setItem(key, JSON.stringify(data)); } catch {} }
  return data;
}

export function readProgress(uid) {
  const key = keyFor(uid);
  if (!key) return empty();
  try { localStorage.removeItem(LEGACY_KEY); } catch {}
  try {
    const saved = parse(localStorage.getItem(key));
    if (saved) return saved;
  } catch {}
  return empty();
}
export function isLessonComplete(uid, id) { return readProgress(uid).completedLessons.includes(id); }
export function markLessonComplete(uid, id, completed = true) {
  const data = readProgress(uid); const set = new Set(data.completedLessons);
  completed ? set.add(id) : set.delete(id);
  data.completedLessons = [...set]; return save(uid, data);
}
export function isStepComplete(uid, id) { return readProgress(uid).completedSteps.includes(id); }
export function markStepComplete(uid, id, completed = true) {
  const data = readProgress(uid); const set = new Set(data.completedSteps);
  completed ? set.add(id) : set.delete(id);
  data.completedSteps = [...set]; return save(uid, data);
}

// Roadmap progress: only genuinely completed steps in that roadmap count.
export function roadmapProgress(uid, roadmap) {
  if (!roadmap) return { done: 0, total: 0, pct: 0 };
  const doneIds = new Set(readProgress(uid).roadmapSteps[roadmap.id] || []);
  const done = roadmap.steps.filter((s) => doneIds.has(s.id)).length;
  const total = roadmap.steps.length;
  return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
}
export function setRoadmapStep(uid, roadmapId, stepId, completed = true) {
  const data = readProgress(uid);
  const set = new Set(data.roadmapSteps[roadmapId] || []);
  completed ? set.add(stepId) : set.delete(stepId);
  data.roadmapSteps = { ...data.roadmapSteps, [roadmapId]: [...set] };
  return save(uid, data);
}
