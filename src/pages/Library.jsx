import React from "react";
import {I} from "../components/Icon";
import {Plans,Words} from "../components/Ui";
export function Library({user,setPlan,go}){
  if(!user)return <section className="band b1" style={{paddingTop:150,minHeight:"70vh"}}><div className="w c"><h2>Sign in to view passes &amp; courses</h2><p style={{color:"var(--mu)"}}>Create a free account or sign in to view Story Pass plans and course rates.</p><button className="btn" onClick={()=>go("signin")}>Sign in <I n="arrow"/></button></div></section>;
  const sub=!!user.plan;
  return <section className="band b1" style={{paddingTop:130,minHeight:"80vh"}}>
    <div className="w">
      <div className="c rv" style={{marginBottom:24}}>
        <span className="tag">Passes &amp; Courses</span>
        <h2><Words t={"Hello, "+user.nick+"!"}/></h2>
        <p style={{color:"var(--mu)"}}>{sub?"Your "+user.plan+" Story Pass is currently active. Explore Story Pass plans and course rates below.":"Choose a Story Pass plan or enroll in our 2027 Skill Development Program below."}</p>
      </div>

      <Plans cur={user.plan} onPick={setPlan}/>

      <div className="card rv" style={{marginTop:22,justifyContent:"space-between",flexWrap:"wrap",alignItems:"center",gap:16}}>
        <div>
          <span className="lg" style={{background:"var(--lr)",color:"var(--rd)",borderColor:"#FECACA",marginBottom:8}}>Course Rate · Starts May 2027</span>
          <h3>Skill Development Program 2027 (10 Months + DIY Kit)</h3>
          <p>Monthly Narrator &amp; Writer modules, live doubt workshops, doorstep DIY Puppet Kit, partner project, YouTube podcast &amp; certificate.</p>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:14,flexWrap:"wrap"}}>
          <b style={{fontFamily:"'Bricolage Grotesque',sans-serif",fontSize:"1.6rem",color:"var(--rd)"}}>₹20,000</b>
          <button className="btn s" onClick={()=>go("skill2027")}>View Course <I n="arrow"/></button>
        </div>
      </div>

      <p style={{color:"var(--mu)",fontSize:".8rem",marginTop:14,textAlign:"center"}}>Demo checkout: no payment is taken.</p>
    </div>
  </section>;
}
