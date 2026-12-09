import React,{useState,useEffect,useRef} from "react";
import {Cv,Words} from "../components/Ui";
import {Troupe} from "../components/Voice";
import {I} from "../components/Icon";
export function Shop({items,add}){return <section className="band b1" style={{minHeight:"80vh",paddingTop:120}}><div className="w"><div className="c rv"><span className="tag">Sales</span><h2><Words t="Stories & Shows"/></h2><p style={{color:"var(--mu)"}}>Audiobooks and live performances for every listener.</p></div>
<Troupe items={[[6,"book",0,17,125],[0,"hp",50,20,150],[5,"book",0,17,125]]} max={440}/>
{items.map((p,i)=><div className="row sh rv" key={p.id}><Cv p={p.puppet}/><div className="mid"><span className="lg">{p.lang}</span><h3 style={{margin:"6px 0 2px"}}>{p.title}</h3><p>{p.desc}</p></div><div className="c"><div className="pr">₹{p.price}</div><button className="btn s" onClick={()=>add(p)}><I n="cart"/> Add</button></div></div>)}</div></section>}
