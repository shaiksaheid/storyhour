import React,{useState,useEffect,useRef} from "react";
import {hasV,speak} from "../lib/utils";
import {ART,L,PUPS} from "../assets";
import {GO,RD} from "../components/Puppets";
import {I} from "../components/Icon";
import {BENE,HOW,LEVELS,OFFER,SAFE,SKILLS,STEPS,WHO,WHY,WS} from "../data";
import {Faq,Gal,Head,Plans,R,Rows,Words} from "../components/Ui";
import {StoryArt} from "../components/StoryArt";

const REC=k=>import.meta.env.BASE_URL+"audio/"+k+".mp3";
const CAST=[
  {k:"rani",img:PUPS.rani,name:"Rani",role:"Story Host",desc:"Warm, expressive and ready to introduce music and timeless tales from around the world.",hp:248,hv:22.5,sx:"clamp(-10px,-0.7vw,-4px)",lang:"en-IN",text:"Namaste! Join us at Story Hour for puppets, music and global tales.",pitch:1.58,rate:1.0},
  {k:"ravana",img:PUPS.ravana,name:"Ravana",role:"Ten-Headed Scholar",desc:"Dramatic and theatrical, bringing ten voices and big lessons to the stage.",hp:292,hv:26.5,sx:"clamp(-32px,-2.2vw,-14px)",lang:"en-IN",text:"Ha ha! I am Ravana. Ten heads, ten stories, and I will tell them all to you!",pitch:1.46,rate:.96},
  {k:"sita",img:PUPS.sita,name:"Sita",role:"Voice of Grace",desc:"Gentle and poetic, helping children connect with Telugu, world stories and heritage.",hp:248,hv:22.5,sx:"clamp(-10px,-0.7vw,-4px)",lang:"te-IN",text:"నమస్తే పిల్లలూ!  నా పేరు సీత. స్టోరీ అవర్‌కి స్వాగతం! రండి, కథలు విందాం, కొత్త పదాలు నేర్చుకుందాం!",en:"Namaste! I am Sita. Welcome to Story Hour. Listen to tales and learn new words!",pitch:1.62,rate:1.0},
  {k:"rama",img:PUPS.rama,name:"Rama",role:"Hero of the Epic",desc:"Calm, kind and courageous — welcoming every young listener to Story Hour Global.",hp:288,hv:26.1,sx:"clamp(-34px,-2.4vw,-15px)",lang:"en-IN",text:"Hi! Welcome to the world of Story Hour Global!",pitch:1.64,rate:.98},
  {k:"lakshman",img:PUPS.lakshman,name:"Lakshman",role:"Loyal Adventurer",desc:"Energetic and devoted, sharing stories of friendship, duty and adventure.",hp:279,hv:25.2,sx:"clamp(-30px,-2.1vw,-13px)",lang:"en-IN",text:"I am Lakshman. Our stories are full of courage, friendship and adventure!",pitch:1.54,rate:1.0},
  {k:"hanuman",img:PUPS.hanuman,name:"Hanuman",role:"Mighty Storyteller",desc:"Playful and fearless, leading children on joyful adventures in Hindi and English.",hp:292,hv:26.6,sx:"clamp(-40px,-2.8vw,-18px)",lang:"hi-IN",text:"नमस्ते बच्चों! मैं हनुमान हूँ। आओ, मेरे साथ कहानियों की दुनिया में उड़ो!",en:"Namaste children! I am Hanuman. Come, fly with me into the world of stories!",pitch:1.56,rate:1.0}
];
const STAGE_ORDER=[0,2,4,3,5,1];

function playCastLine(i,sound,audRef,onDone,onBlocked){
  const p=CAST[i];
  const ok=!p.en||hasV(p.lang);
  const t=p.text;
  if(!sound)return{t,timerMs:Math.max(3200,t.length*70)};
  let used=false;
  const tts=()=>{
    if(used)return;
    used=true;
    speak(ok?p.text:p.en,ok?p.lang:"en-IN",p.pitch,p.rate,onDone,onBlocked);
  };
  try{
    const a=new Audio(REC(p.k));
    audRef.current=a;
    a.onended=onDone;
    a.onerror=tts;
    const pr=a.play();
    pr&&pr.catch&&pr.catch(err=>{
      if(err&&err.name==="NotAllowedError"){onBlocked&&onBlocked()}
      else tts();
    });
  }catch(e){tts()}
  return{t,timerMs:0};
}

