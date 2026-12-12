import React,{useState} from "react";
import {ART} from "../assets";
import {TABS} from "../data";
import {I} from "../components/Icon";
import {fmt,rd} from "../lib/utils";

const PN=["Monkey","Meera","Elephant","Veer","Peacock","Lion","Parrot"];
const ART_KEYS=[["wsGames","Storytelling Games"],["ramayanaScene","Ramayana Scene"],["wsCraft","Puppet Craft"],["wsTheatre","Story Theatre"],["wsCircle","Story Circle"]];

export function Admin({items,setItems,books,ph,setPh,posts,setPosts,accts,setAccts,news}){
  const [auth,setAuth]=useState(false);
  const [pw,setPw]=useState("");
  const [err,setErr]=useState("");
  const [e,setE]=useState(null);
  const [pe,setPe]=useState(null);
  const [tab,setTab]=useState(0);

  if(!auth){
    return <section className="band b1" style={{minHeight:"82vh",paddingTop:130}}>
      <div className="w" style={{maxWidth:460}}>
        <div className="adm-login">
          <img src={ART.dreaming} alt="StoryHour Studio" className="adm-art"/>
          <span className="tag" style={{marginBottom:8}}>Studio Console</span>
          <h2 style={{marginBottom:6}}>Admin Access</h2>
          <p style={{color:"var(--mu)",fontSize:".9rem",marginBottom:16}}>Sign in to manage stories, blog posts, workshop photos, members and session bookings.</p>
          <form className="f" style={{boxShadow:"none",border:"1px solid var(--ln)",padding:20}} onSubmit={x=>{
            x.preventDefault();
            if(pw==="storyhour"){setErr("");setAuth(true)}
            else setErr("Incorrect passcode. Try again.");
          }}>
            <label>Passcode<input type="password" autoComplete="current-password" placeholder="Enter studio passcode" value={pw} onChange={x=>{setPw(x.target.value);setErr("")}}/></label>
            {err&&<small style={{color:"var(--rd)",fontWeight:700}}>{err}</small>}
            <button className="btn" style={{width:"100%",justifyContent:"center"}}>Sign in to Console <I n="arrow"/></button>
            <small style={{color:"var(--mu)",textAlign:"center"}}>Demo passcode: <b>storyhour</b></small>
          </form>
        </div>
      </div>
    </section>;
  }

  const u=(k,v)=>setE({...e,[k]:v});
  const q=(k,v)=>setPe({...pe,[k]:v});
  const counts=[items.length,posts.length,(ph.g||[]).length+(ph.n?1:0),Object.keys(accts).length,books.length];

  return <section className="band b1" style={{minHeight:"85vh",paddingTop:120}}>
    <div className="w wide">
      <div className="adm-head">
        <div>
          <span className="tag">Studio Console</span>
          <h2 style={{marginBottom:4}}>Admin Dashboard</h2>
          <p style={{color:"var(--mu)",margin:0,fontSize:".92rem"}}>Manage StoryHourGlobal catalogue, articles, gallery, community &amp; session requests.</p>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:14}}>
          <img src={ART.flying} alt="StoryHour Studio" className="adm-badge"/>
          <button className="btn s y" onClick={()=>{setAuth(false);setPw("")}}>Lock Console</button>
        </div>
      </div>

      <div className="adm-stats">
        <div className="adm-stat"><span className="ib ib1"><I n="book"/></span><div><b>{items.length}</b><small>Stories &amp; Shows</small></div></div>
        <div className="adm-stat"><span className="ib"><I n="chat"/></span><div><b>{posts.length}</b><small>Blog &amp; Workshops</small></div></div>
        <div className="adm-stat"><span className="ib ib3"><I n="user"/></span><div><b>{Object.keys(accts).length}</b><small>Members · {news.length} Newsletter</small></div></div>
        <div className="adm-stat"><span className="ib ib2"><I n="award"/></span><div><b>{books.length}</b><small>Session Requests</small></div></div>
      </div>

      <div className="adm-tabs">
        {TABS.map((x,i)=><button key={x} className={"pl"+(tab===i?" on":"")} onClick={()=>setTab(i)}>{x} ({counts[i]})</button>)}
      </div>

      <div className="adm-panel">
        {tab===0&&<>
          <div className="adm-bar">
            <h3>Stories &amp; Shows</h3>
            <button className="btn s" onClick={()=>setE({id:Date.now(),title:"",author:"Neelima Penumarthy",lang:"English",price:399,puppet:0,format:"Audiobook",age:"All ages",desc:""})}><I n="plus"/> Add Story</button>
          </div>
          {e&&<form className="adm-form" onSubmit={x=>{x.preventDefault();const n={...e,price:+e.price,puppet:+e.puppet};setItems(items.some(i=>i.id===n.id)?items.map(i=>i.id===n.id?n:i):[...items,n]);setE(null)}}>
            <div className="adm-fgrid">
              <label>Title<input required value={e.title} onChange={x=>u("title",x.target.value)}/></label>
              <label>Author<input value={e.author||""} onChange={x=>u("author",x.target.value)}/></label>
              <label>Language / Type<input value={e.lang} onChange={x=>u("lang",x.target.value)}/></label>
              <label>Amount (₹)<input type="number" required value={e.price} onChange={x=>u("price",x.target.value)}/></label>
              <label>Format<input value={e.format||""} onChange={x=>u("format",x.target.value)}/></label>
              <label>Age Group<input value={e.age||""} onChange={x=>u("age",x.target.value)}/></label>
              <label>Puppet Cover<select value={e.puppet} onChange={x=>u("puppet",x.target.value)}>{PN.map((n,i)=><option key={i} value={i}>{n}</option>)}</select></label>
              <label>Cover Image (optional)<input type="file" accept="image/*" onChange={x=>x.target.files[0]&&rd(x.target.files[0],900,d=>u("img",d))}/></label>
            </div>
            <label>Description<textarea rows="3" value={e.desc} onChange={x=>u("desc",x.target.value)}/></label>
            <div style={{display:"flex",gap:8}}><button className="btn s">Save Story</button><button type="button" className="btn s y" onClick={()=>setE(null)}>Cancel</button></div>
          </form>}
          <div className="tw"><table><thead><tr><th>Title</th><th>Author</th><th>Type</th><th>Amount</th><th>Actions</th></tr></thead><tbody>
            {items.map(p=><tr key={p.id}><td><b>{p.title}</b></td><td>{p.author||"StoryHourGlobal"}</td><td><span className="lg">{p.lang}</span></td><td><b>₹{p.price}</b></td><td className="adm-act"><button className="btn s y" onClick={()=>setE(p)}>Edit</button><button className="btn s" onClick={()=>confirm("Delete?")&&setItems(items.filter(i=>i.id!==p.id))}>Delete</button></td></tr>)}
          </tbody></table></div>
        </>}

        {tab===1&&<>
          <div className="adm-bar">
            <h3>Blog &amp; Workshop Articles</h3>
            <button className="btn s" onClick={()=>setPe({id:Date.now(),cat:"Blog",title:"",date:new Date().toISOString().slice(0,10),art:"wsGames",excerpt:"",body:"",img:"",puppet:0})}><I n="plus"/> New Post</button>
          </div>
          {pe&&<form className="adm-form" onSubmit={x=>{x.preventDefault();setPosts(posts.some(i=>i.id===pe.id)?posts.map(i=>i.id===pe.id?pe:i):[pe,...posts]);setPe(null)}}>
            <div className="adm-fgrid">
              <label>Title<input required value={pe.title} onChange={x=>q("title",x.target.value)}/></label>
              <label>Category<select value={pe.cat} onChange={x=>q("cat",x.target.value)}><option value="Blog">Blog post</option><option value="Workshop">Past workshop</option></select></label>
              <label>Date<input type="date" required value={pe.date} onChange={x=>q("date",x.target.value)}/></label>
              <label>Default Illustration<select value={pe.art||"wsGames"} onChange={x=>q("art",x.target.value)}>{ART_KEYS.map(([k,l])=><option key={k} value={k}>{l}</option>)}</select></label>
            </div>
            <label>Short Summary<input required value={pe.excerpt} onChange={x=>q("excerpt",x.target.value)}/></label>
            <label>Full Article (blank line between paragraphs)<textarea rows="6" required value={pe.body} onChange={x=>q("body",x.target.value)}/></label>
            <label>Custom Cover Image (optional)<input type="file" accept="image/*" onChange={x=>x.target.files[0]&&rd(x.target.files[0],900,d=>q("img",d))}/></label>
            {pe.img&&<div style={{display:"flex",alignItems:"center",gap:10}}><img src={pe.img} alt="" style={{height:64,borderRadius:8}}/><button type="button" className="btn s y" onClick={()=>q("img","")}>Remove image</button></div>}
            <div style={{display:"flex",gap:8}}><button className="btn s">Publish</button><button type="button" className="btn s y" onClick={()=>setPe(null)}>Cancel</button></div>
          </form>}
          <div className="tw"><table><thead><tr><th>Title</th><th>Type</th><th>Date</th><th>Actions</th></tr></thead><tbody>
            {posts.map(p=><tr key={p.id}><td><b>{p.title}</b></td><td><span className="lg">{p.cat==="Workshop"?"Past workshop":"Blog"}</span></td><td>{fmt(p.date)}</td><td className="adm-act"><button className="btn s y" onClick={()=>setPe(p)}>Edit</button><button className="btn s" onClick={()=>confirm("Delete?")&&setPosts(posts.filter(i=>i.id!==p.id))}>Delete</button></td></tr>)}
          </tbody></table></div>
        </>}

        {tab===2&&<div className="adm-photos">
          <h3>Media &amp; Workshop Photos</h3>
          <div className="grid2" style={{marginTop:14}}>
            <div className="adm-form">
              <label>Neelima’s Portrait (About page)<input type="file" accept="image/*" onChange={x=>x.target.files[0]&&rd(x.target.files[0],900,d=>setPh({...ph,n:d}))}/></label>
              {ph.n&&<div style={{display:"flex",alignItems:"center",gap:10}}><img src={ph.n} alt="" style={{height:76,borderRadius:10}}/><button className="btn s y" onClick={()=>setPh({...ph,n:""})}>Remove</button></div>}
            </div>
            <div className="adm-form">
              <label>Upload Workshop Gallery Photos<input type="file" accept="image/*" multiple onChange={x=>[...x.target.files].forEach(fl=>rd(fl,700,d=>setPh(p=>({...p,g:[...(p.g||[]),d]}))))}/></label>
              <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>{(ph.g||[]).map((g,i)=><div key={i} className="adm-thumb"><img src={g} alt=""/><button className="adm-x" onClick={()=>setPh({...ph,g:ph.g.filter((_,j)=>j!==i)})} aria-label="Remove">×</button></div>)}</div>
              <small style={{color:"var(--mu)"}}>Uploaded photos are saved locally in this browser.</small>
            </div>
          </div>
        </div>}

        {tab===3&&<>
          <div className="adm-bar"><h3>Registered Members ({Object.keys(accts).length})</h3></div>
          <div className="tw"><table><thead><tr><th>Email</th><th>Nickname</th><th>Story Pass Plan</th></tr></thead><tbody>
            {Object.entries(accts).length?Object.entries(accts).map(([k,a])=><tr key={k}><td>{k}</td><td>{a.nick}</td><td><select value={a.plan||""} onChange={x=>setAccts({...accts,[k]:{...a,plan:x.target.value||null}})}><option value="">None</option><option value="monthly">Monthly</option><option value="annual">Annual</option></select></td></tr>):<tr><td colSpan="3" style={{color:"var(--mu)",textAlign:"center"}}>No registered members yet.</td></tr>}
          </tbody></table></div>
          <div className="adm-bar" style={{marginTop:24}}><h3>Newsletter Subscribers ({news.length})</h3></div>
          <div className="adm-news">{news.length?news.map((em,i)=><span className="lg" key={i}>{em}</span>):<span style={{color:"var(--mu)"}}>No newsletter sign-ups yet.</span>}</div>
        </>}

        {tab===4&&<>
          <div className="adm-bar"><h3>Session Booking Requests ({books.length})</h3></div>
          <div className="tw"><table><thead><tr><th>Name</th><th>Email</th><th>Session Type</th><th>Language</th><th>Date</th></tr></thead><tbody>
            {books.length?books.map(b=><tr key={b.id}><td><b>{b.name}</b></td><td>{b.email}</td><td><span className="lg">{b.type}</span></td><td>{b.lang}</td><td>{b.date}</td></tr>):<tr><td colSpan="5" style={{color:"var(--mu)",textAlign:"center"}}>No session requests yet.</td></tr>}
          </tbody></table></div>
        </>}
      </div>
    </div>
  </section>;
}
