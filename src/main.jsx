// npm i three  (gsap, lenis, lucide-react, react already installed)
import React,{useRef,useState,useEffect,useLayoutEffect} from 'react';
import {createRoot} from 'react-dom/client';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import * as THREE from 'three';
import {Plus,Menu,X,ArrowUpRight,Check,Instagram,Sunrise,Sun,Moon,ChevronLeft,ChevronRight} from 'lucide-react';
import '@fontsource-variable/manrope';
import '@fontsource-variable/newsreader';
import '@fontsource-variable/newsreader/wght-italic.css';
import './index.css';
gsap.registerPlugin(ScrollTrigger);

const services=[
 {name:'Dentistry',title:'A reason to smile.',copy:'Talk through your teeth, gums and everyday oral health.',image:'dental.webp'},
 {name:'Eye Care',title:'Life in focus.',copy:'Eye-care consultations shaped around what you need.',image:'eye.webp'},
 {name:'Hair Treatment',title:'Get to the root.',copy:'Discuss hair and scalp concerns with the clinic team.',image:'hair.webp'},
 {name:'HydraFacial',title:'A moment for you.',copy:'Ask whether a facial care option suits your skin.',image:'skin.webp'},
 {name:'Neck PRP',title:'Care that starts here.',copy:'Enquire about Neck PRP and talk through suitability.',image:'skin.webp'},
 {name:'Expert Consultation',title:'Not sure? Start here.',copy:'Speak to the team first and we will point you the right way.',image:'hero.webp'}
];
const img=f=>import.meta.env.BASE_URL+'images/'+f;
const reduced=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function Logo(){return <a href="#home" className="logo" aria-label="Auno Healthcare home"><i/>auno<small>healthcare</small></a>}
function Pill({children,onClick,type='button',light}){return <button type={type} onClick={onClick} className={'pill'+(light?' light':'')}><span>{children}</span><b><ArrowUpRight size={17}/></b></button>}

/* three.js: soft living gradient behind the hero, reacts to pointer */
function Glow(){
 const ref=useRef(null);
 useEffect(()=>{
  if(reduced())return;
  const c=ref.current,box=c.parentElement;
  let r;try{r=new THREE.WebGLRenderer({canvas:c,alpha:true,antialias:false})}catch(e){return}
  r.setPixelRatio(Math.min(devicePixelRatio,1.5));
  const scene=new THREE.Scene(),cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
  const u={t:{value:0},a:{value:1},m:{value:new THREE.Vector2(.7,.5)}};
  const geo=new THREE.PlaneGeometry(2,2);
  const mat=new THREE.ShaderMaterial({uniforms:u,transparent:true,
   vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
   fragmentShader:`varying vec2 v;uniform float t,a;uniform vec2 m;
   float b(vec2 p,vec2 c,float r){return smoothstep(r,0.,distance(p,c));}
   void main(){vec2 p=vec2(v.x*a,v.y);
    vec3 col=vec3(1.,.78,.70)*b(p,vec2(.8*a+sin(t*.5)*.12,.55+cos(t*.4)*.1),.75)
            +vec3(.80,.92,.84)*b(p,vec2(.25*a+cos(t*.35)*.15,.25+sin(t*.5)*.1),.65)
            +vec3(1.,.86,.80)*b(p,vec2(m.x*a,m.y),.4)*.8;
    gl_FragColor=vec4(col,clamp(dot(col,vec3(.4)),0.,1.));}`});
  scene.add(new THREE.Mesh(geo,mat));
  const size=()=>{const w=box.clientWidth,h=box.clientHeight;r.setSize(w,h,false);u.a.value=w/h};
  size();const ro=new ResizeObserver(size);ro.observe(box);
  const target=new THREE.Vector2(.7,.5);
  const move=e=>{const b=box.getBoundingClientRect();target.set((e.clientX-b.left)/b.width,1-(e.clientY-b.top)/b.height)};
  window.addEventListener('pointermove',move,{passive:true});
  const tick=(time)=>{if(scrollY>innerHeight*1.2)return;u.t.value=time;u.m.value.lerp(target,.04);r.render(scene,cam)};
  gsap.ticker.add(tick);
  return()=>{gsap.ticker.remove(tick);ro.disconnect();removeEventListener('pointermove',move);geo.dispose();mat.dispose();r.dispose()};
 },[]);
 return <canvas ref={ref} className="glow" aria-hidden="true"/>
}

