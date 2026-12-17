/// <reference types="vite/client" />
import {Diagram} from "./Diagrams"
import {useEffect,useState,useRef} from 'react'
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
const selected=new URLSearchParams(location.search).get('project')||''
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
  <div className="eyebrow">How it works · Select a stage</div>
  <div className="path">{steps.map(([name],i)=><button type="button" key={i} aria-pressed={step===i} aria-controls="explanation" onClick={()=>setStep(i)}><span>0{i+1}</span><Diagram id={id} index={i}/>{name}</button>)}</div>
  <div id="explanation" aria-live="polite"><p key={step}>{steps[step][1]}</p></div>
 </div>
}
function Skills(){
 return <>{skills.map(([group,items,id])=><div key={group} className="skills-group">
 <h3>{group}</h3><ul>{items.map(item=><li key={item}>{item}</li>)}</ul>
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
const current=ids.indexOf(selected)
if(current>=0){
 const project=get(selected)
 document.title=title(selected)+' · Davis Etieno'
 document.body.classList.add('solo')
 project.classList.add('selected')
 const next=ids[(current+1)%ids.length]
 mount(main,<div className="route"><a href="./#projects">← All projects</a><span>{current+1} / {ids.length}</span><a href={url(next)}>Next · {title(next)} →</a></div>,true)
 project.querySelector('details')!.open=true
 document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach(a=>a.href='./'+a.hash)
 if(selected==='timer'){
  const log=project.firstElementChild!
  log.querySelector('h2')!.textContent='Workshop notes'
  log.append(viewer)
  const slot=document.createElement('div')
  slot.className='labSlot'
  project.prepend(slot)
  createRoot(slot).render(<TimerLab src={cover.src}/>)
  createRoot(viewer).render(<Viewer/>)
 }else{
  project.querySelector('.viz')!.append(pause)
 }
 mount(project,<Walkthrough id={selected}/>)
 if(!reduced)gsap.from(project,{opacity:.25,y:0,duration:.2,ease:'power2.out'})
}else{
 createRoot(viewer).render(<Viewer/>)
 document.body.classList.add('catalog')
 const projects=get('projects')
 const oldHash=location.hash.slice(1)
 if(ids.includes(oldHash)&&oldHash!=='timer')location.replace(url(oldHash))
 document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach(a=>{
  if(ids.includes(a.hash.slice(1)))a.href=url(a.hash.slice(1))
 })
 document.querySelector('.leader a')!.textContent='Explore the 555 board　↗'
 const inspect=document.createElement('a')
 inspect.href=url('timer')
 inspect.className='single'
 inspect.textContent='Inspect the 22 board features ↗'
 get('timer').firstElementChild!.append(document.createElement('br'),inspect)
 const bar=document.createElement('div')
 bar.className='bar'
 projects.querySelector('.jump')!.replaceWith(bar)
 bar.append(pause)
 mount(projects,<Gallery/>)
 createRoot(document.querySelector('.skills-grid')!).render(<Skills/>)
 if(!reduced && 'IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
   if(e.isIntersecting){observer.unobserve(e.target);gsap.from(e.target,{y:8,opacity:.7,duration:.22,ease:'power2.out'})}
  }))
  requestAnimationFrame(()=>document.querySelectorAll('.tile, .bio, .skills-group').forEach(s=>observer.observe(s)))
 }
}
