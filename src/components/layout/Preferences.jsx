import {useEffect,useState,useSyncExternalStore} from "react";
import {Moon,Sun,Monitor,Bell} from "lucide-react";
import {android,native,changeAlerts} from "../../services/alerts";
import {useLanguage} from "../../context/LanguageContext";
import {getTheme,subscribeTheme,setTheme} from "../../styles/appearance";
export default function Preferences(){
 const {t}=useLanguage();
 const theme=useSyncExternalStore(subscribeTheme,getTheme);
 const [state,setState]=useState({enabled:false});
 const [note,setNote]=useState("");
 useEffect(()=>{
   if(!android)return;
   const refresh=()=>native.state().then(setState).catch(()=>setNote("alertsError"));
   refresh();document.addEventListener("visibilitychange",refresh);
   return ()=>document.removeEventListener("visibilitychange",refresh);
 },[]);
 async function toggle(){
   try{
     const next=await changeAlerts(state.enabled?"disable":"enable");
     setState(next);
     setNote(!state.enabled && !next.enabled?"alertsError":"");
   }catch{setNote("alertsError")}
 }
 return <section className="prefs">
 <b>{t("appearance")}</b>
 <div>{Object.entries({system:Monitor,light:Sun,dark:Moon}).map(([key,Icon])=>
 <button key={key} aria-pressed={theme===key} onClick={()=>setTheme(key)}><Icon size={18}/>{t(key)}</button>)}</div>
 {android && <><button role="switch" aria-checked={!!state.enabled} onClick={toggle}><Bell size={17}/>{t("alerts")}<i/></button>
 <small>{t(note || (state.enabled?"alertsOn":"alertsOff"))}</small></>}
 </section>
}
