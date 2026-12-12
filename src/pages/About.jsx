import React from "react";
import {NP} from "../assets";
import {I} from "../components/Icon";
import {Head,R,Rows,Words} from "../components/Ui";
import {StoryArt} from "../components/StoryArt";
import {BEL,FEEL,GAIN} from "../data";

export function About({go,ph}){
  return <>
    <section className="band" style={{paddingTop:130}}>
      <div className="w wide ab">
        <div className="frw rv">
          <div className="fr"><img src={(ph&&ph.n)||NP} alt="Neelima Panumarthy" style={{objectPosition:"50% 35%"}}/></div>
          <span className="ab-badge a"><I n="globe"/> Global Storyteller</span>
          <span className="ab-badge b"><I n="award"/> Est. 2016 · London</span>
          <span className="ab-spark s1"><I n="star"/></span>
          <span className="ab-spark s2"><I n="star"/></span>
          <p className="cap">Neelima Panumarthy</p>
        </div>
        <div className="rv">
          <span className="tag">Founder &amp; Storyteller</span>
          <h1 style={{fontSize:"clamp(2rem,4.2vw,2.9rem)"}}>Neelima Panumarthy</h1>
          <p className="big">Keeping timeless global stories alive for the next generation.</p>
          <p style={{color:"var(--mu)"}}>Neelima is the founder and storyteller behind StoryHourGlobal. She leads the narration, skits and handcrafted puppet performances that turn global folklore, history and Indian epics into experiences children want to return to.</p>
          <p style={{color:"var(--mu)"}}>Her mission is simple: help young listeners grow in language, confidence and cultural curiosity across English, Hindi and Telugu.</p>
          <div className="chips" style={{marginBottom:18}}>{["Global Stories","Audiobooks","Puppet Shows","Live Workshops"].map(s=><span key={s}>{s}</span>)}</div>
          <button className="btn" onClick={()=>go("book")}>Book a Session <I n="arrow"/></button>
          <button className="btn y" onClick={()=>go("shop")}>Browse Stories</button>
        </div>
      </div>
    </section>

    <section className="band b1">
      <div className="w wide split">
        <div>
          <Head tag="Our story" t="Why StoryHourGlobal exists"/>
          <p className="big"><Words t="Stories from every culture deserve to be heard everywhere. StoryHourGlobal brings global folklore, mythology, culture and history to children and families around the world through audio, skits and puppet shows."/></p>
          <p className="rv" style={{color:"var(--mu)"}}>From London schools and community festivals to digital audiobooks at home, every Story Hour gathering turns cultural heritage into living, joyful conversation.</p>
        </div>
        <div className="rv"><StoryArt kind="workshop"/></div>
      </div>
    </section>

    <section className="band">
      <div className="w wide">
        <Head tag="What we believe" t="Our guiding ideas"/>
        <Rows a={BEL} cols={3}/>
      </div>
    </section>

    <section className="band b3">
      <div className="w wide">
        <Head tag="Inside a session" t="How a Story Hour feels"/>
        <div className="grid3">
          {FEEL.map((s,i)=><div className="card rv" style={R(i)} key={i}><span className="n">0{i+1}</span><div><h3>{s[0]}</h3><p>{s[1]}</p></div></div>)}
        </div>
      </div>
    </section>

    <section className="band b1">
      <div className="w wide">
        <Head tag="Take-aways" t="What children gain"/>
        <div className="grid3">
          {GAIN.map((g,i)=><div className="card rv" style={R(i)} key={i}><span className={"ib ib"+(i%4)}><I n="check"/></span><div style={{alignSelf:"center"}}><h3 style={{margin:0}}>{g}</h3></div></div>)}
        </div>
      </div>
    </section>

    <section className="band cta">
      <div className="w c">
        <span className="tag">Our promise</span>
        <h2><Words t="Our promise to families"/></h2>
        <p className="big" style={{color:"var(--mu)"}}><Words t="Child-friendly stories, told with care and respect for global traditions, in a space where every child is invited to join the story."/></p>
        <button className="btn rv" onClick={()=>go("book")}>Book a Session <I n="arrow"/></button>
      </div>
    </section>
  </>;
}
