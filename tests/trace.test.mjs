import { test } from "node:test";
import assert from "node:assert";
import { readFileSync } from "node:fs";
global.localStorage = { _: {}, getItem(k){return this._[k]??null}, setItem(k,v){this._[k]=v}, removeItem(k){delete this._[k]} };
const p = await import("../lib/progress.js");
const o = await import("../lib/onboarding.js");
const r = await import("../lib/roadmaps.js");
const s = await import("../lib/saved.js");

test("QA-01 progress isolation + legacy discard", () => {
  localStorage.setItem("trace-progress-v1", JSON.stringify({completedLessons:["x"],completedSteps:[]}));
  assert.equal(p.readProgress("A").completedLessons.length, 0);
  assert.equal(localStorage.getItem("trace-progress-v1"), null);
  p.markLessonComplete("A", "usestate");
  assert.equal(p.readProgress("B").completedLessons.length, 0);
  assert.equal(p.readProgress(null).completedLessons.length, 0);
});
test("QA-02 recommendation + onboarding per UID", () => {
  assert.equal(r.recommendRoadmap({interests:["Frontend / React"]}).roadmap.id, "frontend");
  assert.equal(r.recommendRoadmap({become:"AI Engineer"}).roadmap.id, "ai-engineer");
  assert.equal(r.recommendRoadmap({goal:"build backend APIs"}).roadmap.id, "backend");
  o.saveOnboarding("A", {selectedRoadmap:"frontend"});
  assert.equal(o.readOnboarding("B"), null);
});
test("QA-03 bookmark/pin isolation", () => {
  assert.equal(s.toggleSaved("A","bookmarks",{id:"x/y",title:"x/y"}).length, 1);
  assert.equal(s.readSaved("B","bookmarks").length, 0);
  assert.equal(s.toggleSaved(null,"pins",{id:"a/b",title:"a/b"}).length, 0);
});
test("QA-04 18 roadmaps, unique steps, progress math", () => {
  assert.equal(r.ROADMAPS.length, 18);
  const ids = r.ROADMAPS.flatMap(x=>x.steps.map(y=>y.id));
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(r.ROADMAPS.every(x=>x.phases.length>=4 && x.steps.every(y=>y.desc)));
  const fe = r.roadmapById("frontend");
  assert.equal(p.roadmapProgress("C", fe).pct, 0);
  fe.steps.forEach(y=>p.setRoadmapStep("C","frontend",y.id,true));
  assert.equal(p.roadmapProgress("C", fe).pct, 100);
});
test("QA-05 avatar fallback present in source", () => {
  const src = readFileSync(new URL("../components/Avatar.js", import.meta.url), "utf8");
  assert.match(src, /avatar-fallback/);
  assert.match(src, /naturalWidth === 0/);
  assert.match(src, /onError/);
});
test("QA-06 pinned deps + lockfile sync", () => {
  const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  const lock = JSON.parse(readFileSync(new URL("../package-lock.json", import.meta.url), "utf8"));
  for (const v of Object.values(pkg.dependencies)) assert.ok(v !== "latest" && v !== "*");
  assert.deepEqual(lock.packages[""].dependencies, pkg.dependencies);
});

const { authErrorMessage } = await import("../lib/authErrors.js");
test("QA-09 Firebase errors mapped, never raw", () => {
  const cases = ["auth/invalid-credential","auth/email-already-in-use","auth/weak-password","auth/invalid-email","auth/network-request-failed","auth/too-many-requests","auth/operation-not-allowed","auth/requires-recent-login","auth/invalid-photo-url"];
  for (const code of cases) {
    const msg = authErrorMessage({ code, message: "Firebase: Error (" + code + ")." });
    assert.ok(msg.length > 10 && !msg.includes(code) && !msg.includes("Firebase:"));
  }
  assert.equal(authErrorMessage({ code: "auth/unknown-xyz", message: "secret stack" }), "Something went wrong. Please try again.");
  assert.equal(authErrorMessage(null), "Something went wrong. Please try again.");
});
