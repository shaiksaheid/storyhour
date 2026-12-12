import React from "react";
import {fmt} from "../lib/utils";
import {Cover} from "../components/Ui";
import {I} from "../components/Icon";

export function Post({p,go}){
  if(!p)return <section className="band" style={{paddingTop:140}}><div className="w c"><h2>Post not found</h2><button className="btn" onClick={()=>go("blog")}>Back to blog</button></div></section>;
  return <section className="band b1" style={{paddingTop:130}}>
    <div className="w" style={{maxWidth:860}}>
      <a className="back" onClick={()=>go("blog")}>← All posts</a>
      <div><span className="lg">{p.cat==="Workshop"?"Past workshop":"Blog"}</span> <small className="dt">{fmt(p.date)}</small></div>
      <h1 style={{fontSize:"clamp(1.8rem,4vw,2.6rem)",marginTop:10}}>{p.title}</h1>
      <div className="pcov"><Cover p={p}/></div>
      {p.body.split(/\n\n+/).map((x,i)=><p key={i} className="rv" style={{fontSize:"1.05rem",lineHeight:1.8}}>{x}</p>)}
      <div className="c" style={{marginTop:28}}><button className="btn" onClick={()=>go("book")}>Book a Session <I n="arrow"/></button></div>
    </div>
  </section>;
}
