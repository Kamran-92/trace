"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Check } from "lucide-react";
import { useAuth } from "@/components/Auth";
import { isLessonComplete, markLessonComplete, isStepComplete, markStepComplete } from "@/lib/progress";

export function LessonCompleteButton({ lessonId }) {
  const { user } = useAuth();
  const [state, setState] = useState({ uid: null, done: false });
  const router = useRouter();
  useEffect(() => { setState({ uid: user?.uid || null, done: user ? isLessonComplete(user.uid, lessonId) : false }); }, [lessonId, user]);
  const done = !!user && state.uid === user.uid && state.done;
  return (
    <button
      className="btn"
      onClick={() => {
        if (!user) { router.push("/login?next=/lesson/" + lessonId); return; }
        markLessonComplete(user.uid, lessonId, true);
        setState({ uid: user.uid, done: true });
        router.push("/repo/react");
      }}
    >
      {done ? <><Check size={15} /> Completed — back to React</> : "Mark complete and continue"}
    </button>
  );
}

export function StepMarkButton({ stepId }) {
  const { user } = useAuth();
  const [state, setState] = useState({ uid: null, done: false });
  const router = useRouter();
  useEffect(() => { setState({ uid: user?.uid || null, done: user ? isStepComplete(user.uid, stepId) : false }); }, [stepId, user]);
  const done = !!user && state.uid === user.uid && state.done;
  if (done) return <span className="path-btn done"><Check size={14} /> Completed</span>;
  return (
    <button className="path-btn mark" onClick={() => {
      if (!user) { router.push("/login?next=/repo/react"); return; }
      markStepComplete(user.uid, stepId, true);
      setState({ uid: user.uid, done: true });
    }}>
      Mark complete
    </button>
  );
}
