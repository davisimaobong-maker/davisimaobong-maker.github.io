import {useEffect,useState,type CSSProperties} from 'react'
import {groups,parts,pinNames,type Part} from './components'
import styles from './timer.css?inline'
import {photos,PhotoImage,PhotoCredit} from './InspectionPhotos'

const W=887,H=443.5
const stages=['Go','Caution','Stop']
const ids=['D3','D2','D1']
const percent=(v:number)=>100*v+'%'
function region(p:Part):CSSProperties{
 return {left:percent(p.x/W),top:percent(p.y/H),width:percent(p.w/W),height:percent(p.h/H)}
}
function Magnifier({part:p,src}:{part:Part,src:string}){
 const width=Math.max(120,p.w*1.32,p.h*1.68)
 return <div className="magnifier" aria-hidden="true">
  <img src={src} alt="" style={{transform:`scale(${W/width}) translate(${percent(-p.x/W)},${percent(-p.y/H)})`}}/>
  <span>{p.id}</span>
 </div>
}
function Timing(){
 const [r,setR]=useState(10),[c,setC]=useState(100)
 const seconds=1.1*r*c/1000
 return <details className="rc"><summary>Try a 555 timing calculation</summary>
 <p>Example one-shot pulse duration · t ≈ 1.1 RC. These inputs are independent of the light sequence.</p>
 <label>Resistance · {r} kΩ<input aria-label="Resistance" type="range" min="1" max="100" value={r} onChange={e=>setR(+e.target.value)}/></label>
 <label>Capacitance<select value={c} onChange={e=>setC(+e.target.value)}>{[1,10,47,100,220].map(n=><option key={n} value={n}>{n} µF</option>)}</select></label>
 <output>Pulse duration ≈ {seconds.toFixed(3)} s</output>
 </details>
}
function prefersQuiet(){
 return document.documentElement.dataset.quiet==='true'||matchMedia('(prefers-reduced-motion: reduce)').matches
}
export function TimerLab({src}:{src:string}){
 const [pinned,pin]=useState<Part|null>(null),[hover,preview]=useState<Part|null>(null)
 const [phase,change]=useState(0),[fault,observe]=useState(true),[playing,play]=useState(!prefersQuiet())
 const active=pinned||hover||parts.find(p=>p.id==='U1')!
 const count=fault?2:3
 const lit=(id:string)=>id===ids[phase]||(fault&&id==='D1')
 function clear(){pin(null);preview(null)}
 function choose(p:Part){
  if(pinned===p){clear();return}
  pin(p);preview(null)
  if(innerWidth<=900)requestAnimationFrame(()=>{
   const panel=document.getElementById('inspection')
   if(panel && (panel.getBoundingClientRect().bottom>innerHeight || panel.getBoundingClientRect().top<110))
    panel.scrollIntoView({block:'nearest',behavior:prefersQuiet()?'instant':'smooth'})
  })
 }
 useEffect(()=>{
  function escape(e:KeyboardEvent){if(e.key==='Escape'){pin(null);preview(null)}}
  function stop(){if(prefersQuiet())play(false)}
  const observer=new MutationObserver(stop)
  observer.observe(document.documentElement,{attributes:true,attributeFilter:['data-quiet']})
  const media=matchMedia('(prefers-reduced-motion: reduce)')
  media.addEventListener('change',stop)
  window.addEventListener('keydown',escape)
  return ()=>{window.removeEventListener('keydown',escape);observer.disconnect();media.removeEventListener('change',stop)}
 },[])
 useEffect(()=>{
  if(!playing)return
  const timer=setInterval(()=>change(n=>(n+1)%count),3000)
  return ()=>clearInterval(timer)
 },[playing,count])
 const reference=photos[({'Timers':'timer','Resistors':'resistor','Capacitors':'capacitor','LEDs':'led','Power & I/O':'wire','Board':'breadboard'} as Record<string,string>)[active.group]]
 const buttons=(p:Part)=>({
  type:'button' as const,'aria-label':p.id+' · '+p.name,'aria-pressed':pinned===p,
  'data-active':active===p,'aria-controls':'inspection',
  onPointerEnter:(e:React.PointerEvent)=>{if(e.pointerType!=='touch')preview(p)},
  onFocus:()=>preview(p),onClick:()=>choose(p)
 })
 return <div className="lab555">
 <style>{styles}</style>
 <div className="labTitle"><div><h2>Traffic light <em>prototype</em></h2><p>I built this circuit on a breadboard, then moved it to vero board. Green changed to amber, but red stayed on. I intended only one LED to light at a time. The cause is still unconfirmed.</p>
 <p><b>Simulated playback</b> · Illustrated board. Hover to magnify. Tap a part to pin it, or choose its label below.</p></div>
 <button onClick={clear} disabled={!pinned}>Unpin</button></div>
 <div className="station">
 <div className="bench">
 <div className="sequence">
 <div>{['Observed','Intended'].map((label,i)=><button key={label} aria-pressed={fault===(i===0)} onClick={()=>{observe(i===0);change(0)}}>{label}</button>)}</div>
 <button onClick={()=>play(!playing)}>{playing?'Pause':'Play'}</button>
 </div>
 <div className="circuitView">
 <img src={src} alt="Illustrated dual 555 board with three LEDs and power connector" draggable="false"/>
 {parts.filter(p=>p.group==='LEDs').map(p=><span key={p.id} className={'beam '+(lit(p.id)?'lit':'')} style={{...region(p),'--lamp':p.color} as CSSProperties}/>)}
 {parts.map(p=><button key={p.id} {...buttons(p)} className="hot" style={region(p)}><span>{p.id}</span></button>)}
 </div>
 <div className="phases">{stages.slice(0,count).map((s,i)=><button key={s} aria-pressed={phase===i} onClick={()=>{play(false);change(i)}}>{s}</button>)}
 <strong>{fault?'Red + ':''}{['green','amber','red'][phase]}</strong></div>
 <p className="legend">{fault?'Red stayed on during both phases in the workshop.':'The target sequence lights one LED at a time.'} Playback uses illustrative three-second steps.</p>
 </div>
 <div id="inspection">
 <Magnifier part={active} src={src}/>
 <small>{pinned?'Pinned':'Inspecting'} · {active.group}</small>
 <h3>{active.name}</h3>
 <p>{active.description}</p><p>{active.check}</p>
 {active.group==='Timers'&&<details><summary>Eight timer pins</summary><ol>{pinNames.map(n=><li key={n}>{n}</li>)}</ol></details>}
 {active.group==='LEDs'&&<strong>{lit(active.id)?'Lit':'Off'} · {stages[phase]} phase</strong>}
 {reference&&<div className="timerReference"><div className="physicalFrame"><PhotoImage item={reference}/></div><PhotoCredit item={reference}/><small>Component example, not my original bench photo.</small></div>}
 </div>
 </div>
 <div className="parts">{groups.map(g=><div key={g}><small>{g}</small><div>{parts.filter(p=>p.group===g).map(p=><button key={p.id} {...buttons(p)}>{p.id}</button>)}</div></div>)}</div>
 <p className="legend">Concept render · Select any of the 22 labels. Component functions are examples. The illustration is not a verified wiring diagram. <a href="https://www.ti.com/product/NE555" target="_blank" rel="noreferrer">NE555 reference ↗</a></p>
 <Timing/>
 </div>
}
