// Onboarding answers + selected roadmap, per Firebase UID (localStorage).
const keyFor=(uid)=>uid?`trace-onboarding-${uid}`:null;
export function readOnboarding(uid){const k=keyFor(uid);if(!k)return null;try{const v=JSON.parse(localStorage.getItem(k));return v&&v.completed?v:null;}catch{return null;}}
export function saveOnboarding(uid,data){const k=keyFor(uid);if(!k)return null;const v={...data,completed:true,savedAt:new Date().toISOString()};try{localStorage.setItem(k,JSON.stringify(v));}catch{}return v;}
