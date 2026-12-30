// Bookmarks & pins, per Firebase UID (localStorage).
const keyFor=(uid,kind)=>uid?`trace-${kind}-${uid}`:null;
export function readSaved(uid,kind){const k=keyFor(uid,kind);if(!k)return[];try{const v=JSON.parse(localStorage.getItem(k));return Array.isArray(v)?v:[];}catch{return[];}}
export function toggleSaved(uid,kind,item){const k=keyFor(uid,kind);if(!k)return[];const list=readSaved(uid,kind);const next=list.some(x=>x.id===item.id)?list.filter(x=>x.id!==item.id):[...list,item];try{localStorage.setItem(k,JSON.stringify(next));}catch{}return next;}
