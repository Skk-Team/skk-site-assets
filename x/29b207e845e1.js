
const endpoint="/api/contact";
const $=s=>document.querySelector(s),form=$('form'),dialog=$('dialog'),person=$('#person'),reply=$('#reply'),note=$('#note'),send=$('form .send');
const topics=['تولید محتوا','شبکه‌های اجتماعی','طراحی سایت','سئو','خودکارسازی','مشاوره اولیه'];
$('.picks').innerHTML=topics.map(t=>'<label><input type="checkbox" value="'+t+'"><span>'+t+'</span></label>').join('');
const chosen=()=>Array.from(document.querySelectorAll(':checked'),el=>el.value);
const digits=s=>s.replace(/[۰-۹٠-٩]/g,c=>c.charCodeAt(0)%16);
const film=$('video'),motion=matchMedia('(prefers-reduced-motion: reduce)');
function light(){
 const main=$('main'),m=main.getBoundingClientRect(),r=film.getBoundingClientRect();
 main.style.setProperty('--lamp-x',r.left-m.left+r.width*.5+'px');
 main.style.setProperty('--lamp-y',r.top-m.top+r.height*.41+'px');
 main.style.setProperty('--floor',r.top-m.top+r.height*.73+'px');
}
light();const resizeLight=new ResizeObserver(light);[film,$('main'),$('.pitch'),form].forEach(el=>resizeLight.observe(el));document.fonts.ready.then(light);
// The film is independent of the fields. No focus or input handler takes over playback.
function playFilm(){
 if(motion.matches){film.pause();return}
 if(!film.hasAttribute('src'))film.src=film.dataset.src;
 film.play().catch(()=>{})
}
film.muted=true;
motion.addEventListener('change',playFilm);
window.addEventListener('load',playFilm);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)playFilm()});
document.addEventListener('pointerdown',()=>{if(film.paused&&!motion.matches)playFilm()},{passive:true});
const track=[[881, 232], [881, 232], [881, 232], [881, 232], [881, 232], [881, 232], [881, 232], [881, 232], [881, 232], [879, 233], [878, 234], [876, 236], [874, 237], [872, 238], [871, 239], [871, 239], [872, 240], [874, 240], [876, 240], [879, 240], [882, 240], [884, 241], [887, 241], [889, 242], [892, 243], [894, 244], [896, 244], [897, 245], [898, 245], [898, 246], [899, 246], [899, 246], [899, 246], [898, 246], [898, 245], [897, 245], [896, 245], [896, 244], [895, 244], [894, 243], [893, 243], [892, 243], [890, 244], [888, 245], [885, 245], [884, 246], [883, 246], [883, 247], [884, 247], [885, 248], [887, 249], [889, 250], [890, 250], [892, 251], [894, 252], [896, 252], [897, 253], [898, 253], [899, 254], [900, 254], [900, 254], [900, 254], [901, 254], [901, 254], [901, 254], [901, 254], [901, 254], [901, 254], [901, 254], [900, 254], [897, 255], [892, 257], [885, 259], [879, 260], [874, 260], [871, 258], [870, 252], [872, 245], [876, 236], [881, 228], [886, 220], [890, 217], [893, 215], [894, 214], [895, 213], [896, 213], [897, 212], [897, 212], [898, 212], [898, 212], [898, 212], [898, 212], [898, 212], [898, 213], [898, 213], [898, 214]];
function destination(){
 const r=film.getBoundingClientRect();
 const n=Math.round(film.currentTime*24)%190;
 const [x,y]=track[Math.min(n,190-n)];
 return [r.left+r.width*x/1280,r.top+r.height*y/720]
}
let cancelFlight=()=>{},busy=false;
function fly(source,full){
 cancelFlight();
 if(motion.matches)return Promise.resolve();
 const box=source.getBoundingClientRect();
 const first=destination();
 if(!full&&(first[1]<10||first[1]>innerHeight-10))return Promise.resolve();
 const paper=document.createElement('div');
 paper.setAttribute('aria-hidden','true');
 paper.className='letter';
 paper.innerHTML='<svg viewBox="0 0 100 72" width="100%" height="100%"><rect x="1" y="5" width="98" height="64" rx="7" fill="#fcf6e4"/><path fill="#ecb635" d="M1 10L50 43 99 10V62Q99 69 92 69H8Q1 69 1 62Z"/><path fill="#ffcf56" d="M2 65L45 31Q50 27 55 31L98 65Q96 69 91 69H9Q4 69 2 65Z"/><path fill="#fff0b1" stroke="#db901a" stroke-width="1.4" d="M2 9Q3 5 9 5H91Q96 5 98 9L55 40Q50 44 45 40Z"/><circle cx="50" cy="40" r="9" fill="#7837a4"/><path d="M45 40l3 3 7-7" stroke="white" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>';
 document.body.append(paper);
 const start=performance.now(),delay=full?370:0,duration=full?1000:690;
 const sx=box.left+box.width/2,sy=Math.min(innerHeight*.86,Math.max(60,box.top+box.height/2));
 const compact=Math.abs(first[0]-sx)<180;
 const shrink=full?form.animate([{transform:'scale(1)',opacity:1},{transform:'scale(.93) rotate(-2deg)',opacity:1,offset:.3},{transform:'scale(.27,.16) rotate(-5deg)',opacity:0}],{duration:410,easing:'ease-in',fill:'forwards'}):null;
 return new Promise(resolve=>{
  let frame,closed=false;
  function end(){
   if(closed)return;closed=true;clearTimeout(timer);cancelAnimationFrame(frame);
   paper.remove();shrink?.cancel();resolve()
  }
  const timer=setTimeout(end,delay+duration+420);
  cancelFlight=end;
  const clamp=t=>Math.min(1,Math.max(0,t));
  function draw(now){
   const ms=now-start;
   const [ex,ey]=destination(),t=clamp((ms-delay)/duration);
   const u=t*t*(3-2*t),arc=Math.sin(u*Math.PI);
   const x=sx+(ex-sx)*u-(compact?Math.min(innerWidth*.2,100):0)*arc;
   const y=sy+(ey-sy)*u-(compact?15:Math.min(125,sy*.55))*arc;
   const size=full?Math.min(1.55,box.width/265):.53;
   const reveal=clamp((ms-(full?130:0))/(full?235:110));
   const scale=size*(1-.57*u)*(1-clamp((t-.86)/.14));
   const tilt=-6+arc*26-17*u;
   paper.style.opacity=reveal;
   paper.style.transform='translate3d('+x+'px,'+y+'px,0) translate(-50%,-50%) rotate('+tilt+'deg) scale('+scale+','+scale*(.1+.9*reveal)+')';
   if(t>=1){
    const ring=document.createElement('div');ring.className='received';ring.style.left=ex+'px';ring.style.top=ey+'px';document.body.append(ring);
    setTimeout(()=>ring.remove(),400);setTimeout(end,220);
   }else frame=requestAnimationFrame(draw)
  }
  frame=requestAnimationFrame(draw)
 })
}
$('.picks').addEventListener('change',e=>{
 if(!busy&&e.target.checked)fly(e.target.closest('label'),false)
});
form.oninput=e=>{if(e.target.type==='checkbox'){$('#choiceErr').textContent=''}else if(e.target!==note)e.target.nextElementSibling.textContent=''};
const params=new URLSearchParams(location.search);
for(const el of document.querySelectorAll('.picks input'))if(el.value===params.get('topic'))el.checked=true;
if(params.get('service'))note.value='درباره‌ی «'+params.get('service').slice(0,90)+'» مشاوره می‌خواهم.';

