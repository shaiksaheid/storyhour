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
import {Skill2027} from "./pages/Skill2027";
import {LG} from "./assets";
import {I} from "./components/Icon";

const ROUTE_TO_PATH={
  home:"/",
  shop:"/stories",
  blog:"/blog",
  about:"/about",
  book:"/bookings",
  signin:"/sign-in",
  library:"/library",
  admin:"/admin",
  skill2027:"/skill-development-2027"
};
const PATH_TO_ROUTE=Object.fromEntries(Object.entries(ROUTE_TO_PATH).map(([k,v])=>[v,k]));

const toPath=p=>p.startsWith("post-")?"/blog/"+p.slice(5):(ROUTE_TO_PATH[p]||"/");
const parseRoute=()=>{
  const hash=location.hash?location.hash.slice(1):"";
  if(hash){
    if(hash.startsWith("post-")||ROUTE_TO_PATH[hash])return hash;
  }
  const raw=(location.pathname||"/").replace(/\/+$/,"")||"/";
  if(raw.startsWith("/blog/"))return "post-"+raw.slice(6);
  if(raw==="/home")return "home";
  if(raw==="/shop")return "shop";
  if(raw==="/book"||raw==="/experiences")return "book";
  if(raw==="/signin")return "signin";
  return PATH_TO_ROUTE[raw]||"home";
};

const scrollTopNow=()=>{
  const html=document.documentElement;
  const prev=html.style.scrollBehavior;
  html.style.scrollBehavior="auto";
  window.scrollTo(0,0);
  html.scrollTop=0;
  document.body.scrollTop=0;
  html.style.scrollBehavior=prev;
};

