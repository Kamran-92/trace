import fs from "fs"; import path from "path";
const file = path.join(process.cwd(), "data", "progress.json");
const seed = { completedLessons: ["rules-of-hooks"], currentLesson: "usestate" };
export function readProgress(){ try { return JSON.parse(fs.readFileSync(file,"utf8")); } catch { return {...seed}; } }
export function writeProgress(data){ try { fs.mkdirSync(path.dirname(file),{recursive:true}); fs.writeFileSync(file, JSON.stringify(data,null,2)); } catch {} return data; }
