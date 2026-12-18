import {useState} from 'react'
import {photos,partPhotos,systemPhotos,PhotoImage,PhotoCredit} from './InspectionPhotos'

// Coordinates refer to the same 600 × 300 drawing as the visible markers.
type Point=[number,number,string,string]
type MapSpec={art:React.ReactNode,parts:Point[]}
const range=(n:number)=>Array.from({length:n},(_,i)=>i)
function Trace({x,y,w,h,cycles,am=false}:{x:number,y:number,w:number,h:number,cycles:number,am?:boolean}){
 return <polyline points={range(301).map(i=>{
  const a=i*Math.PI/150
  return [x+w*i/300,y-h*Math.sin(a*cycles)*(am?1+.65*Math.cos(2*a):1)].join(',')
 }).join(' ')}/>
}
const maps:Record<string,MapSpec>={
 arduino:{
 art:<>
  <rect x="34" y="85" width="112" height="132" rx="13" fill="#126251"/>
  <circle cx="90" cy="146" r="36" fill="#163231"/>
  <path d="M65 148h10v-18h10v32h10v-32h10v18h10M146 175H194V221H285" stroke="#ffc16b"/>
  <rect x="214" y="32" width="232" height="226" rx="14" fill="#126683"/>
  <path d="M194 175v46h91" stroke="#ffc16b"/>
  <rect x="199" y="72" width="65" height="51" fill="#b3c6db"/>
  <rect x="298" y="111" width="106" height="58" rx="5" fill="#101c33"/>
  {range(8).map(i=><path key={i} d={'M'+(309+i*12)+' 100v11m0 58v11'}/>)}
  {range(6).map(i=><path key={i} d={'M'+(285+i*24)+' 218v6m0-159v6'} stroke="#ffce83" strokeWidth="9"/>)}
  <path d="M285 217v-27h26v-10M384 100V68H480l6-9 12 18 12-18 12 18 6-9h18v48M536 158v38h-90M90 217v53h145v-12M90 85V45h124" stroke="#ffc16b"/>
  <path d="M525 159v-29a17 17 0 0 1 34 0v29z" fill="#ee775b"/>
  <text x="257" y="250">A0</text><text x="236" y="165">UNO</text>
  <text x="51" y="76">Sensor</text><text x="152" y="294">GND</text>
  <text x="45" y="39">VCC</text><text x="519" y="225">LED</text>
 </>,
 parts:[[90,146,'Sensor','The sensor converts a physical change into a voltage. The slider stands in for that voltage, so no particular sensor calibration is assumed.'],[194,192,'Signal wire','The gold signal lead carries the sensor voltage to A0. The sensor and board need a shared ground so the voltage has a common reference.'],[285,221,'A0 input','A0 is an analogue input. The board measures its voltage relative to ground. This model uses a 5 V reference.'],[351,140,'ADC','Inside the microcontroller, a 10-bit converter maps the input to 0–1023. At 2.5 V the model reads 512.'],[384,68,'Digital output','The program compares the reading with 512. It sets the output high at or above that threshold.'],[542,137,'Indicator LED','The LED shows the on/off decision. The series resistor limits current. This is an illustrative output stage.']]},
 motor:{
 art:<>
  <circle cx="303" cy="149" r="126" strokeWidth="12"/>
  {range(12).map(i=><rect key={i} transform={'rotate('+i*30+' 303 149)'} x="281" y="39" width="44" height="26" rx="9" stroke={['#ffac67','#76decb','#a4a3ff'][i%3]}/>)}
  <circle cx="303" cy="149" r="72" fill="#365375"/>
  {range(12).map(i=><circle key={i} transform={'rotate('+i*30+' 303 149)'} cx="303" cy="94" r="5" fill="#ffc16b"/>)}
  <circle cx="303" cy="149" r="24" fill="#96aec8"/>
  <path d="M40 102H183M40 149H176M40 196H184M450 64Q497 145 450 232l1-29m-1 29 24-12" stroke="#ffbd75"/>
  <text x="37" y="83">L1 – L3</text>
 </>,
 parts:[[92,149,'Three phases','The three supply waveforms are separated by 120 electrical degrees. Together they drive a rotating magnetic field.'],[303,52,'Stator','The stationary windings create a rotating field. With four poles at 50 Hz its speed is 1,500 rpm.'],[303,204,'Rotor cage','Changing flux induces currents in the conducting bars. Their interaction with the field produces torque.'],[303,149,'Shaft','The shaft transfers mechanical power to a load. At the assumed 4% slip the motor runs at 1,440 rpm at 50 Hz.'],[469,148,'Field rotation','The field leads the rotor during motoring. The difference in their speeds is what allows induction in the rotor.']]},
 transformer:{
 art:<>
  <rect x="167" y="50" width="266" height="200" rx="20" stroke="#6d8da7" strokeWidth="42"/>
  {range(9).map(i=><path key={i} d={'M128 '+(93+i*14)+'l78-9M394 '+(93+i*14)+'l78-9'} stroke="#ffb066" strokeWidth="8"/>)}
  <path d="M128 93H60v34m0 46v32h68M472 84h68v35m0 64v13h-68M257 50h86l-14-9m14 9-14 9"/>
  <circle cx="60" cy="150" r="23"/><Trace x={45} y={150} w={30} h={9} cycles={1}/>
  <rect x="527" y="119" width="26" height="64"/>
 </>,parts:[[60,150,'AC source','The model applies 12 V AC to the input. Alternating current produces a changing magnetic flux.'],[167,148,'Primary','The 100-turn input winding establishes flux in the core. Each turn links the same ideal flux.'],[300,50,'Magnetic core','The core guides flux through both windings. In an ideal transformer energy transfers magnetically without a conductive connection.'],[433,148,'Secondary','Change the secondary turns above. At 200 turns the ideal voltage is twice the primary voltage. The loops shown are symbolic.'],[540,150,'Load','The output can supply a load. Doubling voltage halves available current at the same ideal power.']]},
 pendulum:{
 art:<>
  <path d="M171 43H394M281 43V259M209 240Q281 267 353 240" strokeDasharray="7 6"/>
  <path d="M221 41H341M281 43L353 240M281 124Q296 124 309 119" stroke="#ffbc72" strokeWidth="5"/>
  <circle cx="281" cy="43" r="11"/><circle cx="353" cy="240" r="22" fill="#518bbc"/>
  <path d="M382 240h65v43l-9-12m9 12 9-12"/><text x="329" y="113">20°</text>
 </>,parts:[[281,43,'Pivot','The upper end is fixed. The bob swings about this point.'],[316,142,'Length','Measure from the pivot to the centre of the bob. Quadrupling this length doubles the small-angle period.'],[281,207,'Equilibrium','At the lowest point gravity has no tangential component. A swinging bob passes this point at its highest speed for that swing.'],[353,240,'Bob','The model treats the bob as a point mass. Its mass cancels from the ideal equation of motion.'],[447,255,'Gravity','Weight points down. Its component along the arc accelerates the bob back toward the lowest point.']]},
 motion:{
 art:<>
  <path d="M33 112q-31 38 0 76M51 126q-18 24 0 48M161 150H230M301 150h49m86 0h76"/>
  <rect x="64" y="84" width="98" height="132" rx="9" fill="#145d60"/>
  <circle cx="113" cy="150" r="41" fill="#89aeca"/><path d="M72 150h82M113 109q-44 41 0 82m0-82q44 41 0 82"/>
  <path d="M230 110v80l55-40z"/><circle cx="293" cy="150" r="8"/>
  <circle cx="393" cy="150" r="43"/><path d="M393 122v28l18 10"/>
  <circle cx="543" cy="150" r="31" fill="#9d6231"/><path d="M522 128l42 44m0-44-42 44"/>
  <text x="92" y="246">PIR</text><text x="366" y="226">3 s</text>
 </>,parts:[[113,150,'PIR detector','The lens directs infrared energy onto sensing elements. Changes across the detection zones can indicate movement.'],[247,150,'Inverted logic','Detection commands the lamp off. This project reverses the familiar motion-activated lighting response.'],[393,150,'Delay','Once motion clears, the simulation waits three seconds before turning the light back on. New detection cancels the wait.'],[543,150,'Lamp','The lamp represents the controlled output. Try Simulate movement above to see the response.']]},
 generator:{
 art:<>
  <rect x="38" y="71" width="87" height="158" rx="9" fill="#8d4352"/><rect x="344" y="71" width="87" height="158" rx="9" fill="#285e9c"/>
  <text x="73" y="115">N</text><text x="379" y="115">S</text>
  <path d="M125 118h219m-219 64h219M233 14v270" strokeDasharray="6 6"/>
  <path d="M163 82l95-29 48 163-95 29zM177 91l73-22 42 139-73 22z" stroke="#ffbc72" strokeWidth="7"/>
  <path d="M196 45q37-32 74-2l-14-1m14 1-3-14M466 150h116"/>
  <Trace x={466} y={150} w={116} h={59} cycles={1}/>
  <text x="502" y="241">AC</text>
 </>,parts:[[81,150,'Stator · north pole','In this rotating-coil illustration the stationary field poles form the stator. They establish a magnetic field across the air gap. Field lines in the gap run from north to south.'],[233,30,'Drive shaft','Mechanical input rotates the coil. In this simplified two-pole model one revolution produces one electrical cycle.'],[197,151,'Rotor · coil','The rotating assembly is the rotor in this model. As the coil turns, its magnetic flux linkage changes. Faster rotation raises peak voltage when field strength, turns and area stay fixed.'],[387,150,'South pole','Flux crosses the gap toward this pole. The coil moves relative to the field in this model.'],[523,150,'AC waveform','The induced voltage reverses every half-turn. It peaks when flux linkage is changing fastest.']]},
 solar:{
 art:<>
  <circle cx="65" cy="58" r="24" fill="#f6af59"/>
  <path d="M65 16v8m-40 34h8m64 0h8M39 32l6 6M89 33l-6 6"/>
  <path d="M70 104h136l-39 113H31z" fill="#254f95"/>
  <path d="M104 104L65 217m73-113L99 217m73-113-39 113M57 142h136M44 180h136M187 160H249M333 160H388M462 160h49M291 195v32"/>
  <rect x="249" y="125" width="84" height="70" rx="6"/><text x="273" y="150">DC</text>
  <rect x="250" y="228" width="82" height="44" rx="5"/><path d="M265 249h14m-7-7v14m26-7h14"/>
  <rect x="388" y="120" width="74" height="80" rx="6"/><Trace x={399} y={160} w={52} h={16} cycles={1}/>
  <circle cx="544" cy="160" r="33"/><path d="M521 137l46 46m0-46-46 46"/>
 </>,parts:[[119,160,'PV array','The model multiplies 250 W by peak sun hours and a 0.75 yield factor. Four hours gives 750 Wh of DC energy.'],[291,160,'Controller','A charge controller manages energy delivered to storage. This functional diagram does not model its switching behaviour.'],[291,250,'Battery','Storage can supply energy after sunset. The balance above does not size a battery or guarantee overnight operation.'],[425,160,'Inverter','DC becomes AC. At 90% efficiency, a 600 Wh AC demand requires about 667 Wh on the DC side.'],[544,160,'AC load','A 120 W load running for five hours uses 600 Wh. This is an example load, not a site measurement.']]},
 am:{
 art:<>
  <Trace x={25} y={78} w={145} h={30} cycles={2}/><Trace x={25} y={222} w={145} h={26} cycles={9}/>
  <path d="M178 78h96v34m-96 110h96v-34M312 150h54"/>
  <circle cx="274" cy="150" r="38"/><path d="M256 132l36 36m0-36-36 36"/>
  <Trace x={373} y={150} w={202} h={45} cycles={20} am/>
  <text x="32" y="31">Message</text><text x="32" y="279">Carrier</text>
 </>,parts:[[94,78,'Message','The lower-frequency signal contains the information. Its frequency sets the spacing of the sidebands.'],[94,222,'Carrier','The model uses a 100 Hz sinusoid as a carrier. The carrier frequency stays fixed while its amplitude varies.'],[274,150,'Modulator','The carrier is multiplied by one plus the scaled message. The constant term keeps the carrier in the output.'],[474,150,'Envelope','The outer curve follows the message when the modulation index stays at or below one. The diagram shows an illustrative waveform.']]},
 circuit:{
 art:<>
  <path d="M79 122V58h102m120 0h200v55m-139-55v55M79 178v66h422v-55m-139 55v-55"/>
  <circle cx="79" cy="150" r="28"/><path d="M70 139h18m-9-9v18m-9 16h18"/>
  <rect x="181" y="44" width="120" height="28"/><rect x="348" y="113" width="28" height="76"/><rect x="487" y="113" width="28" height="76"/>
  <text x="214" y="108">6 Ω</text><text x="277" y="158">12 Ω</text><text x="531" y="158">4 Ω</text>
  <circle cx="362" cy="58" r="5" fill="white"/><circle cx="362" cy="244" r="5" fill="white"/>
 </>,parts:[[79,150,'DC source','The supply drives current around the loop. At 9 V the 9 Ω equivalent resistance draws 1 A.'],[241,58,'6 Ω series','All source current passes through this resistor. At 1 A, its voltage drop is 6 V.'],[362,151,'12 Ω branch','The parallel branches share the remaining 3 V at a 9 V supply. This branch carries 3 V ÷ 12 Ω = 0.25 A.'],[501,151,'4 Ω branch','The lower resistance draws 0.75 A at 3 V. The two branch currents sum to 1 A.'],[362,244,'Return node','The branch currents recombine here. This node connects to the negative terminal of the source.']]}
}

