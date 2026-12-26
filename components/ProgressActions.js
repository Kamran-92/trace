"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Check } from "lucide-react";
import { isLessonComplete, markLessonComplete, isStepComplete, markStepComplete } from "@/lib/progress";

export function LessonCompleteButton({ lessonId }) {
  const [done, setDone] = useState(false);
  const router = useRouter();
  useEffect(() => { setDone(isLessonComplete(lessonId)); }, [lessonId]);
  return (
    <button
      className="btn"
      onClick={() => { markLessonComplete(lessonId, true); setDone(true); router.push("/repo/react"); }}
    >
      {done ? <><Check size={15} /> Completed — back to React</> : "Mark complete and continue"}
    </button>
  );
}

export function StepMarkButton({ stepId }) {
  const [done, setDone] = useState(false);
  useEffect(() => { setDone(isStepComplete(stepId)); }, [stepId]);
  if (done) return <span className="path-btn done"><Check size={14} /> Completed</span>;
  return (
    <button className="path-btn mark" onClick={() => { markStepComplete(stepId, true); setDone(true); }}>
      Mark complete
    </button>
  );
}
