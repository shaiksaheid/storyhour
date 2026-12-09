import React,{useState,useEffect,useRef} from "react";
import {SESS,SESS_PTS} from "../data";
import {Words} from "../components/Ui";
import {I} from "../components/Icon";
import {Talky} from "../components/Voice";
export function Book({add}){const [f,setF]=useState({type:"Puppet Show",lang:"English"});const [ok,setOk]=useState(false);const set=k=>e=>setF({...f,[k]:e.target.value});const s=SESS[f.type];
return <section className="band b3" style={{minHeight:"80vh",paddingTop:130}}><div className="w" style={{maxWidth:1000}}><div className="c rv"><span className="tag">Book a session</span><h2><Words t="Invite a story in"/></h2></div>
<div className="bk">{ok?<div className="f c" style={{display:"block",alignSelf:"start"}}><h3>Thank you, {f.name}!</h3><p style={{color:"var(--mu)"}}>We received your request and will email {f.email} to confirm.</p></div>:
<form className="f" onSubmit={e=>{e.preventDefault();add({...f,id:Date.now()});setOk(true)}}><label>Your name<input required onChange={set("name")}/></label><label>Email<input required type="email" onChange={set("email")}/></label>
<label>Session type<select value={f.type} onChange={set("type")}>{Object.keys(SESS).map(k=><option key={k}>{k}</option>)}</select></label>
<label>Language<select value={f.lang} onChange={set("lang")}><option>English</option><option>Hindi</option><option>Telugu</option></select></label>
<label>Preferred date<input required type="date" onChange={set("date")}/></label><label>Notes<textarea rows="3" onChange={set("note")}/></label><button className="btn">Request Session <I n="arrow"/></button></form>}
<div className="side"><div className="sc2"><b className="say2" key={f.type}>{ok?"Hooray! See you soon!":s[3]}</b><Talky key={"p"+f.type} k={s[0]} prop={s[1]} text={s[3]} extra={ok?"jump2":""} w="min(40vw,170px)"/><h3 style={{marginTop:14}}>{f.type}</h3><p style={{color:"var(--mu)",margin:0}}>{s[2]}</p></div>
<div className="stp">{SESS_PTS.map((x,i)=><div key={x}><b>{i+1}</b><span>{x}</span></div>)}</div></div></div></div></section>}