export function Hero({go,user}){
  const st=useRef(),els=useRef([]);
  const [open,setOpen]=useState(false);
  const [act,setAct]=useState(-1);
  const [txt,setTxt]=useState("");
  const [bx,setBx]=useState(300);
  const tm=useRef(),ti=useRef(0),aud=useRef(),auto=useRef(),openedRef=useRef(false),pendingRama=useRef(false),openTm=useRef();

  const stop=()=>{
    ti.current++;
    clearTimeout(tm.current);
    try{speechSynthesis.cancel()}catch(e){}
    if(aud.current){try{aud.current.pause()}catch(e){}aud.current=null}
    setAct(-1);
  };

  const say=(i,sound,fromGesture)=>{
    stop();
    if(fromGesture)pendingRama.current=false;
    const my=++ti.current;
    const p=CAST[i];
    const t=p.text;
    setAct(i);
    setTxt(t);
    try{const r=els.current[i].getBoundingClientRect(),s=st.current.getBoundingClientRect();setBx(r.left-s.left+r.width/2)}catch(e){}
    const end=()=>{if(my!==ti.current)return;tm.current=setTimeout(()=>{if(my===ti.current)setAct(-1)},500)};
    const t0=Date.now();
    const fin=()=>setTimeout(end,Math.max(0,3000-(Date.now()-t0)));
    const res=playCastLine(i,sound,aud,fin,()=>{if(i===3)pendingRama.current=true});
    if(!sound){tm.current=setTimeout(end,res.timerMs)}
  };

  const openIt=sound=>{
    if(openedRef.current)return;
    openedRef.current=true;
    clearTimeout(auto.current);
    setOpen(true);
    openTm.current=setTimeout(()=>say(3,sound),950);
  };

  useEffect(()=>{
    try{speechSynthesis.getVoices()}catch(e){}
    const onScroll=()=>{if(window.scrollY>8)openIt(true)};
    const onUnlock=e=>{
      if(!pendingRama.current)return;
      if(e&&e.target&&e.target.closest&&e.target.closest(".p3"))return;
      pendingRama.current=false;
      say(3,true,true);
    };
    window.addEventListener("scroll",onScroll,{passive:true});
    window.addEventListener("pointerdown",onUnlock,{passive:true});
    window.addEventListener("keydown",onUnlock);
    auto.current=setTimeout(()=>openIt(true),4500);
    return()=>{
      clearTimeout(auto.current);clearTimeout(openTm.current);clearTimeout(tm.current);
      window.removeEventListener("scroll",onScroll);
      window.removeEventListener("pointerdown",onUnlock);
      window.removeEventListener("keydown",onUnlock);
      try{speechSynthesis.cancel()}catch(e){}
    };
  },[]);

  const P3=i=>{
    const p=CAST[i];
    return <div key={p.k} ref={e=>els.current[i]=e} className={"p3"+(act===i?" talk":"")+(open?" on":"")} style={{"--hp":p.hp+"px","--hv":p.hv+"vw","--sx":p.sx,"--d":(i*-.9)+"s"}} onClick={()=>open&&say(i,true,true)} role="button" tabIndex={0} aria-label={"Hear "+p.name} onKeyDown={e=>e.key==="Enter"&&open&&say(i,true,true)}>
      <i className="str"/><img src={p.img} alt={p.name+" puppet"} draggable="false"/><span className="nm">{p.name}</span>
    </div>;
  };

  return <section className="hero">
    <img className="ill" data-px=".14" src={L} alt=""/>
    <span className="fl fl-l" style={{left:"12%",top:"52%",color:GO}}><I n="star"/></span>
    <span className="fl fl-r" style={{right:"12%",top:"38%",color:RD,animationDelay:"-2s"}}><I n="star"/></span>
    <div className="w c" data-px="-.05" style={{maxWidth:760}}>
      <a className="ann" onClick={()=>go("book")}><b>New</b> Live Puppet Shows &amp; Storytelling Workshops <I n="arrow"/></a><br/>
      <span className="tag">Global stories · Audio · Puppets</span>
      <h1>Stories that move.<br/><span className="hl">Language that lasts.</span></h1>
      <p className="lead">Puppet shows, audiobooks and storytelling workshops that help children fall in love with global stories and grow in English, Hindi and Telugu.</p>
      <button className="btn" onClick={()=>go("book")}>Book a Session <I n="arrow"/></button>
      <button className="btn y" onClick={()=>go("shop")}>Explore Stories</button>
      {!user&&<div className="alr">Already have an account? <a onClick={()=>go("signin")}>Sign in</a></div>}
    </div>
    <div className="theatre" ref={st} onMouseEnter={()=>openIt(true)} onPointerEnter={()=>openIt(true)} onTouchStart={()=>openIt(true)}>
      <div className="valance"/><div className="backdrop"/>
      <div className="row3">{STAGE_ORDER.map(P3)}</div><div className="tfloor"/>
      <div className={"curtain l"+(open?" open":"")}/><div className={"curtain r"+(open?" open":"")}/>
      {act>=0&&<b className="bub" key={act} style={{left:`clamp(115px,${bx}px,calc(100% - 115px))`}}>{txt}</b>}
      <div className={"cplaque"+(open?" gone":"")}><button className="btn" onClick={()=>openIt(true)}>Open the curtains</button></div>
    </div>
    <div className="c" style={{padding:"14px 0 20px",position:"relative",zIndex:3}}>
      <button className="btn s" onClick={()=>open?say(3,true,true):openIt(true)}><I n="vol"/> {open?"Replay welcome":"Open with sound"}</button>
      <p className="hint">Tap any puppet to hear it speak</p>
    </div>
  </section>;
}

