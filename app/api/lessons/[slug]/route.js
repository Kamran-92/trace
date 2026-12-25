import { lessons } from "@/lib/data";
export async function GET(_, { params }){
  const { slug } = await params;
  const lesson = lessons[slug];
  if(!lesson) return Response.json({ error:"Lesson not found" },{ status:404 });
  return Response.json({ lesson });
}
