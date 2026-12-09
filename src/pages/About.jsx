import React,{useState,useEffect,useRef} from "react";
import {NP} from "../assets";
import {Mini} from "../components/Voice";
import {I} from "../components/Icon";
import {Head,R,Rows,Words} from "../components/Ui";
import {BEL,FEEL,GAIN} from "../data";
export function About({go,ph}){return <><section className="band" style={{paddingTop:130}}><div className="w ab">
<div className="frw rv"><div className="fr"><img src={(ph&&ph.n)||NP} alt="Neelima Panumarthy" style={{objectPosition:"50% 35%"}}/></div><Mini k={6} cls="pk a"/><Mini k={5} cls="pk b"/><p className="cap">Neelima Panumarthy</p></div>
<div className="rv"><span className="tag">Founder and storyteller</span><h1 style={{fontSize:"clamp(2rem,4.2vw,2.9rem)"}}>Neelima Panumarthy</h1>
<p className="big">Keeping India’s stories alive for the next generation.</p>
<p style={{color:"var(--mu)"}}>Neelima is the founder and storyteller behind StoryHourGlobal. She leads the narration, skits and puppet performances that turn Indian mythology and traditional tales into experiences children want to return to.</p>
<p style={{color:"var(--mu)"}}>Her mission is simple: help young listeners grow in language, confidence and cultural pride, and, through Design Technology, learn to create characters of their own.</p>
<div className="chips" style={{marginBottom:18}}>{["Audiobooks","Puppet shows","Cultural storytelling","Design Technology"].map(s=><span key={s}>{s}</span>)}</div>
<button className="btn" onClick={()=>go("book")}>Book a Session <I n="arrow"/></button><button className="btn y" onClick={()=>go("shop")}>Browse stories</button></div></div></section>
<section className="band b1"><div className="w"><Head tag="Our story" t="Why StoryHourGlobal exists"/>
<p className="big"><Words t="Indian stories deserve to be heard everywhere. StoryHourGlobal brings mythology, culture and history to children and families around the world through audio, skits and puppet shows."/></p></div></section>
<section className="band"><div className="w"><Head tag="What we believe" t="Our guiding ideas"/><Rows a={BEL}/></div></section>
<section className="band b3"><div className="w"><Head tag="Inside a session" t="How a Story Hour feels"/>
<div className="path">{FEEL.map((s,i)=><div className="rv" key={i}><h3>{s[0]}</h3><p>{s[1]}</p></div>)}</div></div></section>
<section className="band b1"><div className="w"><Head tag="Take-aways" t="What children gain"/>
{GAIN.map((g,i)=><div className="row rv" style={R(i)} key={i}><span className="ib"><I n="check"/></span><div style={{alignSelf:"center"}}><h3 style={{margin:0}}>{g}</h3></div></div>)}</div></section>
<section className="band"><div className="w c"><h2><Words t="Our promise to families"/></h2><p className="big"><Words t="Child-friendly stories, told with care and respect for tradition, in a space where every child is invited to join the story."/></p>
<button className="btn rv" onClick={()=>go("book")}>Plan a Session <I n="arrow"/></button></div></section></>}