export function App(){
  const [pg,setPg]=useState(parseRoute);
  const [items,setItems]=useState(()=>load("sh_items3",SEED));
  const [books,setBooks]=useState(()=>load("sh_books",[]));
  const [cart,setCart]=useState(0);
  const [ph,setPh]=useState(()=>load("sh_photos",{n:"",g:[]}));
  const [posts,setPosts]=useState(()=>load("sh_posts2",SEEDP));
  const [accts,setAccts]=useState(()=>load("sh_accts",{}));
  const [me,setMe]=useState(()=>load("sh_me",""));
  const [news,setNews]=useState(()=>load("sh_news",[]));
  const [t,setT]=useState("");
  const [menu,setMenu]=useState(false);
  const navRef=useRef();

  useEffect(()=>{
    if(!menu)return;
    const close=e=>{
      if(navRef.current&&!navRef.current.contains(e.target))setMenu(false);
    };
    document.addEventListener("pointerdown",close);
    return()=>document.removeEventListener("pointerdown",close);
  },[menu]);

  useEffect(()=>{
    if(location.protocol!=="file:"&&(location.hash||location.pathname==="/home")){
      try{window.history.replaceState(null,"",toPath(pg))}catch(e){}
    }
    const onPop=()=>{setPg(parseRoute());setMenu(false);scrollTopNow()};
    window.addEventListener("popstate",onPop);
    return()=>window.removeEventListener("popstate",onPop);
  },[]);

  useEffect(()=>{scrollTopNow()},[pg]);

  useEffect(()=>save("sh_items3",items),[items]);
  useEffect(()=>save("sh_books",books),[books]);
  useEffect(()=>save("sh_photos",ph),[ph]);
  useEffect(()=>save("sh_posts2",posts),[posts]);
  useEffect(()=>save("sh_accts",accts),[accts]);
  useEffect(()=>save("sh_me",me),[me]);
  useEffect(()=>save("sh_news",news),[news]);

  useEffect(()=>{
    const els=[...document.querySelectorAll(".rv")];
    let o;
    try{
      o=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");o.unobserve(x.target)}}),{threshold:.12});
      els.forEach(x=>o.observe(x));
    }catch(e){}
    const tm=setTimeout(()=>els.forEach(x=>x.classList.add("in")),1800);
    return()=>{clearTimeout(tm);o&&o.disconnect()};
  },[pg,items,posts,me]);

  useEffect(()=>{
    let q=false;
    const f=()=>{
      if(q)return;q=true;
      requestAnimationFrame(()=>{
        q=false;
        const y=window.scrollY;
        const n=document.querySelector("nav");
        n&&n.classList.toggle("sc",y>20);
        document.querySelectorAll("[data-px]").forEach(e=>e.style.setProperty("--py",y*e.dataset.px+"px"));
        document.querySelectorAll(".wr").forEach(e=>{const r=e.getBoundingClientRect();e.style.setProperty("--p",Math.max(0,Math.min(1,(innerHeight*.92-r.top)/(innerHeight*.42))))});
        document.querySelectorAll(".path").forEach(p=>{const r=p.getBoundingClientRect();p.style.setProperty("--p",Math.max(0,Math.min(1,(innerHeight*.7-r.top)/r.height)))});
      });
    };
    f();
    addEventListener("scroll",f,{passive:true});
    return()=>removeEventListener("scroll",f);
  },[pg,posts,me]);

  const go=p=>{
    if(location.protocol!=="file:"){
      try{window.history.pushState(null,"",toPath(p))}catch(e){}
    }
    setMenu(false);
    setPg(p);
    scrollTopNow();
  };
  const add=p=>{setCart(cart+1);setT(p.title+" added");setTimeout(()=>setT(""),1800)};
  const user=accts[me]?{...accts[me],email:me}:null;
  const toast=m=>{setT(m);setTimeout(()=>setT(""),2200)};
  const setPlan=id=>{setAccts({...accts,[me]:{...accts[me],plan:id}});toast("Story Pass activated (demo)")};
  const out=()=>{setMe("");toast("Signed out");go("home")};
  const pid=pg.startsWith("post-")?+pg.slice(5):0;
  const page=pg==="shop"?<Shop items={items} add={add} go={go} user={user}/>:pg==="skill2027"?<Skill2027 add={b=>setBooks([...books,b])} go={go} user={user}/>:pg==="about"?<About go={go} ph={ph}/>:pg==="book"?<Book add={b=>setBooks([...books,b])}/>:pg==="blog"?<Blog posts={posts} go={go} addNews={e=>setNews([...news,e])}/>:pid?<Post p={posts.find(x=>x.id===pid)} go={go}/>:pg==="signin"?<Sign accts={accts} setAccts={setAccts} setMe={setMe} go={go}/>:pg==="library"?<Library user={user} items={items} setPlan={setPlan} go={go}/>:pg==="admin"?<Admin items={items} setItems={setItems} books={books} ph={ph} setPh={setPh} posts={posts} setPosts={setPosts} accts={accts} setAccts={setAccts} news={news}/>:<Home go={go} ph={ph} user={user} addNews={e=>setNews([...news,e])}/>;

  return <>
    <nav ref={navRef} className={menu?"open":""}>
      <div className="w">
        <div className="nav-top">
          <div className="logo" onClick={()=>go("home")}><img src={LG} alt="Story Hour"/></div>
          <button type="button" className={"nav-tgl"+(menu?" open":"")} onClick={()=>setMenu(m=>!m)} aria-label="Toggle navigation" aria-expanded={menu}>
            <span/><span/><span/>
          </button>
        </div>
        <div className={"nav-links"+(menu?" open":"")}>
          {NAV.map(n=><a key={n[0]} className={pg===n[0]||(n[0]==="blog"&&pid)?"on":""} onClick={()=>go(n[0])}>{n[1]}</a>)}
          {user?<><a className={pg==="library"?"on":""} onClick={()=>go("library")}>My Library</a><a onClick={out}>Sign out</a></>:<a className="cta-a" onClick={()=>go("signin")}>Sign in</a>}
        </div>
      </div>
    </nav>
    {page}
    <footer>
      <div className="w">
        <img src={LG} alt="Story Hour"/><br/>
        © 2026 StoryHourGlobal · All rights reserved · Developed by <a href="https://www.kaiotix.com" target="_blank" rel="noopener noreferrer">Kaiotix Technologies</a>
      </div>
    </footer>
    {t&&<div className="toast">{t}</div>}
  </>;
}
