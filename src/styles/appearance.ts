// Resolve the saved preference before React mounts, including standalone login routes.
const media = window.matchMedia("(prefers-color-scheme: dark)");
const root = document.documentElement;
function readPreference(){
  try{
    const saved = localStorage.getItem("theme");
    if(saved === "dark" || saved === "light") return saved;
  } catch { /* Private browsing still supports a session choice. */ }
  return "system";
}
let preference = readPreference();
function apply(){
  root.dataset.theme = preference === "system" ? (media.matches ? "dark" : "light") : preference;
}
const listeners = new Set<() => void>();
export const getTheme = () => preference;
export function subscribeTheme(fn: () => void){
  listeners.add(fn);
  return () => { listeners.delete(fn); };
}
function update(mode: string){
  preference = mode;
  apply();
  listeners.forEach(fn => fn());
}
export function setTheme(mode: string){
  try{ localStorage.setItem("theme", mode); }catch{ /* Keep session preference. */ }
  update(mode);
}
function sync(e: StorageEvent){
  if(e.key === "theme" || e.key === null) update(readPreference());
}
apply();
media.addEventListener("change",apply);
window.addEventListener("storage",sync);
if(import.meta.hot) import.meta.hot.dispose(()=>{
  media.removeEventListener("change",apply);
  window.removeEventListener("storage",sync);
});
