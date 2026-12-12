import React,{useState,useRef} from "react";
import {ART} from "../assets";
import {I} from "../components/Icon";
import {Head,R,Words} from "../components/Ui";

const ROLES=[
  {id:"Narrator",title:"Narrator",months:"6 modules · 1 per month",outcome:"Confident voice",desc:"Master vocal modulation, pacing, character accents, and expressive storytelling for audio & stage."},
  {id:"Writer",title:"Writer",months:"6 modules · 1 per month",outcome:"Stories & scripts",desc:"Learn plot structure, dialogue, creative drafting, and turning real-world ideas into engaging scripts."},
  {id:"Narrator + Writer",title:"Narrator + Writer",months:"Both sets of modules",outcome:"Complete storyteller",desc:"Combine writing and voice artistry — write your own scripts and perform them with full command."}
];

const JOURNEY_STEPS=[
  {tag:"Months 1 – 6",t:"6 Monthly Modules",d:"One role-focused module per month (Narrator, Writer, or both), ending with an evaluated test."},
  {tag:"Every Month",t:"Doubt & Mid-Month Sessions",d:"1st Saturday live doubt-clarification session plus mid-month interactive practice & feedback sessions."},
  {tag:"Month 7",t:"DIY Puppet Kit Delivered",d:"Your StoryHour DIY Puppet Kit arrives at your doorstep to design and learn puppet craft."},
  {tag:"Month 8",t:"Project: Research & Draft",d:"Receive an assigned global or story topic, research it playfully, and draft your script."},
  {tag:"Month 9",t:"Create Puppet & Partner",d:"Build your final project puppet and team up with a cohort partner to rehearse together."},
  {tag:"Month 10 · Finale",t:"Podcast & Certificate",d:"Record your podcast (YouTube with real name if approved) + Course Completion Certificate.",fin:true}
];

const WHY_COURSE=[
  ["globe","Playful Global Literacy","Helps children understand global news, cultures, and real-world events through curiosity rather than dry textbooks."],
  ["mic","Voice, Writing & Visual Thinking","Develops communication from three angles: writing scripts, visualizing scenes, and performing on microphone."],
  ["users","Real Peer Collaboration","In Months 8–10, learners team up with a partner student to co-create puppets, rehearse dialogues, and host a podcast."],
  ["award","Published Credit & Certificate","Graduates earn an official Course Completion Certificate and can be featured on StoryHour YouTube with their real name."]
];

const SCOREBOARD=[
  {rank:1,nick:"StarNarrator",role:"Narrator + Writer",m6:"98%",badge:"Gold Quill"},
  {rank:2,nick:"SkyTales",role:"Writer",m6:"95%",badge:"Plot Master"},
  {rank:3,nick:"KapiVoice",role:"Narrator",m6:"94%",badge:"Voice Spark"},
  {rank:4,nick:"LotusReader",role:"Narrator + Writer",m6:"92%",badge:"Rising Star"}
];

