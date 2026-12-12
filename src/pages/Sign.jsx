import React,{useState} from "react";
import {hx} from "../lib/utils";
import {ART} from "../assets";
import {I} from "../components/Icon";
import {SAFE} from "../data";

const GoogleIcon=()=><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
  <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8z"/>
  <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-3l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.8-5H1.2v3.1C3.2 21.3 7.3 24 12 24z"/>
  <path fill="#FBBC05" d="M5.2 14.2c-.2-.7-.4-1.5-.4-2.2s.2-1.5.4-2.2V6.7H1.2C.4 8.3 0 10.1 0 12s.4 3.7 1.2 5.3l4-3.1z"/>
  <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4C18 1.2 15.2 0 12 0 7.3 0 3.2 2.7 1.2 6.7l4 3.1c1-2.9 3.7-5 6.8-5z"/>
</svg>;

export function Sign({accts,setAccts,setMe,go}){
  const [mode,setMode]=useState("in");
  const [f,setF]=useState({username:"",nickname:"",pw:""});
  const [showPw,setShowPw]=useState(false);
  const [err,setErr]=useState("");

  const s=k=>e=>{setF({...f,[k]:e.target.value});setErr("")};

  const sub=async e=>{
    e.preventDefault();
    setErr("");
    const uname=(f.username||"").trim(),nick=(f.nickname||"").trim(),key=uname.toLowerCase(),pw=f.pw||"";
    if(!uname){setErr("Please enter a username.");return}
    const h=await hx(pw);
    if(mode==="up"){
      if(!nick){setErr("Please enter a nickname.");return}
      if(accts[key]){setErr("This username is already registered. Please sign in.");return}
      if(pw.length<6){setErr("Use at least 6 characters for the password.");return}
      setAccts({...accts,[key]:{nick,hash:h,plan:null}});
      setMe(key);
      go("library");
    }else{
      const a=accts[key];
      if(!a||a.hash!==h){setErr("Username or password is incorrect.");return}
      setMe(key);
      go("library");
    }
  };

  const googleSignIn=()=>{
    const key="google-listener";
    if(!accts[key]){
      setAccts({...accts,[key]:{nick:"Google Listener",hash:"",plan:null,google:true}});
    }
    setMe(key);
    go("library");
  };

  return <section className="band b3" style={{minHeight:"86vh",paddingTop:116}}>
    <div className="w wide">
      <div className="auth-wrap">
        <div className="auth-visual rv">
          <div className="auth-sky">
            <img
              src={showPw?ART.parachuteClosed:ART.parachuteOpen}
              alt={showPw?"Boy and girl closing their eyes under open book parachutes":"Boy and girl parachuting with open storybooks"}
              className="auth-para art-float"
            />
          </div>
          <div className={"auth-cap"+(showPw?" peek-off":"")}>
            {showPw?"No peeking! Eyes closed while your password is shown.":"Hold tight! Parachuting into StoryHourGlobal."}
          </div>
          <div className="auth-safe">
            {SAFE.map((x,i)=><span key={x[1]} className="auth-pill"><I n={x[0]}/> {x[1]}</span>)}
          </div>
        </div>

        <div className="auth-card rv">
          <span className="tag" style={{marginBottom:8}}>Story Pass</span>
          <h2 style={{marginBottom:4}}>{mode==="in"?"Welcome back":"Create your account"}</h2>
          <p style={{color:"var(--mu)",fontSize:".9rem",marginBottom:16}}>
            {mode==="in"?"Sign in with your username to access your story library.":"Register a new listener username to start exploring stories."}
          </p>

          <div className="auth-tabs" role="tablist">
            <button type="button" role="tab" aria-selected={mode==="in"} className={"auth-tab"+(mode==="in"?" on":"")} onClick={()=>{setMode("in");setErr("")}}>Sign in</button>
            <button type="button" role="tab" aria-selected={mode==="up"} className={"auth-tab"+(mode==="up"?" on":"")} onClick={()=>{setMode("up");setErr("")}}>Register</button>
          </div>

          <form className="auth-form" onSubmit={sub}>
            <label>
              Username
              <input type="text" required autoComplete="username" placeholder="Enter your username" value={f.username} onChange={s("username")}/>
            </label>
            {mode==="up"&&<label>
              Nickname
              <input type="text" required placeholder="Scoreboard nickname (e.g. StarTales)" value={f.nickname} onChange={s("nickname")}/>
            </label>}
            <label>
              Password
              <input type={showPw?"text":"password"} required autoComplete={mode==="in"?"current-password":"new-password"} placeholder="Enter your password" value={f.pw} onChange={s("pw")}/>
            </label>

            <label className="pw-chk">
              <input type="checkbox" checked={showPw} onChange={e=>setShowPw(e.target.checked)}/>
              <span>Show password</span>
            </label>

            {err&&<small className="auth-err">{err}</small>}

            <button className="btn auth-submit" type="submit">
              {mode==="in"?"Sign in":"Register"} <I n="arrow"/>
            </button>
          </form>

          <div className="auth-div"><span>or</span></div>

          <button type="button" className="btn-google" onClick={googleSignIn}>
            <GoogleIcon/>
            <span>Sign in with Google</span>
          </button>
        </div>
      </div>
    </div>
  </section>;
}