function HeroFriends(){
  const [act,setAct]=useState(-1);
  const tm=useRef(),ti=useRef(0),aud=useRef();
  const stop=()=>{
    ti.current++;clearTimeout(tm.current);
    try{speechSynthesis.cancel()}catch(e){}
    if(aud.current){try{aud.current.pause()}catch(e){}aud.current=null}
    setAct(-1);
  };
  const speakFriend=i=>{
    stop();
    const my=++ti.current;
    setAct(i);
    const fin=()=>{if(my===ti.current)tm.current=setTimeout(()=>{if(my===ti.current)setAct(-1)},350)};
    playCastLine(i,true,aud,fin);
  };
  useEffect(()=>()=>{clearTimeout(tm.current);if(aud.current){try{aud.current.pause()}catch(e){}}},[]);
  return <div className="grid3">
    {STAGE_ORDER.map((idx,pos)=>{
      const p=CAST[idx],on=act===idx;
      return <div className={"card pcard rv"+(on?" talk":"")} style={R(pos)} key={p.k} onClick={()=>speakFriend(idx)} role="button" tabIndex={0} onKeyDown={e=>e.key==="Enter"&&speakFriend(idx)} aria-label={"Hear "+p.name}>
        <div className="pav"><img src={p.img} alt={p.name+" puppet"}/><span className="vi"><I n="vol"/></span></div>
        <div className="pbody">
          <span className="lg">{p.role}</span>
          <h3>{p.name}</h3>
          <p>{p.desc}</p>
        </div>
      </div>;
    })}
  </div>;
}

