export const repositories = [
  { slug:"react", owner:"facebook", name:"react", description:"The library for web and native interfaces", longDescription:"The library for web and native user interfaces", language:"JavaScript", langColor:"#c9a400", stars:230, starsLabel:"230k", forks:"47k", contributors:"1.6k", license:"MIT", difficulty:"Intermediate", lessons:24, hours:18, hasRoadmap:true, progress:46, completedLessons:11, nextLesson:"Where useState keeps its value" },
  { slug:"linux", owner:"torvalds", name:"linux", description:"The Linux kernel source tree", longDescription:"The Linux kernel source tree", language:"C", langColor:"#555555", stars:190, starsLabel:"190k", forks:"58k", contributors:"15k", license:"GPL-2.0", difficulty:"Advanced", lessons:42, hours:40, hasRoadmap:false, progress:0, completedLessons:0, nextLesson:"Booting the kernel" },
  { slug:"vscode", owner:"microsoft", name:"vscode", description:"A code editor built in the open", longDescription:"A code editor built in the open", language:"TypeScript", langColor:"#3178c6", stars:170, starsLabel:"170k", forks:"31k", contributors:"2.1k", license:"MIT", difficulty:"Intermediate", lessons:31, hours:24, hasRoadmap:true, progress:0, completedLessons:0, nextLesson:"The workbench layout" },
  { slug:"nextjs", owner:"vercel", name:"next.js", description:"The React framework for the web", longDescription:"The React framework for the web", language:"JavaScript", langColor:"#c9a400", stars:130, starsLabel:"130k", forks:"28k", contributors:"3.2k", license:"MIT", difficulty:"Beginner friendly", lessons:18, hours:12, hasRoadmap:true, progress:17, completedLessons:3, nextLesson:"Server components" },
  { slug:"kubernetes", owner:"kubernetes", name:"kubernetes", description:"Container orchestration at scale", longDescription:"Container orchestration at scale", language:"Go", langColor:"#00add8", stars:115, starsLabel:"115k", forks:"42k", contributors:"3.8k", license:"Apache-2.0", difficulty:"Advanced", lessons:36, hours:30, hasRoadmap:false, progress:0, completedLessons:0, nextLesson:"Pods and nodes" },
  { slug:"cpython", owner:"python", name:"cpython", description:"The Python programming language", longDescription:"The Python programming language", language:"Python", langColor:"#3572a5", stars:65, starsLabel:"65k", forks:"32k", contributors:"2.4k", license:"PSF", difficulty:"Beginner friendly", lessons:27, hours:20, hasRoadmap:false, progress:0, completedLessons:0, nextLesson:"The interpreter loop" },
];
export const trending = [
  { initial:"M", name:"microsoft/semantic-kernel", desc:"Build AI agents", stars:"27k", forks:"4k forks", slug:"vscode" },
  { initial:"H", name:"huggingface/transformers", desc:"Machine learning models", stars:"150k", forks:"30k forks", slug:"cpython" },
  { initial:"V", name:"vercel/next.js", desc:"The React framework", stars:"130k", forks:"28k forks", slug:"nextjs" },
  { initial:"L", name:"lllyasviel/ControlNet", desc:"Control for diffusion models", stars:"32k", forks:"3k forks", slug:"cpython" },
  { initial:"D", name:"docker/compose", desc:"Multi-container apps", stars:"35k", forks:"5k forks", slug:"kubernetes" },
];
export const categories = [
  { icon:"⌘", label:"AI and ML" }, { icon:"< >", label:"Web" },
  { icon:"▂▄▆", label:"Data science" }, { icon:"☁", label:"DevOps and cloud" },
  { icon:"▯", label:"Mobile" }, { icon:"⛨", label:"Security" },
  { icon:"▭", label:"Games" }, { icon:"⬡", label:"Blockchain" },
  { icon:"···", label:"Others" },
];
export const devRoadmap = [
  { icon:"✓", title:"1. Foundation", sub:"Git, GitHub, basics", status:"Completed, 10 h", done:true },
  { icon:"✓", title:"2. Core development", sub:"Python, JavaScript", status:"Completed, 40 h", done:true },
  { icon:"▶", title:"3. Advanced concepts", sub:"System design, DSA", status:"In progress, 60 h", current:true },
  { icon:"🔒", title:"4. Specialization", sub:"AI, cloud, full stack", status:"Locked, 50 h" },
  { icon:"★", title:"5. Be a pro", sub:"Contribute and build", status:"Locked, 30 h", wide:true },
];
export const dashboardStages = [
  { icon:"< >", title:"Beginner", sub:"JSX, components, state. 8 lessons, 5 hours", progress:100 },
  { icon:"▢", title:"Intermediate", sub:"Hooks, reconciliation. 10 lessons, 8 hours", progress:45 },
  { icon:"⧉", title:"Advanced", sub:"Fiber, contributing. 6 lessons, 5 hours", progress:0 },
];
export const repoPath = [
  { n:"01", id:"jsx", title:"JSX", status:"completed" },
  { n:"02", id:"components", title:"Components", status:"completed" },
  { n:"03", id:"state", title:"State", status:"completed" },
  { n:"04", id:"hooks", title:"Hooks", status:"current" },
  { n:"05", id:"reconciliation", title:"Reconciliation", status:"locked" },
  { n:"06", id:"fiber", title:"Fiber", status:"locked" },
];
export const roadmap = [
  { level:"Beginner", done:3, total:3, progress:100, items:[
    { title:"JSX and elements", lessons:3, status:"Completed" },
    { title:"Components and props", lessons:3, status:"Completed" },
    { title:"State and events", lessons:2, status:"Completed" } ] },
  { level:"Intermediate", done:1, total:3, progress:45, items:[
    { title:"How hooks work", lessons:4, status:"In progress" },
    { title:"Reconciliation", lessons:3, status:"Locked" },
    { title:"Effects lifecycle", lessons:3, status:"Locked" } ] },
  { level:"Advanced", done:0, total:3, progress:0, items:[
    { title:"Fiber architecture", lessons:3, status:"Locked" },
    { title:"The scheduler", lessons:2, status:"Locked" },
    { title:"Your first contribution", lessons:1, status:"Locked" } ] },
];
export const lessons = {
  usestate: {
    slug:"usestate", module:"How hooks work", title:"Where useState keeps its value",
    meta:"Lesson 2 of 4, 15 min, in progress",
    intro:"A component is a function, so its local variables vanish after every call. React stores state outside the function, on the component’s fiber node.",
    code:`function Counter() {\n  const [count, setCount] = useState(0);\n  return (\n    <button onClick={() => setCount(count + 1)}>\n      {count}\n    </button>\n  );\n}`,
    heading:"A linked list of hooks",
    body:"Each hook call takes the next slot in a list. React matches slots by call order, which is why hooks can’t sit inside conditions.",
    sourcePath:"packages/react-reconciler/src/ReactFiberHooks.js", sourceNote:"Start at mountState",
    previous:"Rules of hooks",
    sidebar:[
      { title:"Rules of hooks", time:"8 min", status:"Completed" },
      { title:"useState", time:"15 min", status:"In progress" },
      { title:"useEffect", time:"14 min", status:"Locked" },
      { title:"Custom hooks", time:"10 min", status:"Locked" } ],
    toc:["State outside the function","A linked list of hooks","Source reference"]
  }
};
export const myLearning = {
  overall:32, milestones:5, activeCount:2,
  plan:[
    { title:"Read ReactFiberHooks.js", sub:"Start at mountState", time:"15 min" },
    { title:"Finish “Where useState keeps its value”", sub:"React, lesson 2 of 4", time:"12 min" },
    { title:"Review rules of hooks", sub:"3 questions", time:"5 min" } ],
  pinned:[
    { slug:"react", name:"facebook / react", sub:"24 lessons, 18 hours", pct:"46%" },
    { slug:"nextjs", name:"vercel / next.js", sub:"18 lessons, 12 hours", pct:"17%" } ],
  articles:[
    { title:"How React batches state updates", when:"2 days ago" },
    { title:"A first tour of the Linux scheduler", when:"4 days ago" },
    { title:"Reading a large codebase without getting lost", when:"1 week ago" } ],
  recent:[ {title:"Where useState keeps its value", repo:"React", when:"Today"}, {title:"Rules of hooks", repo:"React", when:"Yesterday"}, {title:"File-system routing", repo:"Next.js", when:"Monday"} ],
  recommended:[ {title:"useEffect", repo:"React", time:"14 min"}, {title:"Server components", repo:"Next.js", time:"12 min"}, {title:"Reconciliation", repo:"React", time:"18 min"} ],
  completed:[ {title:"State and events", sub:"React, 2 lessons"}, {title:"Components and props", sub:"React, 3 lessons"}, {title:"JSX and elements", sub:"React, 3 lessons"} ]
};
