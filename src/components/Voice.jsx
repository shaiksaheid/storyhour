import React,{useState,useEffect,useRef} from "react";
import {hasV,speak} from "../lib/utils";
import {Pup} from "./Puppets";
import {I} from "./Icon";

const REC=k=>import.meta.env.BASE_URL+"audio/"+k+".mp3";
export const G=["Namaste!","నమస్తే!","Hello!","नमस्ते!","Let’s read!"];
export const LINES=[
  {k:"kapi",lang:"en-IN",text:"Hi friends! I am Kapi. Welcome to Story Hour, where every tale comes with a puppet friend!",en:"",pitch:1.68,rate:1.04},
  {k:"meera",lang:"te-IN",text:"నమస్తే! స్టోరీ అవర్‌కి స్వాగతం. కథలు వినండి, కొత్త మాటలు నేర్చుకోండి!",en:"Namaste! Welcome to Story Hour. Listen to tales and pick up new words!",pitch:1.58,rate:1.0},
  {k:"gaja",lang:"en-IN",text:"Hi, I am Gaja! I remember the whole Ramayana, in English, Hindi and Telugu. Ask me anything!",en:"",pitch:1.46,rate:.98},
  {k:"veer",lang:"hi-IN",text:"नमस्ते दोस्तों! आओ मेरे साथ कहानी सुनो, गाओ और खेलो!",en:"Namaste friends! Come listen, sing and play with me!",pitch:1.55,rate:1.02},
  {k:"mayura",lang:"en-IN",text:"Listen, laugh and learn! Every story you tell here becomes a skill you carry for life.",en:"",pitch:1.62,rate:1.02}
];
LINES.forEach(l=>{if(!l.en)l.en=l.text});
LINES.push(
  {k:"simha",lang:"en-IN",text:"Yay! I am Simha. At Story Hour you can even design your own puppet friend!",en:"Yay! I am Simha. At Story Hour you can even design your own puppet friend!",pitch:1.5,rate:1.0},
  {k:"chiluka",lang:"te-IN",text:"నమస్కారం! నేను చిలుకను. కథలు వినండి, నాతో మాట్లాడండి!",en:"Hello! I am Chiluka the parrot. Listen to stories and talk with me!",pitch:1.72,rate:1.04}
);

export const useTalk=(k,text)=>{
  const [on,setOn]=useState(false);
  const tm=useRef();
  const aud=useRef();
  const go=e=>{
    e&&e.stopPropagation&&e.stopPropagation();
    const L=LINES[k%LINES.length],ok=hasV(L.lang),t=text||(ok?L.text:L.en);
    clearTimeout(tm.current);
    if(aud.current){try{aud.current.pause()}catch(er){}aud.current=null}
    setOn(true);
    const done=()=>{tm.current=setTimeout(()=>setOn(false),300)};
    let used=false;
    const tts=()=>{if(used)return;used=true;speak(t,text?"en-IN":(ok?L.lang:"en-IN"),L.pitch,L.rate,done)};
    if(!text&&L.k){
      try{
        const a=new Audio(REC(L.k));
        aud.current=a;
        a.onended=done;
        a.onerror=tts;
        const pr=a.play();
        pr&&pr.catch&&pr.catch(tts);
        return;
      }catch(er){}
    }
    tts();
  };
  useEffect(()=>()=>{
    clearTimeout(tm.current);
    if(aud.current){try{aud.current.pause()}catch(er){}}
  },[]);
  return [on,go];
};

export const Talky=({k,w,prop,text,z,extra="",children})=>{
  const [on,go]=useTalk(k,text);
  return <div className={"pz tk "+extra+(on?" talk":"")} onClick={go} style={{"--z":(z||0)+"px"}} role="button" tabIndex={0} onKeyDown={e=>e.key==="Enter"&&go()} aria-label="Hear this puppet speak">{children||<Pup k={k} w={w} prop={prop}/>}</div>;
};
export const Mini=({k,cls})=>{
  const [on,go]=useTalk(k);
  return <div className={cls+(on?" talk":"")} onClick={go} role="button" tabIndex={0} aria-label="Hear this puppet"><Pup k={k} w="70px" crop/></div>;
};
export const TalkSvg=({k,w})=>{
  const [on,go]=useTalk(k);
  return <div className={"ts"+(on?" talk":"")} onClick={go}><Pup k={k} w={w}/></div>;
};
export const Av=({k})=>{
  const [on,go]=useTalk(k);
  return <div className={"pp"+(on?" talk":"")} onClick={go} role="button" tabIndex={0} aria-label="Hear this puppet" style={{cursor:"pointer",position:"relative"}}><Pup k={k} w="82px" crop/><span className="vi"><I n="vol"/></span></div>;
};
export const Troupe=({items,max=520})=><div className="scene sm"><div className="rig" style={{maxWidth:max}}>{items.map((o,i)=><Talky key={i} k={o[0]} prop={o[1]} z={o[2]} w={`min(${o[3]||16}vw,${o[4]||120}px)`}/>)}</div></div>;
