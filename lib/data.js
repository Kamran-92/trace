export const repositories = [
  { slug:"react", owner:"facebook", name:"react", description:"The library for web and native interfaces", longDescription:"The library for web and native user interfaces", language:"JavaScript", langColor:"#c9a400", stars:230, starsLabel:"230k", forks:"47k", contributors:"1.6k", license:"MIT", difficulty:"Intermediate", lessons:24, progress:46, completedLessons:11, nextLesson:"Where useState keeps its value", nextLessonSlug:"usestate" },
  { slug:"nextjs", owner:"vercel", name:"next.js", description:"The React framework for the web", longDescription:"The React framework for the web", language:"JavaScript", langColor:"#c9a400", stars:130, starsLabel:"130k", forks:"28k", contributors:"3.2k", license:"MIT", difficulty:"Beginner friendly", lessons:18, progress:17, completedLessons:3, nextLesson:"Server components", nextLessonSlug:"usestate" },
  { slug:"vscode", owner:"microsoft", name:"vscode", description:"A code editor built in the open", longDescription:"A code editor built in the open", language:"TypeScript", langColor:"#3178c6", stars:170, starsLabel:"170k", forks:"31k", contributors:"2.1k", license:"MIT", difficulty:"Intermediate", lessons:31, progress:0, completedLessons:0, nextLesson:"The workbench layout", nextLessonSlug:"usestate" },
  { slug:"linux", owner:"torvalds", name:"linux", description:"The Linux kernel source tree", longDescription:"The Linux kernel source tree", language:"C", langColor:"#555555", stars:190, starsLabel:"190k", forks:"58k", contributors:"15k", license:"GPL-2.0", difficulty:"Advanced", lessons:42, progress:0, completedLessons:0, nextLesson:"Booting the kernel", nextLessonSlug:"usestate" },
  { slug:"kubernetes", owner:"kubernetes", name:"kubernetes", description:"Container orchestration at scale", longDescription:"Container orchestration at scale", language:"Go", langColor:"#00add8", stars:115, starsLabel:"115k", forks:"42k", contributors:"3.8k", license:"Apache-2.0", difficulty:"Advanced", lessons:36, progress:0, completedLessons:0, nextLesson:"Pods and nodes", nextLessonSlug:"usestate" },
  { slug:"cpython", owner:"python", name:"cpython", description:"The Python programming language", longDescription:"The Python programming language", language:"Python", langColor:"#3572a5", stars:65, starsLabel:"65k", forks:"32k", contributors:"2.4k", license:"PSF", difficulty:"Beginner friendly", lessons:27, progress:0, completedLessons:0, nextLesson:"The interpreter loop", nextLessonSlug:"usestate" },
];
export const roadmapStages = [
  { title:"Foundations", sub:"JSX, components, state", icon:"code", progress:100 },
  { title:"Hooks", sub:"State and effects", icon:"square", progress:45 },
  { title:"Internals", sub:"Fiber, scheduler", icon:"layers", progress:0 },
  { title:"Contribute", sub:"First pull request", icon:"arrow", progress:0 },
];
export const dashboardStages = [
  { title:"Beginner", sub:"JSX, components, state", icon:"code", progress:100 },
  { title:"Intermediate", sub:"Hooks, reconciliation", icon:"square", progress:45 },
  { title:"Advanced", sub:"Fiber, contributing", icon:"layers", progress:0 },
];
export const repoPath = [
  { n:"01", title:"JSX", status:"completed" },
  { n:"02", title:"Components", status:"completed" },
  { n:"03", title:"State", status:"completed" },
  { n:"04", title:"Hooks", status:"current" },
  { n:"05", title:"Reconciliation", status:"locked" },
  { n:"06", title:"Fiber", status:"locked" },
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
    intro:"A component is a function, so its local variables vanish after every call. React stores state outside the function, on the component's fiber node.",
    code:`function Counter() {\n  const [count, setCount] = useState(0);\n  return (\n    <button onClick={() => setCount(count + 1)}>\n      {count}\n    </button>\n  );\n}`,
    heading:"A linked list of hooks",
    body:"Each hook call takes the next slot in a list. React matches slots by call order, which is why hooks can't sit inside conditions.",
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
  recent:[ {title:"Where useState keeps its value", repo:"React", when:"Today"}, {title:"Rules of hooks", repo:"React", when:"Yesterday"}, {title:"File-system routing", repo:"Next.js", when:"Monday"} ],
  recommended:[ {title:"useEffect", repo:"React", time:"14 min"}, {title:"Server components", repo:"Next.js", time:"12 min"}, {title:"Reconciliation", repo:"React", time:"18 min"} ],
  completed:[ {title:"State and events", sub:"React, 2 lessons"}, {title:"Components and props", sub:"React, 3 lessons"}, {title:"JSX and elements", sub:"React, 3 lessons"} ]
};
