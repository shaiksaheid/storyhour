import React,{useState,useEffect} from "react";
import {Words} from "../components/Ui";
import {I} from "../components/Icon";
import {ART,PUPS} from "../assets";
import {Pup} from "../components/Puppets";

const COVER_BGS=[
  "linear-gradient(155deg,#E0E7FF 0%,#EEF2FF 55%,#FFFFFF 100%)",
  "linear-gradient(155deg,#FFE4E6 0%,#FFF1F2 55%,#FFFFFF 100%)",
  "linear-gradient(155deg,#FEF3C7 0%,#FFFBEB 55%,#FFFFFF 100%)",
  "linear-gradient(155deg,#E0F2FE 0%,#F0F9FF 55%,#FFFFFF 100%)"
];

function StoryCover({p}){
  if(p.img)return <div className="scover"><img className="scover-img" src={p.img} alt={p.title}/><span className="scover-lang">{p.lang}</span></div>;
  const bg=COVER_BGS[(p.id||0)%COVER_BGS.length];
  return <div className="scover" style={{background:bg}}>
    <div className="scover-spine"/>
    <div className="scover-stars">✦ ★ ✦</div>
    <span className="scover-lang">{p.lang}</span>
    <div className="scover-art">
      {p.hero&&PUPS[p.hero]?<img src={PUPS[p.hero]} alt={p.title}/>:<Pup k={p.puppet||0} w="110px"/>}
    </div>
    <div className="scover-foot">{p.format||"StoryHour Edition"}</div>
  </div>;
}

const CATS=["All","English","Hindi","Telugu","Live Show"];

