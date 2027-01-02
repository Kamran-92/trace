// Verified YouTube lessons (oEmbed-checked) matched to roadmap topics by keyword.
const V = {
  neural: ["aircAruvnKk", "But what is a neural network?", "3Blue1Brown", "19m"],
  gpt: ["kCc8FmEb1nY", "Let's build GPT: from scratch, in code", "Andrej Karpathy", "1h 56m"],
  cicd: ["R8_veQiYBjI", "GitHub Actions Tutorial: CI/CD with Docker", "TechWorld with Nana", "32m"],
  docker: ["Gjnup-PuquQ", "Docker in 100 Seconds", "Fireship", "2m"],
  react: ["w7ejDZ8SWv8", "React JS Crash Course", "Traversy Media", "1h 48m"],
  react2: ["SqcY0GlETPk", "React Tutorial for Beginners", "Programming with Mosh", "1h 20m"],
  js: ["PkZNo7MFNFg", "Learn JavaScript - Full Course for Beginners", "freeCodeCamp.org", "3h 27m"],
  eventloop: ["8aGhZQkoFbQ", "What the heck is the event loop anyway?", "JSConf", "27m"],
  python: ["rfscVS0vtbw", "Learn Python - Full Course for Beginners", "freeCodeCamp.org", "4h 27m"],
  ml: ["7eh4d6sabA0", "Python Machine Learning Tutorial", "Programming with Mosh", "1h"],
  html: ["pQN-pnXPaVg", "HTML Full Course - Build a Website Tutorial", "freeCodeCamp.org", "2h"],
  sql: ["7S_tz1z_5bA", "SQL Course for Beginners", "Programming with Mosh", "3h"],
  cpp: ["8jLOx1hD3_o", "C++ Programming Course", "freeCodeCamp.org", "31h"],
};
const RULES = [
  [/html|css|responsive|layout|styling|design system/i, V.html],
  [/react|component|routing|frontend|front-end|ui\b/i, V.react],
  [/javascript|typescript|node|event loop|async/i, V.js],
  [/python|pandas|numpy|data/i, V.python],
  [/machine learning|neural|deep learning|model|ml\b|ai\b|llm|rag|prompt|agent|transformer|embedding/i, V.neural],
  [/gpt|language model/i, V.gpt],
  [/docker|kubernetes|container/i, V.docker],
  [/ci\/cd|github actions|deployment|deploy|pipeline|devops|cloud|monitor|testing|test/i, V.cicd],
  [/sql|database|postgres|mysql|query/i, V.sql],
  [/git|github|collaboration|version/i, V.cicd],
  [/api|backend|server|auth|security|system design|architecture|cache|queue/i, V.eventloop],
  [/android|ios|mobile|kotlin|swift/i, V.react2],
  [/c\+\+|algorithm|data structure/i, V.cpp],
];
export function videoForTopic(title = "") {
  for (const [re, v] of RULES) if (re.test(title)) return { youtubeId: v[0], videoTitle: v[1], videoChannel: v[2], duration: v[3], videoUrl: `https://www.youtube.com/watch?v=${v[0]}` };
  const v = V.js;
  return { youtubeId: v[0], videoTitle: v[1], videoChannel: v[2], duration: v[3], videoUrl: `https://www.youtube.com/watch?v=${v[0]}` };
}
