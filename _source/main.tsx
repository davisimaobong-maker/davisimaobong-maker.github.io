/// <reference types="vite/client" />
import {SkillNote,summaries} from "./SkillNotes"
import {Diagram} from "./Diagrams"
import {useEffect,useState,useRef} from 'react'
import {flushSync} from 'react-dom'
import {Inspector} from './Inspector'
import {createRoot} from 'react-dom/client'
import {TimerLab} from './TimerLab'
import {gsap} from 'gsap'
import wasm from './physics.wasm?url'

type Engine={solar:(h:number)=>number,demand:()=>number,current:(v:number)=>number,power:(v:number)=>number}
declare global {interface Window{engine?:Engine}}
async function boot(){
 const bytes=await (await fetch(wasm)).arrayBuffer()
 const {instance}=await WebAssembly.instantiate(bytes)
 const e=instance.exports as unknown as Engine
 if(e.current(9)===1 && e.power(18)===36 && e.solar(4)===750 && Math.abs(e.demand()-600/.9)<1e-8)window.engine=e
}
boot().catch(()=>console.info('Using standard calculations'))
function Viewer(){
 const [open,setOpen]=useState(false), [message,setMessage]=useState('')
 const [phase,setPhase]=useState(0), mount=useRef<HTMLDivElement>(null)
 const control=useRef<ReturnType<typeof import('./board').show>|null>(null)
 useEffect(()=>{
  if(!open)return
  let active=true
  setMessage('Loading 3D board…')
  import('./board').then(({show})=>{
   if(!active||!mount.current)return
   control.current=show(mount.current)
   setMessage('')
  }).catch(()=>{if(active){setOpen(false);setMessage('3D unavailable here. Showing the concept render.')}})
  return ()=>{active=false;control.current?.dispose();control.current=null}
 },[open])
 return <><div className="tools"><button aria-expanded={open} onClick={()=>{setPhase(0);setOpen(!open)}}>{open?'← Concept render':'◇  Explore in 3D'}</button>
 {open&&<><button onClick={()=>control.current?.reset()}>Reset view</button>
 <button disabled={!!message} onClick={()=>{control.current?.switchPhase(1-phase);setPhase(1-phase)}}>{phase?'Show green phase':'Show amber phase'}</button></>}
 <span role="status">{message}</span></div>
 {open&&<><div className="stage" ref={mount}/><p>Drag to rotate · Arrow keys to adjust · Red stays lit during both phases, as observed in the workshop.</p></>}</>
}
import {stories,skills} from './stories'
const get=(id:string)=>document.getElementById(id)!
const ids=Object.keys(stories)
const url=(id:string)=>'?project='+encodeURIComponent(id)
const routeId=()=>new URLSearchParams(location.search).get('project')||''
const title=(id:string)=>get(id).querySelector('h2')!.textContent!
const cover=document.querySelector<HTMLImageElement>('.opening img')!
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
function Gallery(){
 return <div className="gallery">{ids.map((id,i)=>{
  const story=stories[id]
  return <a key={id} href={url(id)} className="tile" aria-label={'Open full project: '+title(id)}>
   <div className="preview" ref={node=>{
    if(node&&!node.firstChild)node.append(id==='timer'?cover.cloneNode(true):get(id).querySelector('canvas')!)
   }}/>
   <div className="caption"><small>{String(i+1).padStart(2,'0')}　/　{story.category}</small>
    <h3>{title(id)}</h3><p>{story.question}</p><strong>View full project　↗</strong></div>
  </a>
 })}</div>
}
function Walkthrough({id}:{id:string}){
 const steps=stories[id].steps
 const [step,setStep]=useState(0)
 return <div className="walk">
  {id!=='timer'&&<Inspector key={id} id={id}/>}
  <Reference id={id}/>
  <div className="eyebrow">How it works · Select a stage</div>
  <div className="path">{steps.map(([name],i)=><button type="button" key={i} aria-pressed={step===i} aria-controls="explanation" onClick={()=>setStep(i)}><span>0{i+1}</span><Diagram id={id} index={i}/>{name}</button>)}</div>
  <div id="explanation" aria-live="polite"><p key={step}>{steps[step][1]}</p></div>
 </div>
}
const examples:Record<string,string>={"Arduino I/O":"arduino","Arduino IDE":"arduino",Sensors:"motion",Automation:"motion","Embedded systems":"arduino","555 timers":"timer","AC/DC circuit analysis":"circuit",Transformers:"transformer",Motors:"motor","Three-phase AC":"motor",Generators:"generator","Generator assembly":"generator","Solar PV":"solar","Power systems":"solar","Communication systems":"am","System modelling":"pendulum","AI circuit evaluation":"circuit"}
function Skills(){
 return <>{skills.map(([group,items,id])=><div key={group} className="skills-group">
 <h3>{group}</h3><p className="skillIntro">{summaries[group]}</p><ul>{items.map(item=><li key={item}>{examples[item]?<a href={url(examples[item])+'#reference'}>{item} ↗</a>:<SkillNote name={item}/>}</li>)}</ul>
 <a href={url(id)}>{title(id)}　↗</a></div>)}</>
}
function mount(parent:Element,element:React.ReactNode,first=false){
 const slot=document.createElement('div')
 if(first)parent.prepend(slot);else parent.append(slot)
 createRoot(slot).render(element)
}
const main=document.querySelector('main')!
const boardLink=document.createElement('a')
boardLink.href=url('timer');boardLink.className='boardLink'
boardLink.setAttribute('aria-label','Open the full dual 555 traffic light project')
cover.replaceWith(boardLink);boardLink.append(cover)
const viewer=get('viewer')
const pause=get('global')
// Reuse the actual simulation canvases. Their renderers and input listeners
// stay attached as each canvas moves between the gallery and its workbench.
const homeTitle='Davis Etieno | Engineering Portfolio'
const titles=ids.map(title)
const canvases=ids.map(id=>get(id).querySelector('canvas'))
const projects=get('projects')
const bar=document.createElement('div')
bar.className='bar'
projects.querySelector('.jump')!.replaceWith(bar)
bar.append(pause)
const opening=viewer.parentElement!
const log=get('timer').firstElementChild!
const inspect=document.createElement('a')
inspect.href=url('timer')
inspect.className='single'
inspect.textContent='Inspect the 22 board features ↗'
log.append(document.createElement('br'),inspect)
document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach(a=>{
 if(ids.includes(a.hash.slice(1)))a.href=url(a.hash.slice(1))
  else a.href="./"+a.hash
})
document.querySelector('.leader a')!.textContent='Explore the 555 board　↗'
const routeSlot=document.createElement('div')
main.prepend(routeSlot)
const navRoot=createRoot(routeSlot)
const viewRoot=createRoot(viewer)
let active=''
let initialized=false
let cleanup=()=>{}
function catalog(){
 if(initialized)return
 initialized=true
 flushSync(()=>{
  mount(projects,<Gallery/>)
  createRoot(document.querySelector('.skills-grid')!).render(<Skills/>)
 })
 if(!reduced && document.documentElement.dataset.quiet!=='true' && 'IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
   if(e.isIntersecting){observer.unobserve(e.target);gsap.from(e.target,{y:8,opacity:.7,duration:.22,ease:'power2.out'})}
  }))
  document.querySelectorAll('.tile, .bio, .skills-group').forEach(s=>observer.observe(s))
 }
}
function showPage(id:string){
 cleanup()
 active=id
 const current=ids.indexOf(id)
 const solo=current>=0
 document.body.classList.toggle('solo',solo)
 document.body.classList.toggle('catalog',!solo)
 document.body.classList.remove('inverse')
 document.documentElement.dataset.project=id
 document.title=solo?titles[current]+' · Davis Etieno':homeTitle
 if(!solo){
  catalog()
  flushSync(()=>{navRoot.render(null);viewRoot.render(<Viewer key="home"/>)})
  window.dispatchEvent(new Event('catalogready'))
  cleanup=()=>{}
  return
 }
 const project=get(id)
 project.classList.add('selected')
 const next=(current+1)%ids.length
 const details=project.querySelector('details')!
 const wasOpen=details.open
 details.open=true
 const slot=document.createElement('div')
 project.append(slot)
 const walk=createRoot(slot)
 const lab=document.createElement('div')
 lab.className='labSlot'
 const canvas=canvases[current]
 const preview=canvas?.parentElement
 if(id==='timer'){
  log.querySelector('h2')!.textContent='Workshop notes'
  inspect.hidden=true
  log.append(viewer)
  project.prepend(lab)
 }else{
  const viz=project.querySelector('.viz')!
  if(canvas&&preview!==viz)viz.prepend(canvas)
  viz.append(pause)
 }
 const labRoot=id==='timer'?createRoot(lab):null
 flushSync(()=>{
  navRoot.render(<div className="route"><a href="./#projects">← All projects</a><span>{current+1} / {ids.length}</span><a href={url(ids[next])}>Next · {titles[next]} →</a></div>)
  viewRoot.render(id==='timer'?<Viewer key="workshop"/>:null)
  labRoot?.render(<TimerLab src={cover.src}/>)
  walk.render(<Walkthrough id={id}/>)
 })
 window.dispatchEvent(new Event('resize'))
 cleanup=()=>{
  project.classList.remove('selected')
  details.open=wasOpen
  walk.unmount();slot.remove()
  labRoot?.unmount();lab.remove()
  if(id==='timer'){
   log.querySelector('h2')!.textContent=titles[0]
   inspect.hidden=false
   opening.insertBefore(viewer,boardLink)
  }else{
   if(canvas&&preview&&preview!==canvas.parentElement)preview.prepend(canvas)
   bar.append(pause)
  }
 }
}
function navigate(target:URL,restore?:number){
 const key=target.searchParams.get('project')||''
 if(key!==active)showPage(key)
 const anchor=get(target.hash.slice(1))
 const focus=anchor||main.querySelector<HTMLElement>(key?'.selected h2':'#film h1')
 if(focus){focus.tabIndex=-1;focus.focus({preventScroll:true})}
 if(restore!==undefined)scrollTo({top:restore,behavior:'instant'})
 else if(anchor)anchor.scrollIntoView({behavior:'instant'})
 else scrollTo({top:0,behavior:'instant'})
}
showPage(routeId())
if(location.hash&&get(location.hash.slice(1)))get(location.hash.slice(1)).scrollIntoView()
document.addEventListener('click',e=>{
 if(e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
 const a=(e.target as Element).closest('a')
 if(!a||a.target||a.hasAttribute('download'))return
 const to=new URL(a.href,location.href)
 if(to.origin!==location.origin||to.pathname!==location.pathname)return
 const key=to.searchParams.get('project')||''
 if(key&&!ids.includes(key))return
 if(!key&&!active&&to.hash)return
 e.preventDefault()
 history.replaceState({y:scrollY},'',location.href)
 history.pushState(null,'',to)
 navigate(to)
})
window.addEventListener('popstate',e=>navigate(new URL(location.href),e.state?.y))
function references(){return {
  "timer": [
    "0",
    "NE555 timer IC",
    "The notch marks the end of the package where pin numbering begins.",
    "Stefan506",
    "by-sa/3.0",
    "https://commons.wikimedia.org/wiki/File:Signetics_NE555N.JPG"
  ],
  "arduino": [
    "1",
    "Arduino Uno R3",
    "Look for the A0–A5 inputs along the edge. The model uses A0 to sample a sensor voltage.",
    "SparkFun Electronics",
    "by/2.0",
    "https://commons.wikimedia.org/wiki/File:Arduino_Uno_-_R3.jpg"
  ],
  "motor": [
    "2",
    "Squirrel-cage rotor model",
    "The bars join at the end rings. A rotating magnetic field induces current in this closed cage.",
    "Meggar",
    "by-sa/3.0",
    "https://commons.wikimedia.org/wiki/File:Squirrel_cage.jpg"
  ],
  "transformer": [
    "3",
    "Toroidal transformer",
    "Copper windings wrap around a shared ring core. The core carries magnetic flux between them.",
    "BillC",
    "by-sa/3.0",
    "https://commons.wikimedia.org/wiki/File:Small_toroidal_transformer.jpg"
  ],
  "pendulum": [
    "4",
    "Foucault pendulum, Paris",
    "The suspended bob swings beneath the dome. The simulation isolates the effect of length on swing time.",
    "Rémih",
    "by-sa/3.0",
    "https://commons.wikimedia.org/wiki/File:Panth%C3%A9on_Pendule_de_Foucault2.JPG"
  ],
  "motion": [
    "5",
    "PIR motion detector",
    "The segmented lens directs changing infrared radiation onto the detector inside.",
    "Versatile Techno",
    "by-sa/4.0",
    "https://commons.wikimedia.org/wiki/File:PIR_Motion_Sensor-Sensinova_%28SN-PR11%29.png"
  ],
  "generator": [
    "6",
    "Ames AC power plant, 1891",
    "The machinery in this historical installation drove a generator to produce alternating voltage.",
    "Unknown",
    "",
    "https://commons.wikimedia.org/wiki/File:Ames_Colorado_generator_alternating_current_power_plant_1891_Gold_King_Mine.png"
  ],
  "solar": [
    "7",
    "Photovoltaic array",
    "Each row combines panels to collect sunlight over a larger area.",
    "NREL",
    "",
    "https://commons.wikimedia.org/wiki/File:NREL_Array.jpg"
  ],
  "am": [
    "8",
    "AM radio spectrum",
    "The central carrier sits between two sidebands. Compare their spacing with the message frequency.",
    "Mysid",
    "",
    "https://commons.wikimedia.org/wiki/File:AM_signal.jpg"
  ],
  "circuit": [
    "9",
    "Axial resistors",
    "Read the bands from the end opposite the tolerance band to identify resistance.",
    "Evan-Amos",
    "",
    "https://commons.wikimedia.org/wiki/File:Electronic-Axial-Lead-Resistors-Array.png"
  ]
} as Record<string,string[]>}
function Reference({id}:{id:string}){
 const [n,name,note,credit,license,source]=references()[id]
 const [zoom,setZoom]=useState(false)
 const ref=useRef<HTMLElement>(null)
 useEffect(()=>{
  if(location.hash==='#reference')ref.current?.scrollIntoView({block:'start'})
 },[])
 return <article id="reference" ref={ref}>
  <button className="optic" aria-label={'Magnify '+name} aria-pressed={zoom}
   onClick={()=>setZoom(!zoom)} onPointerMove={e=>{
    if(!zoom||e.pointerType==='touch')return
    const b=e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--point',((e.clientX-b.left)/b.width*100)+'% '+((e.clientY-b.top)/b.height*100)+'%')
   }}><img alt={name} src={'./references/'+n+'.webp'}/><span>{zoom?'− Reset':'＋ Zoom'}</span></button>
  <div><small>Visual reference · Wikimedia Commons</small><h3>{name}</h3><p>{note}</p>
  {id==='motor'&&<svg viewBox="0 0 300 96" role="img" aria-label="Three AC phases separated by 120 degrees">
   <path d="M8 42H292" stroke="currentColor" opacity=".4"/>
   {['#5498ff','#c97922','#16a588'].map((color,i)=><g key={i}>
    <polyline fill="none" stroke={color} strokeWidth="2.5" points={Array.from({length:141},(_,j)=>[10+j*2,42-31*Math.sin(2*Math.PI*(j/140-i/3))].join()).join(' ')}/>
    <text x={12+i*98} y="92" fill="currentColor" fontSize="12">{'L'+(i+1)+' · '+i*120+'°'}</text></g>)}
  </svg>}
  <small><a href={source} target="_blank" rel="noreferrer">{credit} ↗</a> · {license?<a href={'https://creativecommons.org/licenses/'+license+'/'}>CC {license.replace('/',' ').toUpperCase()}</a>:'Public domain'} · Resized, WebP</small></div>
 </article>
}