function Modal({open,onClose,service,setService,lenis}){
 const [date,setDate]=useState(''),[time,setTime]=useState(''),[name,setName]=useState(''),[phone,setPhone]=useState(''),[ok,setOk]=useState(false),[done,setDone]=useState(false);
 const panel=useRef(null);
 const [mo,setMo]=useState(0);
 const now=new Date(),today=new Date(now.getFullYear(),now.getMonth(),now.getDate());
 const base=new Date(today.getFullYear(),today.getMonth()+mo,1);
 const cells=[...Array(base.getDay()).fill(null),...Array.from({length:new Date(base.getFullYear(),base.getMonth()+1,0).getDate()},(_,i)=>new Date(base.getFullYear(),base.getMonth(),i+1))];
 const key=d=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
 const pick=date&&(([y,m,d])=>new Date(y,m-1,d).toLocaleDateString('en-IN',{day:'numeric',month:'long'}))(date.split('-'));
 const times=[['Morning',Sunrise],['Afternoon',Sun],['Evening',Moon]];
 const valid=service&&date&&time&&name.trim()&&phone.length===10&&ok;
 useEffect(()=>{
  if(!open)return;
  setDone(false);setMo(0);setDate('');setTime('');setName('');setPhone('');setOk(false);
  const prev=document.activeElement;
  if(lenis.current)lenis.current.stop();else document.body.style.overflow='hidden';
  const key=e=>e.key==='Escape'&&onClose();addEventListener('keydown',key);
  panel.current?.focus();
  const p=panel.current;if(p&&!reduced()){gsap.from(p.previousElementSibling,{opacity:0,duration:.35});gsap.from(p,{yPercent:6,opacity:0,scale:.97,duration:.55,ease:'power4.out'});const fs=p.querySelectorAll('.f');if(fs.length)gsap.from(fs,{opacity:0,y:14,stagger:.06,duration:.5,delay:.15,ease:'power3.out'})}
  return()=>{removeEventListener('keydown',key);if(lenis.current)lenis.current.start();else document.body.style.overflow='';prev&&prev.focus&&prev.focus()};
 },[open]);
 if(!open)return null;
 return <div className="modal" role="dialog" aria-modal="true" aria-labelledby="m-title">
  <div className="m-back" onClick={onClose}/>
  <div className="sheet" ref={panel} tabIndex={-1} data-lenis-prevent>
   <button className="x" onClick={onClose} aria-label="Close"><X size={20}/></button>
   {done?<div className="done"><span className="tick"><Check size={34}/></span><h3 id="m-title">Preview complete</h3><p>{service}, {pick}, {time}</p><p className="fine">This is a demo. Nothing was submitted and no appointment was booked.</p><Pill onClick={onClose}>Close</Pill></div>
   :<form onSubmit={e=>{e.preventDefault();if(valid)setDone(true)}}>
    <div className="f"><h3 id="m-title">Book a visit</h3><p className="fine">Demo only. Nothing is sent or stored.</p></div>
    <fieldset className="f"><legend>What do you need?</legend><div className="opts">{services.map(s=><button type="button" key={s.name} aria-pressed={service===s.name} className={'opt'+(service===s.name?' on':'')} onClick={()=>setService(s.name)}><img src={img(s.image)} alt=""/>{s.name}</button>)}</div></fieldset>
    <fieldset className="f"><legend>Pick a day</legend><div className="cal"><div className="cal-h"><button type="button" onClick={()=>setMo(mo-1)} disabled={mo===0} aria-label="Previous month"><ChevronLeft size={18}/></button><strong>{base.toLocaleDateString('en-IN',{month:'long',year:'numeric'})}</strong><button type="button" onClick={()=>setMo(mo+1)} disabled={mo>=2} aria-label="Next month"><ChevronRight size={18}/></button></div><div className="cal-g">{['S','M','T','W','T','F','S'].map((w,i)=><span key={i} className="wd">{w}</span>)}{cells.map((d,i)=>d?<button type="button" key={i} disabled={d<today} aria-pressed={date===key(d)} className={'cd'+(date===key(d)?' on':'')+(+d===+today?' td':'')} onClick={()=>setDate(key(d))}>{d.getDate()}</button>:<span key={i}/>)}</div></div></fieldset>
    <fieldset className="f"><legend>Preferred time</legend><div className="times">{times.map(([t,I])=><button type="button" key={t} aria-pressed={time===t} className={'tm'+(time===t?' on':'')} onClick={()=>setTime(t)}><I size={20}/>{t}</button>)}</div></fieldset>
    <div className="f two"><label>Name<input placeholder="Sample name" value={name} onChange={e=>setName(e.target.value)}/></label><label>Mobile<input type="tel" inputMode="numeric" maxLength={10} placeholder="10-digit sample" value={phone} onChange={e=>setPhone(e.target.value.replace(/\D/g,''))}/></label></div>
    <label className="f check"><input type="checkbox" checked={ok} onChange={e=>setOk(e.target.checked)}/>I understand this is a demo and no appointment will be made.</label>
    <div className="f"><button type="submit" className="pill" disabled={!valid}><span>Preview request</span><b><ArrowUpRight size={17}/></b></button></div>
   </form>}
  </div>
 </div>
}

