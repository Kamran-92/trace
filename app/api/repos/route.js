import { repositories } from "@/lib/data";
export function GET(request){
  const { searchParams } = new URL(request.url);
  const q=(searchParams.get("search")||"").toLowerCase();
  const langs=(searchParams.get("language")||"").split(",").filter(Boolean);
  const diffs=(searchParams.get("difficulty")||"").split(",").filter(Boolean);
  let list=repositories.filter(r=>
    (!q || `${r.owner} ${r.name} ${r.description} ${r.language}`.toLowerCase().includes(q)) &&
    (!langs.length || langs.includes(r.language)) &&
    (!diffs.length || diffs.includes(r.difficulty)));
  list=[...list].sort((a,b)=>b.stars-a.stars);
  return Response.json({ count:list.length, repositories:list });
}
