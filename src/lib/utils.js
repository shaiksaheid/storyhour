export const load=(k,d)=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}};
export const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
export const hasV=l=>{try{return speechSynthesis.getVoices().some(v=>v.lang.toLowerCase().startsWith(l.slice(0,2)))}catch(e){return false}};

const CHILD_RE=/\bana\b|\bmaisie\b|child|kid|\bjunior\b|\byoung\b/i;
const YOUNG_RE=/natural|neural|online|google|neerja|swara|shruti|heera|kalpana|veena|lekha|aria|jenny|samantha|zira|libby|sonia|kavya|ananya|tessa|karen/i;
const MALE_RE=/\bmale\b|david|mark|ravi|prabhat|hemant|madhur|mohan|guy|james|george|ryan|andrew|brian|christopher|daniel/i;

export const pickChildVoice=(voices,lang)=>{
  const lo=(lang||"en-IN").toLowerCase().replace("_","-");
  const sc=v=>{
    const l=v.lang.toLowerCase().replace("_","-");
    let n=0;
    if(l===lo)n+=12;
    else if(l.startsWith(lo.slice(0,2)))n+=6;
    else return -1;
    const nm=v.name||"";
    if(CHILD_RE.test(nm))n+=20;
    if(YOUNG_RE.test(nm))n+=8;
    if(MALE_RE.test(nm)&&!/female/i.test(nm))n-=10;
    return n;
  };
  const ranked=voices.map(v=>[sc(v),v]).filter(x=>x[0]>=0).sort((a,b)=>b[0]-a[0]);
  if(ranked[0])return ranked[0][1];
  const anyChild=voices.find(v=>CHILD_RE.test(v.name||""));
  if(anyChild)return anyChild;
  return voices.find(v=>YOUNG_RE.test(v.name||"")&&!MALE_RE.test(v.name||""))||null;
};

export const speak=(text,lang="en-IN",pitch=1.55,rate=1.0,done,onBlocked)=>{
  let d=false,started=false;
  const f=()=>{if(!d){d=true;done&&done()}};
  try{
    const s=window.speechSynthesis;
    if(!s){f();return}
    s.cancel();
    const run=()=>{
      const u=new SpeechSynthesisUtterance(text);
      u.lang=lang;
      const voices=s.getVoices();
      const v=pickChildVoice(voices,lang);
      if(v){
        u.voice=v;
        u.lang=v.lang||lang;
      }
      const isRealChild=v&&CHILD_RE.test(v.name||"");
      u.pitch=isRealChild?Math.min(1.25,Math.max(1.02,1+(pitch-1.45)*.3)):Math.min(1.85,Math.max(1.42,pitch||1.55));
      u.rate=Math.min(1.12,Math.max(0.9,rate||1.0));
      u.onstart=()=>{started=true};
      u.onend=f;
      u.onerror=ev=>{
        if(!started&&(ev.error==="not-allowed"||ev.error==="interrupted"))onBlocked&&onBlocked();
        f();
      };
      s.speak(u);
      setTimeout(()=>{
        if(!started&&!s.speaking&&!s.pending){
          onBlocked&&onBlocked();
        }
      },420);
      setTimeout(f,Math.max(3200,text.length*110+2500));
    };
    if(s.getVoices().length===0){
      let ran=false;
      const go=()=>{if(ran)return;ran=true;run()};
      s.addEventListener&&s.addEventListener("voiceschanged",go,{once:true});
      setTimeout(go,180);
    }else{
      run();
    }
  }catch(e){
    onBlocked&&onBlocked();
    f();
  }
};

export const rd=(file,max,cb)=>{const fr=new FileReader();fr.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=im.width*k;c.height=im.height*k;c.getContext("2d").drawImage(im,0,0,c.width,c.height);cb(c.toDataURL("image/jpeg",.82))};im.src=fr.result};fr.readAsDataURL(file)};
export const fmt=d=>{try{return new Date(d).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"})}catch(e){return d}};
export const hx=async s=>[...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s)))].map(b=>b.toString(16).padStart(2,"0")).join("");
export const LM={English:"en-IN",Telugu:"te-IN",Hindi:"hi-IN"};
