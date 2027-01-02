// Maps a saved onboarding roadmap/goal to default filter pills.
// Guidance only: every pill and search stays available to the user.
const ROADMAP_CHIP = {
  "ai-engineer": "AI & Machine Learning", "llms-rag": "AI & Machine Learning", "prompt-engineering": "AI & Machine Learning",
  frontend: "Web Development", backend: "Web Development", "full-stack": "Web Development", react: "Web Development",
  typescript: "TypeScript", devops: "DevOps", "docker-k8s": "DevOps", "git-github": "DevOps",
  python: "Python", "data-analyst": "Python", sql: "Python",
};
const ROADMAP_TOPIC = {
  "ai-engineer": "AI & LLMs", "llms-rag": "Agents & RAG", "prompt-engineering": "AI & LLMs",
  frontend: "Web Dev", backend: "Web Dev", "full-stack": "Web Dev", react: "Web Dev", typescript: "Web Dev",
  devops: "DevOps", "docker-k8s": "DevOps", "git-github": "Git & CI/CD",
  python: "Data", "data-analyst": "Data", sql: "Data",
};
export function interestChip(ob) {
  if (!ob) return "All";
  const id = ob.selectedRoadmap || ob.recommendedRoadmap;
  if (ROADMAP_CHIP[id]) return ROADMAP_CHIP[id];
  const g = `${ob.goal || ""} ${ob.direction || ""}`.toLowerCase();
  if (/ai|llm|ml|agent/.test(g)) return "AI & Machine Learning";
  if (/web|front|react|full/.test(g)) return "Web Development";
  if (/devops|cloud|docker/.test(g)) return "DevOps";
  if (/python|data/.test(g)) return "Python";
  if (/typescript/.test(g)) return "TypeScript";
  return "All";
}
export function interestTopic(ob) {
  if (!ob) return "All";
  const id = ob.selectedRoadmap || ob.recommendedRoadmap;
  return ROADMAP_TOPIC[id] || "All";
}
