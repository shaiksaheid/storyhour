import React,{useState,useEffect,useRef} from "react";
import {FAQ,PLANS,WEB_WORKSHOPS} from "../data";
import {I} from "./Icon";
import {GO,Pup,RD} from "./Puppets";
import {ART,GP} from "../assets";
import {TalkSvg} from "./Voice";
export const R=i=>({"--d":i*90+"ms"});
export function Num({to}){const [v,setV]=useState(0);const r=useRef();
useEffect(()=>{const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){o.disconnect();const s=performance.now();const f=t=>{const k=Math.min(1,(t-s)/1300);setV(Math.round(to*(1-Math.pow(1-k,3))));k<1&&requestAnimationFrame(f)};requestAnimationFrame(f)}});o.observe(r.current);return()=>o.disconnect()},[]);return <span ref={r}>{v}</span>}
export function Faq(){const [o,setO]=useState(0);return <div>{FAQ.map((f,i)=><div className={"fq rv"+(o===i?" open":"")} style={R(i)} key={i}><button onClick={()=>setO(o===i?-1:i)}>{f[0]}<I n="plus"/></button><div className="fa"><div><p>{f[1]}</p></div></div></div>)}</div>}
export const Head=({tag,t,c})=><div className={"rv"+(c?" c":"")}><span className="tag">{tag}</span><h2><Words t={t}/></h2></div>;
export const Words=({t})=>{const a=t.split(" ");return <span className="wr">{a.map((w,i)=><span className="wd" style={{"--f":i/a.length}} key={i}>{w}</span>)}</span>};
export const Deco=({d})=><svg className="dc" viewBox="0 0 220 170"><g fill="#fff" opacity=".9"><ellipse cx="96" cy="34" rx="22" ry="8"/><ellipse cx="110" cy="28" rx="14" ry="9"/></g>
{d==="sun"&&<circle cx="178" cy="40" r="20" fill={GO}/>}{d==="tree"&&<><rect x="186" y="78" width="8" height="62" fill="#8a5a2b"/><circle cx="190" cy="68" r="26" fill="#6FBF8B"/></>}
{d==="moon"&&<><circle cx="178" cy="40" r="17" fill="#FFF6D8"/><g fill="#fff"><circle cx="140" cy="60" r="2"/><circle cx="60" cy="70" r="1.8"/><circle cx="196" cy="86" r="2"/></g></>}
{d==="diya"&&[28,190].map(x=><g key={x}><path d={`M${x-14} 134 Q${x} 154 ${x+14} 134Z`} fill={GO}/><path d={`M${x} 110 Q${x+7} 124 ${x} 132 Q${x-7} 124 ${x} 110Z`} fill={RD}/></g>)}
{d==="flower"&&<g transform="translate(140 -2)">{[0,72,144,216,288].map(a=><ellipse key={a} cx="40" cy="38" rx="7" ry="12" fill="#F29DB8" transform={`rotate(${a} 40 50)`}/>)}<circle cx="40" cy="50" r="7" fill={GO}/></g>}
{d==="head"&&<><path d="M152 62 a24 24 0 0 1 48 0" stroke={RD} strokeWidth="6" fill="none"/><rect x="146" y="60" width="10" height="18" rx="5" fill={RD}/><rect x="196" y="60" width="10" height="18" rx="5" fill={RD}/></>}
<path d="M0 138 Q55 104 115 130 T220 118 V170 H0Z" fill="#fff" opacity=".6"/><path d="M0 154 Q70 130 140 150 T220 146 V170 H0Z" fill="#fff" opacity=".9"/></svg>;
export const Rows=({a,cols=2})=><div className={cols===3?"grid3":"grid2"}>{a.map((o,i)=><div className={"card rv"+(cols===2&&a.length===5&&i===0?" span2":"")} style={R(i)} key={i}><span className={"ib ib"+(i%4)}><I n={o[0]}/></span><div><h3>{o[1]}</h3><p>{o[2]}</p></div></div>)}</div>;
export const Cv=({p})=><div className="pp"><Pup k={p} w="82px" crop/></div>;
export const Gal=({rev,ph})=>{const custom=(ph&&ph.g||[]).map((s,i)=>["StoryHour Workshop",s,i,"img"]);const web=WEB_WORKSHOPS.map((w,i)=>[w[0],w[1],i,"img"]);const b=[...custom,...web];const L2=rev?[...b].reverse():b;return <div className="gw"><div className={"gal"+(rev?" r":"")}>{[...L2,...L2].map((t,i)=><Tile t={t} idx={i} key={i}/>)}</div></div>};
export const Tile=({t,idx=0})=>t[3]==="img"?<div className="tile"><img className="ti" src={t[1]} alt={t[0]||"Story Hour workshop"} loading="lazy" onError={e=>{const fb=GP[idx%GP.length];if(e.currentTarget.src!==fb)e.currentTarget.src=fb}}/>{t[0]&&<span>{t[0]}</span>}</div>:<div className="tile" style={{background:t[1]}}><Deco d={t[3]}/><TalkSvg k={t[2]} w="80px"/><span>{t[0]}</span></div>;
export const Plans=({cur,onPick})=><div className="grid2">{PLANS.map((p,i)=><div className={"card plan rv"+(cur===p[0]?" cur":"")} style={R(i)} key={p[0]}><div className="pr2"><b>{p[2]}</b><small>{p[3]}</small></div><div className="mid"><h3>{p[1]} Story Pass</h3><ul>{p[4].map(x=><li key={x}><I n="check"/>{x}</li>)}</ul></div><button className="btn s" onClick={()=>onPick(p[0])}>{cur===p[0]?"Current plan":"Choose "+p[1]}</button></div>)}</div>;
const POST_ARTS=["wsGames","ramayanaScene","wsCraft","wsTheatre"];
export const Cover=({p})=>{
  if(p.img)return <img className="cv-img" src={p.img} alt={p.title||""}/>;
  const artKey=p.art||POST_ARTS[(p.id||0)%POST_ARTS.length];
  return <div className="cv-ph" style={{background:["#F8FAFF","#FFF5F5","#FFFBEB"][p.id%3]}}>
    <img className="cv-art-img" src={ART[artKey]||ART.wsCircle} alt={p.title||"StoryHour"}/>
  </div>;
};
