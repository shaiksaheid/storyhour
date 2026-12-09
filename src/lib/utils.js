export const load=(k,d)=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}};
export const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
export const hasV=l=>{try{return speechSynthesis.getVoices().some(v=>v.lang.toLowerCase().startsWith(l.slice(0,2)))}catch(e){return false}};
export const speak=(text,lang,pitch,rate,done)=>{let d=false;const f=()=>{if(!d){d=true;done&&done()}};try{const s=window.speechSynthesis;s.cancel();const u=new SpeechSynthesisUtterance(text);u.lang=lang;u.pitch=pitch;u.rate=rate;const vs=s.getVoices(),lo=lang.toLowerCase();const v=vs.find(x=>x.lang.replace("_","-").toLowerCase()===lo)||vs.find(x=>x.lang.toLowerCase().startsWith(lo.slice(0,2)));if(v)u.voice=v;u.onend=f;u.onerror=f;s.speak(u);setTimeout(f,text.length*110+2500)}catch(e){f()}};
export const rd=(file,max,cb)=>{const fr=new FileReader();fr.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=im.width*k;c.height=im.height*k;c.getContext("2d").drawImage(im,0,0,c.width,c.height);cb(c.toDataURL("image/jpeg",.82))};im.src=fr.result};fr.readAsDataURL(file)};
export const fmt=d=>{try{return new Date(d).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"})}catch(e){return d}};
export const hx=async s=>[...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s)))].map(b=>b.toString(16).padStart(2,"0")).join("");
export const LM={English:"en-IN",Telugu:"te-IN",Hindi:"hi-IN"};