export function Inspector({id}:{id:string}){
 const {art,parts}=maps[id]
 const [view,setView]=useState<'photos'|'diagram'>('photos')
 const [hover,preview]=useState(0)
 const [pin,lock]=useState<number|null>(null)
 const active=pin??hover
 const photoFor=(i:number)=>photos[partPhotos[id][i]??'']
 const selectedPhoto=photoFor(active)
 const overview=photos[systemPhotos[id]]
 const closeup=(i:number,className:string)=>{const [px,py]=parts[i];return <svg className={className} aria-hidden="true" viewBox={[px-92,py-52,184,104].join(' ')} fill="none" stroke="#b6dafa" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">{art}</svg>}
 const events=(i:number)=>({
  onPointerEnter:(e:React.PointerEvent)=>{if(e.pointerType!=='touch')preview(i)},
  onFocus:()=>preview(i),onClick:()=>{preview(i);lock(pin===i?null:i)},
  'aria-pressed':pin===i,'aria-controls':'partInfo','data-current':i===active
 })
 return <section className="inspector" id="inspector" onKeyDown={e=>{if(e.key==='Escape')lock(null)}}>
  <h3>Inspect the {id==='generator'?'rotor and stator':id==='arduino'?'Arduino signal path':id==='am'?'signal path':id==='pendulum'?'pendulum':'system'}</h3>
  <p>{view==='photos'?'Component references':'Concept diagram'} · Hover or focus to preview. Select a part to pin it. Select again or press Escape to release.</p>
  <div className="inspectViews" role="group" aria-label="Inspection view">
   <button type="button" aria-pressed={view==='photos'} onClick={()=>setView('photos')}>Equipment &amp; signals</button>
   <button type="button" aria-pressed={view==='diagram'} onClick={()=>setView('diagram')}>System diagram</button>
  </div>
  {view==='photos'&&<p className="referenceNote">Real reference photographs and schematic close-ups. These are illustrative examples, not photographs of my builds. Select a component to examine its role in this model.</p>}
  <div className="inspectGrid">
   {view==='photos'?<div className="photoDiagram" aria-label="Selectable components">
    {parts.map(([, ,label],i)=>{const item=photoFor(i);return <button key={label} {...events(i)} aria-label={label}>
     <span className="photoFrame">{item?<PhotoImage item={item} thumb/>:closeup(i,'signalThumb')}</span>
     <span className="photoLabel"><b>{i+1}</b> {label}</span><span className="photoKind">{item?'Reference image':'Schematic detail'}</span>
    </button>})}
   </div>:<div className="drawing">
    <svg viewBox="0 0 600 300" aria-hidden="true" fill="none" stroke="#b6dafa" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">{art}</svg>
    {parts.map(([x,y,label],i)=><button key={label} {...events(i)} style={{left:x/6+'%',top:y/3+'%'}} aria-label={label}>{i+1}</button>)}
   </div>}
   <div id="partInfo" aria-live="polite" aria-atomic="true">
   {view==='photos'&&selectedPhoto?<div className="physicalFrame"><PhotoImage item={selectedPhoto}/></div>:closeup(active,'partLens')}
   
   <small>{pin===null?'Preview':'Pinned'} · 0{active+1}</small><h4>{parts[active][2]}</h4><p>{parts[active][3]}</p>{view==='photos'&&selectedPhoto&&<PhotoCredit item={selectedPhoto}/>}</div>
  </div>
  {view==='photos'&&overview&&<details className="systemPhoto"><summary>View the complete reference equipment</summary><div className="physicalFrame"><PhotoImage item={overview}/></div><PhotoCredit item={overview}/></details>}
  <div className="partList">{parts.map(([, ,label],i)=><button key={label} {...events(i)}>{i+1} · {label}</button>)}</div>
 </section>
}
