import { repositories, roadmap, repoPath, dashboardStages } from "@/lib/data";
export async function GET(_, { params }){
  const { slug } = await params;
  const repo = repositories.find(r=>r.slug===slug);
  if(!repo) return Response.json({ error:"Repository not found" },{ status:404 });
  return Response.json({ repo, roadmap, repoPath, stages:dashboardStages });
}
