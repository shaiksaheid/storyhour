import React,{useState,useEffect,useRef} from "react";
import {I} from "../components/Icon";
import {LM,hasV,speak} from "../lib/utils";
import {Plans,R,Words} from "../components/Ui";
import {Av} from "../components/Voice";
export function Library({user,items,setPlan,go}){const [lang,setLang]=useState("All");const [pl,setPl]=useState(-1);
if(!user)return <section className="band b1" style={{paddingTop:150,minHeight:"70vh"}}><div className="w c"><h2>Sign in to open your library</h2><p style={{color:"var(--mu)"}}>Create a free account to preview stories, or subscribe for the full library.</p><button className="btn" onClick={()=>go("signin")}>Sign in <I n="arrow"/></button></div></section>;
const sub=!!user.plan,list=items.filter(p=>p.lang!=="Live Show"&&(lang==="All"||p.lang===lang));
const play=(p,full)=>{setPl(p.id);const lc=LM[p.lang]||"en-IN";speak(full?p.title+". "+p.desc:p.title+". A short preview.",hasV(lc)?lc:"en-IN",1,.95,()=>setPl(-1))};
const stop=()=>{try{speechSynthesis.cancel()}catch(e){}setPl(-1)};
return <section className="band b1" style={{paddingTop:130,minHeight:"80vh"}}><div className="w"><div className="c rv"><span className="tag">My library</span><h2><Words t={"Hello, "+user.nick+"!"}/></h2><p style={{color:"var(--mu)"}}>{sub?"Your "+user.plan+" Story Pass is active. Press listen on any story.":"You can preview every story. Subscribe to listen in full."}</p></div>
{!sub&&<div style={{marginBottom:26}}><Plans cur={user.plan} onPick={setPlan}/><small style={{color:"var(--mu)"}}>Demo checkout: no payment is taken.</small></div>}
<div className="pls" style={{justifyContent:"center",margin:"0 0 18px"}}>{["All","English","Hindi","Telugu"].map(l=><button key={l} className={"pl"+(lang===l?" on":"")} onClick={()=>setLang(l)}>{l}</button>)}</div>
{list.map((p,i)=><div className="row sh rv" style={R(i)} key={p.id}><Av k={p.puppet}/><div className="mid"><span className="lg">{p.lang}</span><h3 style={{margin:"6px 0 2px"}}>{p.title}</h3><p>{p.desc}</p></div><div className="c">{pl===p.id?<><span className="eq"><i/><i/><i/></span><button className="btn s y" onClick={stop}>Stop</button></>:<button className="btn s" onClick={()=>play(p,sub)}><I n={sub?"play":"lock"}/> {sub?"Listen":"Preview"}</button>}</div></div>)}</div></section>}
