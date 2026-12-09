import React,{useState,useEffect,useRef} from "react";
import {hx} from "../lib/utils";
import {Words} from "../components/Ui";
import {I} from "../components/Icon";
import {Talky} from "../components/Voice";
import {SAFE} from "../data";
export function Sign({accts,setAccts,setMe,go}){const [mode,setMode]=useState("in");const [f,setF]=useState({});const [err,setErr]=useState("");const s=k=>e=>setF({...f,[k]:e.target.value});
const sub=async e=>{e.preventDefault();setErr("");const em=(f.email||"").trim().toLowerCase(),pw=f.pw||"",h=await hx(pw);
if(mode==="up"){if(accts[em]){setErr("An account with this email already exists. Please sign in.");return}if(pw.length<6){setErr("Use at least 6 characters for the password.");return}setAccts({...accts,[em]:{nick:f.nick,hash:h,plan:null}});setMe(em);go("library")}
else{const a=accts[em];if(!a||a.hash!==h){setErr("Email or password is incorrect.");return}setMe(em);go("library")}};
return <section className="band b3" style={{minHeight:"80vh",paddingTop:130}}><div className="w" style={{maxWidth:1000}}><div className="c rv"><span className="tag">Story Pass</span><h2><Words t={mode==="in"?"Welcome back":"Create your account"}/></h2></div>
<div className="bk"><form className="f" onSubmit={sub}><div className="pls"><button type="button" className={"pl"+(mode==="in"?" on":"")} onClick={()=>setMode("in")}>Sign in</button><button type="button" className={"pl"+(mode==="up"?" on":"")} onClick={()=>setMode("up")}>Create account</button></div>
<label>Parent or guardian email<input type="email" required autoComplete="email" onChange={s("email")}/></label>{mode==="up"&&<label>Child’s nickname<input required placeholder="A nickname, not a real name" onChange={s("nick")}/></label>}
<label>Password<input type="password" required autoComplete={mode==="in"?"current-password":"new-password"} onChange={s("pw")}/></label>{err&&<small style={{color:"var(--rd)",fontWeight:700}}>{err}</small>}
<button className="btn">{mode==="in"?"Sign in":"Create account"} <I n="arrow"/></button>{mode==="up"&&<small>By creating an account you confirm you are a parent or guardian.</small>}</form>
<div className="side"><div className="sc2"><Talky k={1} prop="book" text="Welcome to Story Hour! Sign in and let us listen to a story." w="min(40vw,150px)"/><h3 style={{marginTop:14}}>Safe by design</h3>{SAFE.map(x=><p key={x[1]} style={{margin:"8px 0 0",fontSize:".9rem",color:"var(--mu)"}}><b style={{color:"var(--ink)"}}>{x[1]}.</b> {x[2]}</p>)}</div></div></div></div></section>}
