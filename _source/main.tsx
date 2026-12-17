/// <reference types="vite/client" />
import {useEffect,useState,useRef} from 'react'
import {createRoot} from 'react-dom/client'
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
createRoot(document.getElementById('viewer')!).render(<Viewer/>)
const projects=Array.from(document.querySelectorAll<HTMLElement>('section.project'))
function ProjectNav({index}:{index:number}){
 const next=projects[(index+1)%projects.length]
 return <div className="route"><a href="./#projects">← All projects</a><span>{index+1} / {projects.length}</span><a href={'?project='+next.id}>Next project →</a></div>
}
const selected=new URLSearchParams(location.search).get('project')
const current=projects.findIndex(el=>el.id===selected)
if(current>=0){
 const project=projects[current]
 document.title=project.querySelector('h2')!.textContent+' · Davis Etieno'
 document.body.classList.add('solo')
 project.classList.add('selected')
 const slot=document.createElement('div')
 document.querySelector('main')!.prepend(slot)
 createRoot(slot).render(<ProjectNav index={current}/>)
 project.querySelector('details')!.open=true
 document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach(a=>a.href='./'+a.hash)
 const pause=document.getElementById('global')!
 project.querySelector('.viz')!.append(pause)
}else{
 projects.forEach(el=>{
  const a=document.createElement('a')
  a.href='?project='+el.id
  a.className='single'
  a.textContent='Open project ↗'
  a.setAttribute('aria-label','Open '+el.querySelector('h2')!.textContent)
  el.querySelector('.labcheck')!.after(a)
 })
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
   if(e.isIntersecting){observer.unobserve(e.target);gsap.from(e.target,{y:22,opacity:.45,duration:.55,ease:'power2.out'})}
  }))
  document.querySelectorAll('main>section:not(.opening)').forEach(s=>observer.observe(s))
 }
}
