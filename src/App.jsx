import React,{useState,useEffect,useRef} from "react";
import {load,save} from "./lib/utils";
import {NAV,SEED,SEEDP} from "./data";
import {Shop} from "./pages/Shop";
import {About} from "./pages/About";
import {Book} from "./pages/Book";
import {Blog} from "./pages/Blog";
import {Post} from "./pages/Post";
import {Sign} from "./pages/Sign";
import {Library} from "./pages/Library";
import {Admin} from "./pages/Admin";
import {Home} from "./pages/Home";
import {LG} from "./assets";
import {I} from "./components/Icon";
export function App(){const h=()=>(location.hash||"#home").slice(1);
const [pg,setPg]=useState(h());const [items,setItems]=useState(()=>load("sh_items2",SEED));const [books,setBooks]=useState(()=>load("sh_books",[]));const [cart,setCart]=useState(0);const [ph,setPh]=useState(()=>load("sh_photos",{n:"",g:[]}));const [posts,setPosts]=useState(()=>load("sh_posts",SEEDP));const [accts,setAccts]=useState(()=>load("sh_accts",{}));const [me,setMe]=useState(()=>load("sh_me",""));const [news,setNews]=useState(()=>load("sh_news",[]));const [t,setT]=useState("");
useEffect(()=>{const f=()=>{setPg(h());window.scrollTo(0,0)};window.addEventListener("hashchange",f);return()=>window.removeEventListener("hashchange",f)},[]);
useEffect(()=>save("sh_items2",items),[items]);useEffect(()=>save("sh_books",books),[books]);useEffect(()=>save("sh_photos",ph),[ph]);useEffect(()=>save("sh_posts",posts),[posts]);useEffect(()=>save("sh_accts",accts),[accts]);useEffect(()=>save("sh_me",me),[me]);useEffect(()=>save("sh_news",news),[news]);
useEffect(()=>{const els=[...document.querySelectorAll(".rv")];let o;try{o=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");o.unobserve(x.target)}}),{threshold:.12});els.forEach(x=>o.observe(x))}catch(e){}
const tm=setTimeout(()=>els.forEach(x=>x.classList.add("in")),1800);return()=>{clearTimeout(tm);o&&o.disconnect()}},[pg,items,posts,me]);
useEffect(()=>{let q=false;const f=()=>{if(q)return;q=true;requestAnimationFrame(()=>{q=false;const y=window.scrollY,h=document.documentElement.scrollHeight-innerHeight;const g=document.querySelector(".prog");if(g)g.style.transform="scaleX("+(h>0?y/h:0)+")";const n=document.querySelector("nav");n&&n.classList.toggle("sc",y>20);document.querySelectorAll("[data-px]").forEach(e=>e.style.setProperty("--py",y*e.dataset.px+"px"));document.querySelectorAll(".wr").forEach(e=>{const r=e.getBoundingClientRect();e.style.setProperty("--p",Math.max(0,Math.min(1,(innerHeight*.92-r.top)/(innerHeight*.42))))});document.querySelectorAll(".path").forEach(p=>{const r=p.getBoundingClientRect();p.style.setProperty("--p",Math.max(0,Math.min(1,(innerHeight*.7-r.top)/r.height)))})})};f();addEventListener("scroll",f,{passive:true});return()=>removeEventListener("scroll",f)},[pg,posts,me]);
const go=p=>{location.hash=p};const add=p=>{setCart(cart+1);setT(p.title+" added");setTimeout(()=>setT(""),1800)};
const user=accts[me]?{...accts[me],email:me}:null;const toast=m=>{setT(m);setTimeout(()=>setT(""),2200)};
const setPlan=id=>{setAccts({...accts,[me]:{...accts[me],plan:id}});toast("Story Pass activated (demo)")};
const out=()=>{setMe("");toast("Signed out");go("home")};
const pid=pg.startsWith("post-")?+pg.slice(5):0;
const page=pg==="shop"?<Shop items={items} add={add}/>:pg==="about"?<About go={go} ph={ph}/>:pg==="book"?<Book add={b=>setBooks([...books,b])}/>:pg==="blog"?<Blog posts={posts} go={go} addNews={e=>setNews([...news,e])}/>:pid?<Post p={posts.find(x=>x.id===pid)} go={go}/>:pg==="signin"?<Sign accts={accts} setAccts={setAccts} setMe={setMe} go={go}/>:pg==="library"?<Library user={user} items={items} setPlan={setPlan} go={go}/>:pg==="admin"?<Admin items={items} setItems={setItems} books={books} ph={ph} setPh={setPh} posts={posts} setPosts={setPosts} accts={accts} setAccts={setAccts} news={news}/>:<Home go={go} ph={ph} user={user} addNews={e=>setNews([...news,e])}/>;
return <><div className="prog"/><nav><div className="w"><div className="logo" onClick={()=>go("home")}><img src={LG} alt="Story Hour"/></div>
<div>{NAV.map(n=><a key={n[0]} className={pg===n[0]||(n[0]==="blog"&&pid)?"on":""} onClick={()=>go(n[0])}>{n[1]}</a>)}<a onClick={()=>go("shop")}><I n="cart"/> {cart}</a>{user?<><a className={pg==="library"?"on":""} onClick={()=>go("library")}>My Library</a><a onClick={out}>Sign out</a></>:<a className="cta-a" onClick={()=>go("signin")}>Sign in</a>}</div></div></nav>
{page}
<footer><div className="w"><img src={LG} alt="Story Hour"/><br/>© 2026 StoryHourGlobal · Indian stories for the world · <a style={{cursor:"pointer",textDecoration:"underline"}} onClick={()=>go("admin")}>Admin</a></div></footer>{t&&<div className="toast">{t}</div>}</>}
