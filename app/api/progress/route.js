import { readProgress, writeProgress } from "@/lib/progressStore";
export function GET(){ return Response.json(readProgress()); }
export async function POST(request){
  const { lessonId, completed=true } = await request.json();
  if(!lessonId) return Response.json({ error:"lessonId is required" },{ status:400 });
  const data=readProgress();
  const set=new Set(data.completedLessons||[]);
  completed ? set.add(lessonId) : set.delete(lessonId);
  data.completedLessons=[...set];
  return Response.json(writeProgress(data));
}