const faqs=[['How do I request an appointment?','Pick a specialty, a preferred date and a time window, then send the request. This concept only simulates the flow.'],['Which services can I ask about?','Dentistry, Eye Care, Hair Treatment, HydraFacial, Neck PRP and Expert Consultation, as listed on the clinic’s public Instagram profile. Confirm availability with the clinic.'],['Is my slot confirmed?','No. Dates and times are preferences. A live system would have the clinic confirm them.'],['What happens to my details?','Nothing. This demo does not send or store anything, so please use sample information.']];

function App(){
 const root=useRef(null),formRef=useRef(null),lenis=useRef(null);
 const [open,setOpen]=useState(false),[selected,setSelected]=useState(''),[menu,setMenu]=useState(false),[faq,setFaq]=useState(0),[active,setActive]=useState(0),[dock,setDock]=useState(false);
 const go=(sel,off=0)=>{setMenu(false);const el=document.querySelector(sel);if(!el)return;lenis.current?lenis.current.scrollTo(el,{offset:off,duration:1.2}):el.scrollIntoView({behavior:reduced()?'auto':'smooth'})};
 const book=s=>{setMenu(false);if(typeof s==='string')setSelected(s);setOpen(true)};

 useLayoutEffect(()=>{
  const mm=gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)',()=>{
   const l=new Lenis({duration:1.1,syncTouch:false});lenis.current=l;
   l.on('scroll',ScrollTrigger.update);const tick=t=>l.raf(t*1000);gsap.ticker.add(tick);gsap.ticker.lagSmoothing(0);
   /* the one orchestrated moment: hero */
   gsap.timeline({defaults:{ease:'power4.out'}})
    .from('.ln>span',{yPercent:110,duration:1.1,stagger:.12})
    .from('.arch',{clipPath:'inset(100% 0% 0% 0% round 400px 400px 28px 28px)',duration:1.4,ease:'expo.out'},0.1)
    .from('.arch img',{scale:1.3,duration:1.8},0.1)
    .from('.hero-sub>*',{opacity:0,y:16,stagger:.1,duration:.8},.7)
    .from('.chip',{opacity:0,scale:.85,y:14,stagger:.15,duration:.8,ease:'back.out(1.6)'},1.1);
   gsap.to('.arch img',{yPercent:8,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
   gsap.utils.toArray('.chip').forEach((c,i)=>{gsap.to(c,{y:i?14:-14,duration:3+i,yoyo:true,repeat:-1,ease:'sine.inOut'})});
   /* promise lights up word by word */
   gsap.fromTo('.w',{opacity:.16},{opacity:1,stagger:.1,ease:'none',scrollTrigger:{trigger:'.promise',start:'top 75%',end:'bottom 55%',scrub:.5}});
   /* pinned specialties: scroll drives the active page */
   ScrollTrigger.create({trigger:'.method',start:'top top',end:'+='+services.length*55+'%',pin:true,scrub:true,
    onUpdate:s=>{gsap.set('.m-bar i',{scaleY:s.progress});setActive(Math.min(services.length-1,Math.floor(s.progress*services.length)))}});
   gsap.from('.foot h2',{yPercent:30,opacity:0,scrollTrigger:{trigger:'.foot',start:'top 80%',once:true},duration:1,ease:'power3.out'});
   const refresh=()=>ScrollTrigger.refresh();addEventListener('load',refresh);
   return()=>{removeEventListener('load',refresh);gsap.ticker.remove(tick);l.destroy();lenis.current=null};
  },root);
  return()=>mm.revert();
 },[]);
 useEffect(()=>{if(!menu)return;lenis.current&&lenis.current.stop();return()=>{lenis.current&&lenis.current.start()}},[menu]);
 useEffect(()=>{const f=()=>setDock(scrollY>240);addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f)},[]);

 return <div ref={root}>
  <header className="header"><Logo/>
   <nav className={menu?'open':''} aria-label="Site"><a href="#services" onClick={e=>{e.preventDefault();go('#services')}}>Specialties</a><a href="#faq" onClick={e=>{e.preventDefault();go('#faq')}}>FAQs</a><a href="#appointment" onClick={e=>{e.preventDefault();book()}}>Contact</a><span className="nav-cta"><Pill onClick={()=>book()}>Book a visit</Pill></span></nav>
   <button className="cta-sm" onClick={()=>book()}>Book a visit</button>
   <button className="burger" onClick={()=>setMenu(!menu)} aria-expanded={menu} aria-label={menu?'Close menu':'Open menu'}>{menu?<X size={20}/>:<Menu size={20}/>}</button>
  </header>
  <main id="home">
   <section className="hero pad"><Glow/>
    <div className="hero-copy">
     <h1><span className="ln"><span>Care, in a</span></span><span className="ln"><span><em>new light.</em></span></span></h1>
     <div className="hero-sub"><p>Dentistry, eye care, hair and skin under one roof. Begin with a conversation, not a form.</p><Pill onClick={()=>book()}>Request appointment</Pill></div>
    </div>
    <div className="hero-media">
     <div className="arch"><img src={img('hero.webp')} alt="Illustrative healthcare professional in conversation" fetchpriority="high"/></div>
     <div className="chip c1"><b>Six specialties</b><span>One place to begin</span></div>
     <div className="chip c2"><b>You choose the time</b><span>Morning, afternoon or evening</span></div>
    </div>
   </section>

   <section className="promise pad"><p>{'Every person is different. Every journey is personal. Your care should begin with a conversation.'.split(' ').map((w,i)=><span className="w" key={i}>{w} </span>)}</p></section>

   <section id="services" className="method">
    <div className="m-wrap pad">
     <div className="m-media">{services.map((s,i)=><img key={i} src={img(s.image)} alt={i===active?'Illustrative '+s.name:''} className={i===active?'on':''} loading="lazy"/>)}</div>
     <div className="m-text"><h2>One place.<br/><em>Many possibilities.</em></h2>
      <div className="m-list"><div className="m-bar"><i/></div>
       {services.map((s,i)=><button key={s.name} className={i===active?'on':''} onClick={()=>setActive(i)} aria-pressed={i===active}><strong>{s.name}</strong><span><span><em>{s.title}</em> {s.copy}<a role="link" tabIndex={i===active?0:-1} onClick={e=>{e.stopPropagation();book(s.name)}}>Request a consultation</a></span></span></button>)}
      </div></div>
    </div>
   </section>

   

   <section id="faq" className="faq pad"><h2>Good to <em>know.</em></h2>
    <div>{faqs.map(([q,a],i)=><div className={'q'+(faq===i?' on':'')} key={q}><button aria-expanded={faq===i} onClick={()=>setFaq(faq===i?-1:i)}><span>{q}</span><Plus size={20}/></button><div className="a"><div><p>{a}</p></div></div></div>)}</div>
   </section>
  </main>
  <footer className="foot pad"><h2>Let’s care<br/>for <em>you.</em></h2><Pill light onClick={()=>book()}>Request appointment</Pill>
   <div className="foot-b"><Logo/><a href="https://www.instagram.com/the_auno_healthcare/" target="_blank" rel="noreferrer"><Instagram size={18}/> Instagram</a></div>
   <p className="fine">Unofficial design concept. Illustrative photos and branding. The appointment form is a simulation.</p></footer>
  <Modal open={open} onClose={()=>setOpen(false)} service={selected} setService={setSelected} lenis={lenis}/>
  <div className={'dock'+(dock?' show':'')}><span>Ready for the first step?</span><button onClick={()=>book()}>Book a visit</button></div>
 </div>
}
createRoot(document.getElementById('root')).render(<App/>);