const LEARN_SKILLS=[
  {
    k:"writing",icon:"book",title:"Story Writing",sub:"Craft plots, heroes & worlds",art:"dreaming",
    points:["Structure a gripping beginning, middle & joyful ending","Invent memorable characters, conflicts and dialogue","Turn everyday imagination into short illustrated scripts"],
    prompt:"Imagine a tiny brass key falls out of an old storybook. Which door does it open?",
    bars:[["Plot & Structure",94],["Character Craft",90],["Creative Flow",96]]
  },
  {
    k:"narration",icon:"mic",title:"Voice & Narration",sub:"Bring every character alive",art:"flyingBoy",
    points:["Modulate pitch, pace and pauses for suspense or laughter","Switch smoothly between narrator and character voices","Use expressive breathing and clear diction while reading"],
    prompt:"Read one line twice: first like a shy mouse, then like a cheerful royal announcer!",
    bars:[["Voice Expression",95],["Pacing & Rhythm",88],["Character Voices",92]]
  },
  {
    k:"speaking",icon:"chat",title:"Speaking Skills",sub:"Speak boldly on any stage",art:"wsTheatre",
    points:["Present stories in front of peers with warmth and eye contact","Overcome shyness through playful group retelling","Answer questions and improvise confidently in conversation"],
    prompt:"Introduce your favourite story hero in 3 exciting sentences without looking at notes!",
    bars:[["Stage Confidence",96],["Clarity & Fluency",91],["Audience Spark",89]]
  },
  {
    k:"visual",icon:"sun",title:"Visualization Skills",sub:"See stories before writing them",art:"flying",
    points:["Paint vivid mental scenes using colour, sound and movement","Storyboard sequences frame-by-frame like an illustrator","Translate rich mental pictures into descriptive language"],
    prompt:"Close your eyes for 10 seconds: picture a floating market in the clouds. Name 3 colours and 2 sounds!",
    bars:[["Mental Imagery",95],["Scene Detail",92],["Visual Thinking",90]]
  },
  {
    k:"listening",icon:"head",title:"Active Listening",sub:"Catch details across languages",art:"reading",
    points:["Follow longer narratives, clues and turning points attentively","Absorb natural vocabulary in English, Hindi and Telugu","Recognize emotion, tone and cultural cues in spoken tales"],
    prompt:"Listen for the turning point in a tale and retell what changed the hero’s mind!",
    bars:[["Focus & Recall",93],["Word Curiosity",91],["Empathy & Tone",94]]
  },
  {
    k:"global",icon:"globe",title:"Global Storytelling",sub:"Explore cultures with pride",art:"wsCircle",
    points:["Discover folklore, epics and wisdom from India and the world","Compare values, festivals and traditions across communities","Build curiosity, respect and pride in multilingual heritage"],
    prompt:"Pick a festival or family tradition you love and turn its origin into a 1-minute tale!",
    bars:[["Cultural Literacy",95],["Multilingual Ear",88],["World Curiosity",96]]
  }
];

export function Resume({go}){
  const r=useRef();
  const [idx,setIdx]=useState(0);
  const s=LEARN_SKILLS[idx];
  const mv=e=>{const b=r.current.getBoundingClientRect();const x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;r.current.style.transform=`perspective(1000px) rotateY(${x*5}deg) rotateX(${-y*4}deg)`};

  return <div className="learn-grid">
    <div className="learn-left rv">
      <StoryArt kind="flying" className="learn-hero-art"/>
      <div className="skill-grid">
        {LEARN_SKILLS.map((sk,i)=>(
          <button type="button" key={sk.k} className={"sk-card"+(idx===i?" on":"")} onClick={()=>setIdx(i)}>
            <span className={"ib ib"+(i%4)}><I n={sk.icon}/></span>
            <div className="sk-copy">
              <b>{sk.title}</b>
              <small>{sk.sub}</small>
            </div>
            <span className="sk-arrow"><I n="arrow"/></span>
          </button>
        ))}
      </div>
    </div>

    <div className="rs-w rv">
      <div className="learn-card" ref={r} onPointerMove={mv} onPointerLeave={()=>r.current.style.transform=""}>
        <div className="learn-ribbon">StoryHour Creative Curriculum · Listen · Imagine · Fly</div>
        <div className="learn-head">
          <div className="learn-title">
            <span className={"ib ib"+(idx%4)}><I n={s.icon}/></span>
            <div>
              <span className="lg" style={{marginBottom:4}}>Skill 0{idx+1} · Unlocked</span>
              <h3>{s.title}</h3>
              <small>{s.sub}</small>
            </div>
          </div>
          <img key={s.k} src={ART[s.art]||ART.flying} alt={s.title} className="learn-ill"/>
        </div>

        <div className="learn-pts">
          <h4>What Children Practice</h4>
          <ul>
            {s.points.map(pt=><li key={pt}><I n="check"/><span>{pt}</span></li>)}
          </ul>
        </div>

        <div className="learn-prompt">
          <b>Try This Creative Prompt</b>
          <p>{s.prompt}</p>
        </div>

        <div className="learn-bars">
          {s.bars.map(b=><div className="bar" key={b[0]}><span>{b[0]}</span><div><i style={{"--w":b[1]+"%"}}/></div></div>)}
        </div>

        <div className="learn-foot">
          <button type="button" className="btn s" onClick={()=>go&&go("book")}>Join a Workshop <I n="arrow"/></button>
          <button type="button" className="btn s y" onClick={()=>setIdx((idx+1)%LEARN_SKILLS.length)}>Next Skill <I n="arrow"/></button>
        </div>
      </div>
    </div>
  </div>;
}