let payload;
form.onsubmit=async e=>{
 e.preventDefault();if(send.disabled)return;$('#feedback').textContent='';const a=chosen(),name=person.value.trim(),raw=reply.value.trim(),contact=raw.includes('@')?raw:digits(raw).replace(/[ ()-]/g,'');
 const valid=/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(contact)||/^(?:(?:0|\+98|0098)?9\d{9}|\+[1-9]\d{7,14})$/.test(contact);
 $('#choiceErr').textContent=a.length?'':'حداقل یک موضوع انتخاب کنید.';
 person.nextElementSibling.textContent=name.length>1?'':'نامتان را وارد کنید.';
 reply.nextElementSibling.textContent=valid?'':'شماره موبایل یا ایمیل را بررسی کنید.';
 if(!a.length||name.length<2||!valid){(!a.length?$('.picks input'):name.length<2?person:reply).focus();return}
 payload={name,contact,topics:a,note:note.value.trim()};
 
 const demo=location.protocol==='file:'||document.body.dataset.preview==='true';
 const original=send.innerHTML;cancelFlight();busy=true;
 send.disabled=true;form.inert=true;send.textContent='در حال ارسال…';
 try{
  if(!demo){
   const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000);
   try{
    const r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:controller.signal});
    if(!r.ok||!(await r.json()).receipt)throw Error();
   }finally{clearTimeout(timer)}
  }
  try{
   if(!motion.matches){
    const [,y]=destination();
    if(y<35||y>innerHeight-35){
     film.scrollIntoView({block:'center',behavior:'smooth'});
     await new Promise(resolve=>setTimeout(resolve,550));
    }
    await fly(form,true)
   }
  }catch{cancelFlight()}
  if(!demo){form.reset()}
  $('#demo').hidden=!demo;
  dialog.showModal()
 }catch{
  $('#feedback').textContent='ارسال پیام تأیید نشد. لطفاً دوباره تلاش کنید.';
 }finally{send.disabled=false;send.innerHTML=original;form.inert=false;busy=false}
};
$('#close').onclick=()=>dialog.close();