export function Skill2027({add,go,user}){
  const [role,setRole]=useState("");
  const chosenRole=role||"Narrator + Writer";
  const [f,setF]=useState({
    name:(user&&user.nick)||"",
    email:(user&&user.email)||"",
    nick:"",
    phone:"",
    address:""
  });
  const [ok,setOk]=useState(false);
  const formRef=useRef();
  const scrollForm=()=>formRef.current&&formRef.current.scrollIntoView({behavior:"smooth"});
  const set=k=>e=>setF({...f,[k]:e.target.value});

  const submitEnroll=e=>{
    e.preventDefault();
    add&&add({
      id:Date.now(),
      name:f.name+" ("+f.nick+")",
      email:f.email,
      type:"Skill Dev 2027 · "+chosenRole,
      lang:"May 2027 Cohort",
      date:"2027-05-01",
      note:"DIY Kit Delivery: "+f.address
    });
    setOk(true);
  };

  return <>
    <section className="band b3" style={{paddingTop:120}}>
      <div className="w wide sk27-hero">
        <div className="rv">
          <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:12}}>
            <span className="lg" style={{background:"var(--rd)",color:"#fff",borderColor:"var(--rd)"}}>New · Starts May 2027</span>
            <span className="lg">10-Month Flagship Program</span>
          </div>
          <h1 style={{fontSize:"clamp(1.9rem,4vw,2.9rem)",marginBottom:10}}>2027 Skill Edition:<br/><span className="hl">10-Month Storyteller Program</span></h1>
          <p className="big" style={{marginBottom:12}}>Think, write, design puppets, collaborate with a partner, and publish your own podcast on YouTube.</p>
          <p style={{color:"var(--mu)",marginBottom:18}}>
            Six months of role-based modules &amp; monthly tests with a kid-safe Nickname Scoreboard, <b>1st Saturday doubt-clarification + mid-month live sessions</b>, a doorstep <b>DIY Puppet Kit</b> in Month 7, research &amp; partner puppet creation in Months 8–9, and a published podcast + completion certificate in Month 10.
          </p>
          <div className="sk27-pricebox">
            <div>
              <small>Complete 10-Month Program + DIY Puppet Kit Delivery</small>
              <b>₹20,000</b>
            </div>
            <button className="btn" onClick={scrollForm}>Enroll for May 2027 <I n="arrow"/></button>
          </div>
        </div>
        <div className="rv" style={{textAlign:"center"}}>
          <img src={ART.courseStorytellers} alt="Young writers and storytellers collaborating" className="sk27-hero-img art-float"/>
        </div>
      </div>
    </section>

    <section className="band">
      <div className="w wide">
        <Head tag="Why this course" t="Curious minds become confident creators"/>
        <p style={{color:"var(--mu)",maxWidth:680,marginBottom:18}}>Why join a 10-month journey instead of a single weekend class? Real confidence grows step by step — combining monthly practice, hands-on craft, global curiosity, and a real stage at the end.</p>
        <div className="grid2">
          {WHY_COURSE.map((o,i)=>(
            <div className="card rv" style={R(i)} key={o[1]}>
              <span className={"ib ib"+(i%4)}><I n={o[0]==="users"?"smile":o[0]}/></span>
              <div><h3>{o[1]}</h3><p>{o[2]}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="band b1">
      <div className="w wide">
        <Head tag="Months 1 to 6" t="Choose your storyteller role"/>
        <p style={{color:"var(--mu)",maxWidth:700,marginBottom:18}}>
          Members register, choose a role, and complete <b>6 monthly modules</b>. Every month includes a <b>1st Saturday doubt-clarification session</b>, <b>mid-month guided practice sessions</b>, and an admin-evaluated test.
        </p>
        <div className="grid3 rv">
          {ROLES.map((r,i)=>(
            <div key={r.id} className={"card sk27-role"+(role===r.id?" on":"")} onClick={()=>setRole(r.id)} role="button" tabIndex={0}>
              <span className="lg">{r.months}</span>
              <h3 style={{marginTop:10}}>{r.title}</h3>
              <p style={{marginBottom:12}}>{r.desc}</p>
              <div className="sk27-out">Outcome: <b>{r.outcome}</b></div>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="band">
      <div className="w wide">
        <Head tag="10-Month Roadmap" t="Month by month journey"/>
        <div className="grid3 sk27-grid rv">
          {JOURNEY_STEPS.map(x=>(
            <div key={x.tag} className={"sk27-step"+(x.fin?" fin":"")}>
              <span className="lg">{x.tag}</span>
              <h3>{x.t}</h3>
              <p>{x.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="band b3">
      <div className="w wide split">
        <div className="rv"><img src={ART.courseDiyKit} alt="Children designing puppets with StoryHour DIY kit" className="sart-img"/></div>
        <div>
          <Head tag="Months 7 to 9" t="DIY Puppet Kit, Research & Partner Build"/>
          <p className="big">Hands-on design meets independent research and teamwork.</p>
          <p style={{color:"var(--mu)"}}>In <b>Month 7</b>, we deliver a complete DIY Puppet Kit right to your home so kids design and assemble characters from scratch. In <b>Month 8</b>, each child receives a project topic to research and draft. In <b>Month 9</b>, they create their project puppet and collaborate with a partner student to shape a shared story.</p>
        </div>
      </div>
    </section>

    <section className="band">
      <div className="w wide split">
        <div>
          <Head tag="Month 10 · Finale" t="Podcast Performance, YouTube & Certificate"/>
          <p className="big">Helping young minds understand global news in a playful, creative way.</p>
          <p style={{color:"var(--mu)"}}>In the <b>10th month</b>, partners perform a lively podcast episode around their project topic using their voices and handmade puppets. Approved episodes are published on the official <b>StoryHour YouTube channel with their real name</b>, and every graduate receives a <b>Course Completion Certificate</b>.</p>
        </div>
        <div className="rv"><img src={ART.coursePodcast} alt="Kids recording podcast with puppets and certificate" className="sart-img"/></div>
      </div>
    </section>

    <section className="band b1">
      <div className="w wide">
        <Head tag="Evaluated Monthly · Privacy First" t="Nickname Scoreboard"/>
        <p style={{color:"var(--mu)",maxWidth:650,marginBottom:16}}>Monthly module tests are evaluated by our team and celebrated on a safe leaderboard using <b>nicknames only</b> — keeping children protected while sparking healthy excitement.</p>
        <div className="tw rv">
          <table>
            <thead><tr><th>Rank</th><th>Student Nickname</th><th>Selected Role</th><th>Modules 1–6 Score</th><th>Milestone</th></tr></thead>
            <tbody>
              {SCOREBOARD.map(s=>(
                <tr key={s.nick}>
                  <td><b>#{s.rank}</b></td>
                  <td><b>{s.nick}</b></td>
                  <td><span className="lg">{s.role}</span></td>
                  <td><b style={{color:"var(--rd)"}}>{s.m6}</b></td>
                  <td>★ {s.badge}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section className="band b3" ref={formRef}>
      <div className="w" style={{maxWidth:740}}>
        <div className="c rv">
          <span className="tag">May 2027 Batch</span>
          <h2><Words t="Enroll in Skill Development 2027"/></h2>
          <p style={{color:"var(--mu)"}}>Complete 10-Month Program + DIY Puppet Kit Delivery · <b>₹20,000</b></p>
        </div>
        {ok?<div className="f c" style={{display:"block"}}>
          <h3>Seat Reserved for {f.nick}!</h3>
          <p style={{color:"var(--mu)"}}>Thank you, <b>{f.name}</b>! We received your enrollment for the <b>May 2027 · {chosenRole}</b> track (₹20,000 incl. DIY Puppet Kit delivery) and will send confirmation details to <b>{f.email}</b>.</p>
          <button className="btn s y" onClick={()=>go("shop")}>Back to Stories</button>
        </div>:
        <form className="f" onSubmit={submitEnroll}>
          <div className="adm-fgrid">
            <label>Parent / Guardian Name<input required placeholder="Your full name" value={f.name} onChange={set("name")}/></label>
            <label>Parent Email<input required type="email" placeholder="you@example.com" value={f.email} onChange={set("email")}/></label>
            <label>Child’s Scoreboard Nickname<input required placeholder="e.g. StarReader (no real name)" value={f.nick} onChange={set("nick")}/></label>
            <label>Role Track (Months 1–6)<select value={chosenRole} onChange={e=>setRole(e.target.value)}>{ROLES.map(r=><option key={r.id} value={r.id}>{r.title}</option>)}</select></label>
          </div>
          <label>DIY Puppet Kit Delivery Address (Month 7)<textarea rows="2" required placeholder="House / street, city, pincode" value={f.address} onChange={set("address")}/></label>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:12,paddingTop:4}}>
            <span style={{fontWeight:700,color:"var(--bl)"}}>Program Fee: <b style={{color:"var(--rd)",fontSize:"1.2rem"}}>₹20,000</b> (incl. DIY Kit)</span>
            <button className="btn" type="submit">Reserve Seat · May 2027 <I n="arrow"/></button>
          </div>
        </form>}
      </div>
    </section>
  </>;
}