export function Home({go,ph,addNews,user}){
  return <>
    <Hero go={go} user={user}/>
    <section className="band b1"><div className="w wide split">
      <div>
        <Head tag="What is Story Hour" t="A digital home for global storytelling"/>
        <p className="big"><Words t="StoryHourGlobal is a global storytelling platform that brings world folklore, history, culture and beloved Indian epics to life through audio and live performances."/></p>
        <p className="rv" style={{color:"var(--mu)"}}>In simple words, it is where children and families can listen to, experience and explore stories from India and around the world as audiobooks, skits and puppet shows.</p>
      </div>
      <div className="rv"><StoryArt kind="listening"/></div>
    </div></section>
    <section className="band b3"><div className="w wide"><Head tag="How it works" t="Four steps to your first story"/>
      <div className="grid2">{HOW.map((s,i)=><div className="card rv" style={R(i)} key={i}><span className="n">0{i+1}</span><div><h3>{s[0]}</h3><p>{s[1]}</p></div></div>)}</div>
      <div className="c rv" style={{marginTop:28}}><button className="btn" onClick={()=>go("signin")}>Get started <I n="arrow"/></button><button className="btn y" onClick={()=>go("signin")}>I already have an account</button></div></div></section>
    <section className="band" style={{paddingBottom:50}}><div className="w"><Head tag="Moments" t="A peek into Story Hour"/></div><Gal ph={ph}/></section>
    <section className="band b1"><div className="w wide"><Head tag="Why Story Hour" t="Stories are the best teacher"/>
      <div className="grid3">{WHY.map((o,i)=><div className="card rv" style={R(i)} key={i}><span className="n">0{i+1}</span><div><h3>{o[0]}</h3><p>{o[1]}</p></div></div>)}</div></div></section>
    <section className="band"><div className="w wide"><Head tag="What we offer" t="Five ways to engage"/><Rows a={OFFER}/></div></section>
    <section className="band b1"><div className="w wide"><Head tag="Why become a storyteller" t="A stage for every child"/><Rows a={BENE} cols={3}/></div></section>
    <section className="band b3"><div className="w wide">
      <div className="split" style={{marginBottom:20}}>
        <div><Head tag="Our workshops" t="Hands-on fun for young minds"/><p className="rv" style={{color:"var(--mu)"}}>Interactive sessions where children listen, craft puppets, speak across languages and build stage confidence together.</p></div>
        <div className="rv"><StoryArt kind="ramayanaScene" className="ws-head-art"/></div>
      </div>
      <div className="grid2">{WS.map((o,i)=><div className="card wcard rv" style={R(i)} key={i}><div className="ws-art"><img src={ART[o[2]]||ART.wsCircle} alt={o[0]} loading="lazy"/></div><div className="mid"><h3>{o[0]}</h3><p>{o[1]}</p><div style={{marginTop:6,display:"flex",gap:6,flexWrap:"wrap"}}>{o[3].map(x=><span className="lg" key={x}>{x}</span>)}</div><button className="btn s y" style={{marginTop:8,marginLeft:0}} onClick={()=>go("book")}>Book a Session</button></div></div>)}</div></div></section>
    <section className="band"><div className="w wide"><Head tag="Meet the puppets" t="Your new story friends" c/><p className="hint c" style={{marginBottom:22}}>Tap any puppet to hear it speak</p><HeroFriends/></div></section>
    <section className="band b1"><div className="w wide"><Head tag="Story levels" t="Stories for every age"/>
      <div className="grid3">{LEVELS.map((o,i)=><div className="card rv" style={R(i)} key={i}><span className="n">0{i+1}</span><div><h3>{o[0]}</h3><span className="lg" style={{marginBottom:6}}>{o[1]}</span><p>{o[2]}</p></div></div>)}</div></div></section>
    <section className="band"><div className="w wide"><Head tag="Who it is for" t="Made for curious listeners"/><Rows a={WHO}/></div></section>
    <section className="band b3"><div className="w wide"><Head tag="Inside a session" t="What happens in a session"/>
      <div className="grid3">{STEPS.map((s,i)=><div className="card rv" style={R(i)} key={i}><span className={"ib ib"+(i%4)}><I n={s[0]}/></span><div><h3>{s[1]}</h3><p>{s[2]}</p></div></div>)}</div></div></section>
    <section className="band"><div className="w wide"><Head tag="Language skills first" t="How puppets build skills"/>
      <div className="grid2">{SKILLS.map((s,i)=><div className="card rv" style={R(i)} key={i}><span className={"ib ib"+(i%4)}><I n={s[0]}/></span><div><h3>{s[1]}</h3><p>{s[2]}</p></div></div>)}</div></div></section>
    <section className="band b1"><div className="w wide"><Head tag="What you will learn" t="Creative skills that come alive"/><p style={{color:"var(--mu)",maxWidth:650}}><Words t="Every StoryHour session nurtures real-world superpowers — from story writing and expressive narration to vivid visualization and confident speaking. Tap any skill to explore!"/></p><Resume go={go}/></div></section>
    <Safe/><PassHome go={go}/>
    <section className="band"><div className="w"><Head tag="Questions" t="Good to know"/><Faq/></div></section>
    <NewsBand addNews={addNews}/>
    <section className="band cta"><div className="w c"><h2><Words t="Ready for your first Story Hour?"/></h2><p className="rv" style={{color:"var(--mu)"}}>Invite a puppet show or storytelling session into your home or classroom.</p><button className="btn rv" onClick={()=>go("book")}>Book a Session <I n="arrow"/></button></div></section>
  </>;
}

export function Safe(){return <section className="band b1"><div className="w wide"><Head tag="A safe space" t="Built for children and parents"/><Rows a={SAFE} cols={3}/></div></section>}
export function PassHome({go}){return <section className="band b3"><div className="w wide"><Head tag="Story Pass" t="Unlock the full story library"/><p className="rv" style={{color:"var(--mu)"}}>Subscribe for unlimited audiobooks in English, Hindi and Telugu, plus new stories every month.</p><Plans onPick={()=>go("signin")}/></div></section>}
export function NewsBand({addNews}){const [em,setEm]=useState("");const [ok,setOk]=useState(false);return <section className="band b1"><div className="w c" style={{maxWidth:560}}><Head tag="Newsletter" t="New stories in your inbox" c/><p className="rv" style={{color:"var(--mu)"}}>Story ideas, workshop dates and new audiobooks for parents and teachers. Unsubscribe any time.</p>{ok?<p>Thank you! You are on the list.</p>:<form className="f" onSubmit={e=>{e.preventDefault();addNews&&addNews(em);setOk(true)}}><label>Email<input type="email" required value={em} onChange={e=>setEm(e.target.value)}/></label><button className="btn">Subscribe</button></form>}</div></section>}