export function Shop({items,add,go,user}){
  const [cat,setCat]=useState("All");
  const [sel,setSel]=useState(null);
  const [reg,setReg]=useState({name:(user&&user.nick)||"",email:(user&&user.email)||""});
  const [done,setDone]=useState(false);
  const shown=items.filter(p=>cat==="All"||p.lang===cat);

  useEffect(()=>{
    if(!sel)return;
    setDone(false);
    setReg({name:(user&&user.nick)||"",email:(user&&user.email)||""});
    const onKey=e=>{if(e.key==="Escape")setSel(null)};
    window.addEventListener("keydown",onKey);
    return()=>window.removeEventListener("keydown",onKey);
  },[sel,user]);

  const submitBuy=e=>{
    e.preventDefault();
    add(sel);
    setDone(true);
  };

  return <section className="band b1" style={{minHeight:"80vh",paddingTop:114}}>
    <div className="w wide">
      <div className="story-banner rv">
        <div className="story-banner-copy">
          <span className="tag">Story Catalogue</span>
          <h2><Words t="Stories & Shows"/></h2>
          <p style={{color:"var(--mu)",margin:"0 0 12px",fontSize:".94rem"}}>Global audiobooks and live puppet shows. Select any story to read its description, view the amount, and buy &amp; register.</p>
          <div className="pls">{CATS.map(c=><button key={c} className={"pl"+(cat===c?" on":"")} onClick={()=>setCat(c)}>{c}</button>)}</div>
        </div>
        <div className="story-duo">
          <img src={ART.flyingBoy} alt="Boy flying with storybook wings" className="story-duo-img art-float"/>
          <img src={ART.reading} alt="Girl reading a glowing StoryHour book" className="story-duo-img"/>
        </div>
      </div>

      <div className="grid4" style={{marginTop:18}}>
        {shown.map((p,i)=>(
          <article className="scard rv" style={{"--d":(i%4)*70+"ms"}} key={p.id} onClick={()=>setSel(p)} role="button" tabIndex={0} onKeyDown={e=>e.key==="Enter"&&setSel(p)} aria-label={"Open "+p.title}>
            <StoryCover p={p}/>
            <div className="sbody">
              <h3>{p.title}</h3>
              <p className="sauth">By {p.author||"StoryHourGlobal"}</p>
              <div className="sfoot">
                <span className="spr">₹{p.price}</span>
                <span className="sact">View &amp; Buy <I n="arrow"/></span>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="courses-sec rv">
        <div className="courses-head">
          <span className="tag">Structured Learning</span>
          <h2>Courses Offered by Us</h2>
        </div>
        <div className="course-card" onClick={()=>go&&go("skill2027")} role="button" tabIndex={0} onKeyDown={e=>e.key==="Enter"&&go&&go("skill2027")}>
          <div className="course-art"><img src={ART.courseStorytellers} alt="Skill Development 2027 Program"/></div>
          <div className="course-body">
            <div className="course-kicker"><em>New</em><span>Starts May 2027 · 10-Month Program · DIY Kit Included</span></div>
            <h3>Skill Development 2027</h3>
            <p>A 10-month guided program featuring Narrator &amp; Writer modules, monthly tests with a Nickname Scoreboard, a home-delivered DIY Puppet Kit, partner puppet creation, a YouTube podcast finale, and a completion certificate.</p>
            <div className="course-foot">
              <div className="course-price"><small>Complete 10-Month Program + DIY Kit</small><b>₹20,000</b></div>
              <span className="btn s">Explore Course Details <I n="arrow"/></span>
            </div>
          </div>
        </div>
      </div>
    </div>

    {sel&&<div className="mbg" onClick={()=>setSel(null)} role="dialog" aria-modal="true" aria-label={sel.title}>
      <div className="modal" onClick={e=>e.stopPropagation()}>
        <button className="mclose" onClick={()=>setSel(null)} aria-label="Close">×</button>
        <div className="mgrid">
          <div className="mcol-art"><StoryCover p={sel}/></div>
          <div className="mcol-info">
            <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:8}}>
              <span className="lg">{sel.lang}</span>
              {sel.age&&<span className="lg" style={{background:"var(--lr)",color:"var(--rd)",borderColor:"#FECACA"}}>{sel.age}</span>}
            </div>
            <h2 style={{marginBottom:4}}>{sel.title}</h2>
            <p className="sauth" style={{marginBottom:12}}>By <b>{sel.author||"StoryHourGlobal"}</b>{sel.format?" · "+sel.format:""}</p>
            <div className="mamount">
              <span>Story Amount</span>
              <b>₹{sel.price}</b>
            </div>
            <p style={{color:"var(--ink)",margin:"12px 0 16px"}}>{sel.desc}</p>

            {done?<div className="mok">
              <h3>Registered &amp; Added!</h3>
              <p style={{color:"var(--mu)",margin:"0 0 12px"}}>Thank you, {reg.name||"friend"}! Your registration for <b>{sel.title}</b> (₹{sel.price}) is recorded for <b>{reg.email}</b>.</p>
              <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                <button className="btn s" onClick={()=>setSel(null)}>Continue browsing</button>
                {go&&<button className="btn s y" onClick={()=>{setSel(null);go("signin")}}>Open Account / Library</button>}
              </div>
            </div>:
            <form className="mreg" onSubmit={submitBuy}>
              <div className="mreg-h">Buy &amp; Register for this Story</div>
              <label>Full Name<input required placeholder="Parent or listener name" value={reg.name} onChange={e=>setReg({...reg,name:e.target.value})}/></label>
              <label>Email Address<input required type="email" placeholder="you@example.com" value={reg.email} onChange={e=>setReg({...reg,email:e.target.value})}/></label>
              <div style={{display:"flex",gap:8,flexWrap:"wrap",marginTop:4}}>
                <button className="btn" type="submit">Buy &amp; Register · ₹{sel.price} <I n="arrow"/></button>
                {go&&!user&&<button type="button" className="btn y" onClick={()=>{setSel(null);go("signin")}}>Sign in / Register</button>}
              </div>
            </form>}
          </div>
        </div>
      </div>
    </div>}
  </section>;
}
