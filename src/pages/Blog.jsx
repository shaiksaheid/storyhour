import React,{useState} from "react";
import {Cover,Head,R,Words} from "../components/Ui";
import {fmt} from "../lib/utils";
import {I} from "../components/Icon";

export function Blog({posts,go,addNews}){
  const [cat,setCat]=useState("All");
  const [em,setEm]=useState("");
  const [ok,setOk]=useState(false);
  const list=posts.filter(p=>cat==="All"||p.cat===cat).sort((a,b)=>b.date.localeCompare(a.date));

  return <>
    <section className="band b1" style={{paddingTop:130}}>
      <div className="w wide-blog">
        <div className="c rv">
          <span className="tag">Blog &amp; Workshops</span>
          <h2><Words t="Stories from Story Hour"/></h2>
          <p style={{color:"var(--mu)",maxWidth:580,margin:"0 auto 18px"}}>Highlights from our puppet workshops, storytelling tips for parents, and reflections from young narrators.</p>
        </div>
        <div className="pls" style={{justifyContent:"center",margin:"6px 0 28px"}}>
          {[["All","All"],["Blog","Blog"],["Workshop","Past workshops"]].map(c=><button key={c[0]} className={"pl"+(cat===c[0]?" on":"")} onClick={()=>setCat(c[0])}>{c[1]}</button>)}
        </div>
        <div className="blog-list">
          {list.map((p,i)=>(
            <article className="bpost rv" style={R(i)} key={p.id} onClick={()=>go("post-"+p.id)} role="button" tabIndex={0} onKeyDown={e=>e.key==="Enter"&&go("post-"+p.id)}>
              <div className="bpost-cover"><Cover p={p}/></div>
              <div className="bpost-body">
                <div className="bpost-meta">
                  <span className="lg">{p.cat==="Workshop"?"Past workshop":"Blog"}</span>
                  <small className="dt">{fmt(p.date)}</small>
                </div>
                <h3>{p.title}</h3>
                <p>{p.excerpt}</p>
                <span className="bpost-more">Read full story <I n="arrow"/></span>
              </div>
            </article>
          ))}
        </div>
        {!list.length&&<p className="c">No posts yet.</p>}
      </div>
    </section>
    <section className="band">
      <div className="w c" style={{maxWidth:560}}>
        <Head tag="Newsletter" t="New stories in your inbox" c/>
        {ok?<p>Thank you! You are on the list.</p>:
        <form className="f" onSubmit={e=>{e.preventDefault();addNews(em);setOk(true)}}>
          <label>Email<input type="email" required value={em} onChange={e=>setEm(e.target.value)}/></label>
          <button className="btn">Subscribe</button>
        </form>}
      </div>
    </section>
  </>;
}
