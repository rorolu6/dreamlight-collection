// Copy legacy stable data once, leaving the old stable and beta untouched.
(()=>{
 const old='ddv14-', next='ddv17stable-';
 try {
  if(localStorage.getItem(next+'profiles')===null){
   const source=localStorage.getItem(old+'profiles');
   if(source!==null){
    const profiles=JSON.parse(source);
    if(Array.isArray(profiles)&&profiles.length&&profiles.every(p=>p&&typeof p.id==='string'&&Array.isArray(p.worlds))){
     const keys=Array.from({length:localStorage.length},(_,i)=>localStorage.key(i));
     for(const k of keys){if(k&&k.startsWith(old)&&k!==old+'profiles'){
       const dest=next+k.slice(old.length);if(localStorage.getItem(dest)===null)localStorage.setItem(dest,localStorage.getItem(k));
     }}
     localStorage.setItem(next+'profiles',source);
    }
   }
  }
 } catch(e){console.warn('Migration des anciennes données incomplète',e);}
 if('serviceWorker' in navigator && location.protocol==='https:'){
  window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(console.warn));
 }
})();
