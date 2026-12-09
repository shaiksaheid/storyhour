import React,{useState,useEffect,useRef} from "react";
import {Av,LINES,Talky} from "../components/Voice";
import {hasV,speak} from "../lib/utils";
import {L} from "../assets";
import {Arm,Cheeks,Eyes,Feet,GO,INK,Props,Pup,RD,Smile,Str} from "../components/Puppets";
import {I} from "../components/Icon";
import {ACC,BENE,FACE,HAIR,HOW,LEVELS,OFFER,OUT,PF,SAFE,SKILLS,SKT,STEPS,WHO,WHY,WS,Z} from "../data";
import {Faq,Gal,Head,Num,Plans,R,Rows,Words} from "../components/Ui";
export function Hero({go,user}){const r=useRef();const [act,setAct]=useState(-1);const [txt,setTxt]=useState("");const [play,setPlay]=useState(false);
const tm=useRef(),tok=useRef(0),ti=useRef(0),busy=useRef(false);
const W2=[[19,150],[19,150],[24,190],[19,150],[22,170]];
const talk=(i,sound,done)=>{clearTimeout(tm.current);busy.current=true;const my=++ti.current;const L=LINES[i],ok=hasV(L.lang),t=ok?L.text:L.en;setAct(i);setTxt(t);
const t0=Date.now();const fin=()=>{if(my!==ti.current)return;tm.current=setTimeout(()=>{if(my!==ti.current)return;setAct(-1);busy.current=false;done&&done()},Math.max(450,3000-(Date.now()-t0)))};
if(sound&&window.speechSynthesis)speak(t,ok?L.lang:"en-IN",L.pitch,L.rate,fin);else tm.current=setTimeout(fin,Math.max(3200,t.length*65))};
const stop=()=>{tok.current++;ti.current++;clearTimeout(tm.current);try{speechSynthesis.cancel()}catch(e){}setAct(-1);setPlay(false);busy.current=false};
const run=(i,k)=>{if(k!==tok.current)return;if(i>4){setPlay(false);return}talk(i,true,()=>run(i+1,k))};
const start=()=>{if(play){stop();return}stop();const k=tok.current;setPlay(true);run(0,k)};
const click=i=>{stop();talk(i,true)};
useEffect(()=>{try{speechSynthesis.getVoices()}catch(e){}let n=0;const id=setInterval(()=>{if(!busy.current)talk(n++%5,false)},7000);return()=>{clearInterval(id);clearTimeout(tm.current);try{speechSynthesis.cancel()}catch(e){}}},[]);
const mv=e=>{const b=r.current.getBoundingClientRect();const x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;r.current.style.setProperty("--ry",x*22+"deg");r.current.style.setProperty("--rx",-y*8+"deg")};
return <><section className="hero"><img className="ill" data-px=".14" src={L} alt=""/>
<span className="fl" style={{left:"12%",top:"52%",color:GO}}><I n="star"/></span><span className="fl" style={{right:"12%",top:"38%",color:RD,animationDelay:"-2s"}}><I n="star"/></span><span className="fl" style={{right:"5%",top:"72%",color:GO,fontSize:20,animationDelay:"-4s"}}><I n="star"/></span>
<div className="w c" data-px="-.05" style={{maxWidth:720}}><a className="ann" onClick={()=>go("book")}><b>New</b> Design Technology Studio: design your own puppet <I n="arrow"/></a><br/><span className="tag">Indian stories · Audio · Puppets</span>
<h1>Stories that move.<br/><span className="hl">Language that lasts.</span></h1>
<p className="lead">Puppet shows, audiobooks and storytelling workshops that help children fall in love with Indian stories and grow in English, Hindi and Telugu.</p>
<button className="btn" onClick={()=>go("book")}>Book a Session <I n="arrow"/></button><button className="btn y" onClick={()=>go("shop")}>Explore Stories</button>{!user&&<div className="alr">Already have an account? <a onClick={()=>go("signin")}>Sign in</a></div>}</div>
<div className="scene" ref={r} onPointerMove={mv} onPointerLeave={()=>{r.current.style.setProperty("--ry","0deg");r.current.style.setProperty("--rx","0deg")}}>
<div className="rig">{[0,1,2,3,4].map(i=><div className={"pz"+(act===i?" talk":"")} key={i} onClick={()=>click(i)} style={{"--z":Z[i]+"px"}}><Pup k={i} w={`min(${W2[i][0]}vw,${W2[i][1]}px)`}/></div>)}</div>{act>=0&&<b className="bub" key={act} style={{left:`clamp(115px,${[14,31,50,69,86][act]}%,calc(100% - 115px))`}}>{txt}</b>}</div>
<div className="c" style={{padding:"10px 0 18px",position:"relative",zIndex:3}}><button className="btn s" onClick={start}><I n={play?"stop":"vol"}/> {play?"Stop":"Hear the puppets"}</button><p className="hint">or tap any puppet to hear it speak</p></div></section>
<div className="mq"><div>{[0,1,2,3].map(k=><React.Fragment key={k}><span>English</span><I n="star"/><span>हिन्दी</span><I n="star"/><span>తెలుగు</span><I n="star"/><span>Puppet Shows</span><I n="star"/><span>Audiobooks</span><I n="star"/></React.Fragment>)}</div></div></>}
export function Resume(){const r=useRef();const mv=e=>{const b=r.current.getBoundingClientRect();const x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;r.current.style.transform=`perspective(900px) rotateY(${x*10}deg) rotateX(${-y*8}deg)`};
return <div className="rs-w rv"><div className="rs" ref={r} onPointerMove={mv} onPointerLeave={()=>r.current.style.transform=""}><i className="pin"/>
<div className="rh"><div className="pp" style={{width:62,height:62}}><Pup k={1} w="46px" crop/></div><div><b>Your Name</b><small>Young Storyteller · Story Hour</small></div></div>
<h4>Experience</h4><div className="ex"><b>Story Hour</b><span>Puppet theatre and audio storytelling</span><ul><li>Narrated Indian folk tales and mythology to a live audience</li><li>Performed with puppets in English, Hindi and Telugu</li><li>Led story retelling and role-play with new friends</li></ul></div>
<h4>Skills</h4><div className="chips">{["Public speaking","Active listening","Creative storytelling","Teamwork","Cultural literacy"].map(s=><span key={s}>{s}</span>)}</div>
<h4>Languages</h4>{[["English",92],["हिन्दी",78],["తెలుగు",74]].map(l=><div className="bar" key={l[0]}><span>{l[0]}</span><div><i style={{"--w":l[1]+"%"}}/></div></div>)}
<span className="stamp">Skill unlocked</span></div></div>}
export function Home({go,ph,addNews,user}){return <><Hero go={go} user={user}/>
<section className="band" style={{paddingBottom:30}}><div className="w c"><div className="stats rv">{[[3,"Languages"],[5,"Ways to engage"],[4,"Skills built"]].map((s,i)=><div key={i}><b><Num to={s[0]}/></b><span>{s[1]}</span></div>)}</div></div></section>
<section className="band b1"><div className="w"><Head tag="What is Story Hour" t="A digital home for Indian storytelling"/>
<p className="big"><Words t="StoryHourGlobal is a digital storytelling platform that brings Indian mythology, culture, history and traditional stories to life through audio and live performances."/></p>
<p className="rv" style={{color:"var(--mu)"}}>In simple words, it is where people can listen to, experience and purchase traditional Indian stories as audiobooks, while exploring storytelling performances such as skits and puppet shows.</p></div></section>
<section className="band b3"><div className="w"><Head tag="How it works" t="Four steps to your first story"/>
<div className="path">{HOW.map((s,i)=><div className="rv" key={i}><h3>{i+1}. {s[0]}</h3><p>{s[1]}</p></div>)}</div>
<div className="c rv" style={{marginTop:28}}><button className="btn" onClick={()=>go("signin")}>Get started <I n="arrow"/></button><button className="btn y" onClick={()=>go("signin")}>I already have an account</button></div></div></section>
<section className="band" style={{paddingBottom:50}}><div className="w"><Head tag="Moments" t="A peek into Story Hour"/></div><Gal ph={ph}/><Gal rev ph={ph}/></section>
<section className="band b1"><div className="w"><Head tag="Why Story Hour" t="Stories are the best teacher"/>
{WHY.map((o,i)=><div className="row rv" style={R(i)} key={i}><span className="n">0{i+1}</span><div><h3>{o[0]}</h3><p>{o[1]}</p></div></div>)}</div></section>
<section className="band"><div className="w"><Head tag="What we offer" t="Five ways to engage"/><Rows a={OFFER}/></div></section>
<section className="band b1"><div className="w"><Head tag="Why become a storyteller" t="A stage for every child"/><Rows a={BENE}/></div></section>
<DesignStudio/>
<section className="band b1"><div className="w"><Head tag="Our workshops" t="Hands-on fun for young minds"/>
{WS.map((o,i)=><div className="row sh rv" style={R(i)} key={i}><Av k={o[2]}/><div className="mid"><h3>{o[0]}</h3><p>{o[1]}</p><div style={{marginTop:8,display:"flex",gap:6}}>{o[3].map(x=><span className="lg" key={x}>{x}</span>)}</div></div><button className="btn s y" onClick={()=>go("book")}>Enquire</button></div>)}</div></section>
<section className="band"><div className="w"><Head tag="Meet the puppets" t="Your new story friends"/><p className="hint c" style={{marginBottom:14}}>Tap a puppet to hear it speak</p>
{PF.map((o,i)=><div className="row sh rv" style={R(i)} key={i}><Av k={o[2]}/><div className="mid"><h3>{o[0]}</h3><p>{o[1]}</p></div></div>)}</div></section>
<section className="band b1"><div className="w"><Head tag="Story levels" t="Stories for every age"/>
{LEVELS.map((o,i)=><div className="row rv" style={R(i)} key={i}><span className="n">0{i+1}</span><div><h3>{o[0]} <span className="lg">{o[1]}</span></h3><p>{o[2]}</p></div></div>)}</div></section>
<section className="band"><div className="w"><Head tag="Who it is for" t="Made for curious listeners"/><Rows a={WHO}/></div></section>
<section className="band b3"><div className="w"><Head tag="Inside a session" t="What happens in a session"/>
<div className="path">{STEPS.map((s,i)=><div className="rv" key={i}><h3>{s[1]}</h3><p>{s[2]}</p></div>)}</div></div></section>
<section className="band"><div className="w"><Head tag="Language skills first" t="How puppets build skills"/>
<div className="path">{SKILLS.map((s,i)=><div className="rv" key={i}><h3>{s[1]}</h3><p>{s[2]}</p></div>)}</div></div></section>
<section className="band b1"><div className="w"><Head tag="Skills that speak" t="Your story, on paper"/><p style={{color:"var(--mu)"}}><Words t="Every session adds a real line of experience: stories told, languages spoken and confidence earned."/></p><Resume/></div></section>
<Safe/><PassHome go={go}/>
<section className="band"><div className="w"><Head tag="Questions" t="Good to know"/><Faq/></div></section>
<NewsBand addNews={addNews}/>
<section className="band cta"><div className="w c"><h2><Words t="Ready for your first Story Hour?"/></h2><p className="rv" style={{color:"var(--mu)"}}>Invite a puppet show or storytelling session into your home or classroom.</p><button className="btn rv" onClick={()=>go("book")}>Book a Session <I n="arrow"/></button></div></section></>}
export const Custom=({d})=>{const sk=SKT[d.sk],out=OUT[d.out],hr=d.hair,ac=d.acc,fc=d.face,hc="#2a1a1a",tr=out===GO?RD:GO;
return <svg viewBox="0 0 160 250" style={{width:"100%",height:"auto",display:"block"}}><Str/><rect x="61" y="180" width="17" height="48" rx="8" fill="#F5E9D0"/><rect x="82" y="180" width="17" height="48" rx="8" fill="#F5E9D0"/><Feet c="#7a3a14"/>
<path d="M50 104 Q80 94 110 104 L121 186 Q80 196 39 186Z" fill={out}/><path d="M39 186 Q80 196 121 186" stroke={tr} strokeWidth="5" fill="none"/><path d="M64 103 Q80 122 96 103" stroke={tr} strokeWidth="3" fill="none"/>
<Arm x1="52" y1="112" x2="36" y2="150" c={out} h={sk}/><Arm x1="108" y1="112" x2="124" y2="150" c={out} h={sk}/>
{hr===0&&<><ellipse cx="80" cy="62" rx="40" ry="42" fill={hc}/><circle cx="80" cy="20" r="13" fill={hc}/></>}{hr===1&&<circle cx="80" cy="28" r="10" fill={hc}/>}
{hr===2&&[[50,52],[62,34],[80,28],[98,34],[110,52],[46,72],[114,72]].map((p,i)=><circle key={i} cx={p[0]} cy={p[1]} r="14" fill={hc}/>)}
<circle cx="80" cy="66" r="33" fill={sk}/><path d={hr===2?"M50 56 Q80 30 110 56 Q80 44 50 56Z":"M47 62 Q80 22 113 62 Q80 46 47 62Z"} fill={hc}/><Eyes y={70}/><Cheeks y={80}/>
{fc===0&&<Smile y={82}/>}{fc===1&&<path d="M68 80 Q80 98 92 80Z" fill="#fff" stroke={INK} strokeWidth="2" strokeLinejoin="round"/>}{fc===2&&<ellipse cx="80" cy="86" rx="5" ry="6.5" fill={INK}/>}
{ac===1&&<path d="M54 40 L60 22 L70 36 L80 18 L90 36 L100 22 L106 40Z" fill={GO} stroke={RD} strokeWidth="2"/>}{ac===2&&<Props p="hp"/>}
{ac===3&&<g stroke={INK} strokeWidth="2.5" fill="#ffffff66"><circle cx="67" cy="70" r="10"/><circle cx="93" cy="70" r="10"/><line x1="77" y1="70" x2="83" y2="70"/></g>}</svg>};
export const Sw=({a,v,on,f})=><div className="sws">{a.map((c,i)=><button key={i} className={"sw"+(v===i?" on":"")} style={{background:c}} onClick={()=>on(i)} aria-label={f+" "+(i+1)}/>)}</div>;
export const Pl=({a,v,on})=><div className="pls">{a.map((c,i)=><button key={i} className={"pl"+(v===i?" on":"")} onClick={()=>on(i)}>{c}</button>)}</div>;
export function DesignStudio(){const [d,setD]=useState({sk:0,out:0,hair:0,acc:1,face:0});const set=(k,v)=>setD({...d,[k]:v});const rn=n=>Math.floor(Math.random()*n);
return <section className="band b3"><div className="w" style={{maxWidth:900}}><Head tag="Design Technology" t="Design your own puppet"/>
<p className="big"><Words t="Design Technology is a school-style subject at Story Hour where students design their own puppets, and in doing so build real skills for graphic design and anime or character design."/></p>
<div className="chips rv" style={{marginBottom:22}}>{["Shape and colour","Character design","Storyboarding","Graphic design basics","Anime-style characters"].map(s=><span key={s}>{s}</span>)}</div>
<div className="ds rv"><div className="dsp"><Talky k={1} text="Look at me! I was designed by you." extra="dsv"><Custom d={d}/></Talky></div>
<div className="dsc"><h4 className="cl">Skin tone</h4><Sw a={SKT} v={d.sk} on={i=>set("sk",i)} f="Skin"/><h4 className="cl">Outfit</h4><Sw a={OUT} v={d.out} on={i=>set("out",i)} f="Outfit"/><h4 className="cl">Hair</h4><Pl a={HAIR} v={d.hair} on={i=>set("hair",i)}/><h4 className="cl">Accessory</h4><Pl a={ACC} v={d.acc} on={i=>set("acc",i)}/><h4 className="cl">Expression</h4><Pl a={FACE} v={d.face} on={i=>set("face",i)}/>
<button className="btn s y" style={{marginTop:14}} onClick={()=>setD({sk:rn(4),out:rn(5),hair:rn(3),acc:rn(4),face:rn(3)})}>Surprise me</button></div></div></div></section>}
export function Safe(){return <section className="band b1"><div className="w"><Head tag="A safe space" t="Built for children and parents"/><Rows a={SAFE}/></div></section>}
export function PassHome({go}){return <section className="band b3"><div className="w"><Head tag="Story Pass" t="Unlock the full story library"/><p className="rv" style={{color:"var(--mu)"}}>Subscribe for unlimited audiobooks in English, Hindi and Telugu, plus new stories every month.</p><Plans onPick={()=>go("signin")}/></div></section>}

export function NewsBand({addNews}){const [em,setEm]=useState("");const [ok,setOk]=useState(false);return <section className="band b1"><div className="w c" style={{maxWidth:560}}><Head tag="Newsletter" t="New stories in your inbox" c/><p className="rv" style={{color:"var(--mu)"}}>Story ideas, workshop dates and new audiobooks for parents and teachers. Unsubscribe any time.</p>{ok?<p>Thank you! You are on the list.</p>:<form className="f" onSubmit={e=>{e.preventDefault();addNews&&addNews(em);setOk(true)}}><label>Email<input type="email" required value={em} onChange={e=>setEm(e.target.value)}/></label><button className="btn">Subscribe</button></form>}</div></section>}
