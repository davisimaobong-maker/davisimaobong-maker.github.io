import {useRef,useState} from 'react'

export const summaries:Record<string,string>={
 'Software & simulation':'I used MATLAB and Simulink during my undergraduate studies to explore how a pendulum moves and how its length affects the swing.',
 'Embedded systems & control':'My electronics practicals covered Arduino boards, sensors and relays. In my lighting project, I reversed the usual response to motion.',
 'Circuits & electronics':'I took a dual 555 circuit from breadboard to Veroboard and documented a fault when the red LED stayed on.',
 'Power & electrical machines':'During practical training, I worked with solar panels, inverters and batteries. My models also explore motors, generators and transformers.',
 'Mechanical design & workshop':'My work spans CAD drawings, welding and drilling. In the workshop, I also dismantled and reassembled a generator.',
 'Signals & technical evaluation':'I reviewed communications research and wrote technical reports. I use calculations and diagrams to explain how I check a result.'
}
type Note=[string,string,string,string,string,string]
// Topic, related project, then two selectable views with explanations.
const notes:Record<string,Note>={
 'Avid Pro Tools':['Audio editing and mixing','am','Edit a clip','I use Avid Pro Tools for audio work. In this example, the highlighted region marks a clip on the timeline. Trimming its edges changes where playback starts and ends.','Mix tracks','A mix combines tracks at different levels. Here the second track is quieter, leaving room for the first. These waveforms are illustrations, not a recording.'],
 Python:['Checking a switching threshold','arduino','2.4 V','I use Python to check calculations against expected behaviour. In this example, a 10-bit converter with a 5 V reference returns 491 counts. The output stays off.','2.5 V','At the threshold the result is exactly 512. This test catches a subtle programming mistake. Using > instead of >= would leave the output off.'],
 MATLAB:['Comparing pendulum periods','pendulum','0.5 m','I used MATLAB to study pendulum motion. With a small release angle, a half-metre pendulum takes about 1.42 seconds for a complete swing.','2 m','Quadrupling the length doubles the ideal period to about 2.84 seconds. Both plots use the same time scale so the difference is easy to see.'],
 Simulink:['Modelling motion with feedback','pendulum','Forward path','In a pendulum model, integrating angular acceleration gives angular velocity. Integrating again gives the angle. A scope displays the changing angle over time.','Feedback','The angle feeds back into the calculation of gravitational acceleration along the arc. A damping term also depends on angular velocity. The loop shows the angle feedback path.'],
 'Software development':['Connecting controls to results','arduino','Input','I connect user controls to calculations and visual feedback. In this example, moving the sensor slider changes the voltage passed to the model.','Output','The model converts the voltage to a count. The display and indicator use the same result so their states agree at the switching point.'],
 Relays:['How a relay changes contacts','motion','Coil off','In this changeover relay, the common contact (COM) rests against the normally closed contact (NC). The normally open contact (NO) is disconnected.','Coil on','The coil creates a magnetic field that moves the armature. COM now connects to NO. This is an example of relay operation from my control studies.'],
 'Breadboard & vero board':['From breadboard to Veroboard','timer','Breadboard','I first wired the traffic light on a solderless breadboard. Groups of connected sockets let me move components while checking how the two timers and LEDs behaved.','Veroboard','I transferred the prototype to Veroboard for a soldered assembly. Copper strips link holes along a row. A track break separates connections that need to stay independent.'],
 Proteus:['Circuit simulation before assembly','timer','Schematic','In Proteus, a schematic defines how components connect. This simplified example shows a timer output driving an LED through a current-limiting resistor.','Signal','A virtual probe can show when the output changes state. This illustrative waveform shows what to look for, without claiming a measurement from the workshop.'],
 'Electrical testing':['Choosing the right measurement','circuit','Continuity','A continuity check on an isolated, unpowered circuit helps identify whether two points share a conducting path. This is useful when tracing copper strips.','Voltage','Voltage is a difference between two points. In the 9 V circuit model, the parallel branches share 3 V. The example shows the meter connected across the load.'],
 Troubleshooting:['Investigating a red LED that stayed on','timer','Observed','Green changed to amber, but red remained on in both phases. I recorded the mismatch between the intended sequence and the actual behaviour.','Next check','I would compare the timer output with the red LED connection. If the output changes while the LED stays lit, I would trace the current path. The cause remains unconfirmed.'],
 'Inverters & batteries':['Supplying an AC load from storage','solar','Battery','A battery stores energy and supplies DC. A 12 V, 100 Ah example has a nominal energy of 1,200 Wh. Usable energy depends on battery limits and losses.','Inverter','An inverter converts DC to AC. With 90% efficiency, supplying a 120 W load for five hours takes about 667 Wh from the DC side. These figures are illustrative.'],
 'Fusion 360':['Turning a sketch into a part','generator','Sketch','I use Fusion 360 to develop mechanical geometry. In this example, an outline and two hole centres define a mounting plate.','Solid','Extrusion gives the profile thickness. The holes pass through the plate, so a 3D view helps check their placement before fabrication.'],
 AutoCAD:['Communicating dimensions','generator','Outline','I use AutoCAD for clear 2D drawings. A centreline identifies the alignment of the holes in this example plate.','Dimensions','The dimensions locate the hole centres relative to the edge. The numbers illustrate a drawing convention and are not measurements from my generator.'],
 'AutoCAD Electrical':['Reading a control drawing','motor','Control','I use AutoCAD Electrical to represent circuits with symbols and device tags. In this example a push button controls coil K1.','Contacts','The matching K1 tag identifies the contact operated by that coil. Cross-referencing the tags connects the control logic to the indicator circuit.'],
 Welding:['Understanding a welded joint','generator','Fit-up','My workshop training included welding. The cross-section shows two plates meeting at a right angle. Fit-up determines how the pieces meet before joining.','Fillet weld','The triangular section shows where a fillet weld joins the two faces. This illustration explains the joint geometry. It does not certify weld strength.'],
 Drilling:['Locating holes on angle bar','generator','Marking out','I measured and marked hole positions on angle bar, then used a centre punch to locate each starting point. The diagram shows a short section of the pattern.','Finishing','After drilling, I filed rough edges and checked the holes against the layout. A consistent reference edge helps keep the row aligned.'],
 'Technical research':['Reading a communications paper','am','Question','In my communications research, I reviewed technical literature. A useful starting question for amplitude modulation is how the message frequency affects the spectrum.','Check','For a 100 Hz carrier and a 10 Hz tone, the expected sidebands are 90 and 110 Hz. Comparing a model with that prediction helps separate assumptions from findings.'],
 'Technical writing':['Documenting a workshop test','timer','Observation','I organise reports around the objective, method, observations and conclusions. For the traffic light, the key observation was that red stayed on as green changed to amber.','Interpretation','I keep the proposed explanation separate from the evidence. A wiring fault is a hypothesis until a measurement or inspection confirms it.']
}

function Illustration({name,b}:{name:string,b:boolean}){
 const ink='#9bcaff',gold='#ffd080'
 const line=(d:string,color=ink)=><path d={d} stroke={color}/>
 const label=(x:number,y:number,s:string,color='#edf5ff')=><text x={x} y={y} textAnchor="middle" stroke="none" fill={color}>{s}</text>
 const ring=(x:number,y:number,r:number,fill='none')=><circle cx={x} cy={y} r={r} stroke={ink} fill={fill}/>
 const box=(x:number,y:number,w:number,h:number)=><rect x={x} y={y} width={w} height={h} rx="5" stroke={ink}/>
 const group=(n:number,fn:(i:number)=>React.ReactNode)=>Array.from({length:n},(_,i)=><g key={i}>{fn(i)}</g>)
 const art=()=>{
 switch(name){
 case 'Avid Pro Tools':return <>
  {group(2,i=><g>
   {box(47,20+i*59,292,49)}
   {label(24,50+i*59,'T'+(i+1))}
   {group(66,j=>{
    const amplitude=(b && i === 1 ? 0.32 : 1)*(3+14*Math.pow(Math.sin(j*.22+i),2)*Math.abs(Math.cos(j*1.7)))
    return line('M'+(56+j*4.2)+' '+(44+i*59-amplitude)+'v'+(2*amplitude),i?'#69dfc3':ink)
   })}
  </g>)}
  {!b&&<rect x="115" y="17" width="126" height="55" fill="#ffc15b33" stroke={gold}/>}
  {label(180,154,b?'Track 2 · lower level':'Track 1 · selected clip',gold)}
 </>
 case 'Python':return <>{label(180,35,'min(1023, int(v / 5 * 1024))',gold)}{box(20,62,88,46)}{label(64,91,b?'2.5 V':'2.4 V')}{line('M108 85h28m88 0h28')}{box(136,62,88,46)}{label(180,91,b?'512':'491')}{ring(273,85,21,b?'#38bd88':'#263950')}{label(323,91,b?'ON':'OFF')}{label(180,146,'ON if count >= 512')}</>
 case 'MATLAB':return <>{line('M34 22V132H340M34 75H340')}{line('M'+Array.from({length:307},(_,i)=>[34+i,75-42*Math.cos(2*Math.PI*i*4/306/(b?2.837:1.419))].join(',')).join('L'),gold)}{label(38,154,'0 s')}{label(326,154,'4 s')}{label(182,21,'Angle vs time')}</>
 case 'Relays':return <>{box(24,50,74,62)}{group(5,i=>line('M'+(37+i*12)+' 60v42',b?gold:ink))}{line('M98 81h35M130 115h40M270 44h62M270 115h62')}{line(b?'M170 115H270':'M170 115L270 44',gold)}{ring(170,115,5)}{ring(270,44,5)}{ring(270,115,5)}{label(61,139,'Coil')}{label(163,143,'COM')}{label(298,31,'NC')}{label(298,143,'NO')}</>
 case 'Breadboard & vero board':return <>{box(18,17,324,134)}{group(5,i=><g>{line('M35 '+(36+i*24)+(b?'h131m27 0h131':'h122m45 0h110'),b?'#e69b67':ink)}{group(10,j=>ring(36+j*29+(j>=5?25:0),36+i*24,4,'#112034'))}</g>)}{b?line('M173 70l14 14m0-14-14 14',gold):line('M180 29V139','#708499')}</>
 case 'Welding':return <>{line('M40 120H320V140H40ZM137 120V20H157V120')}{b&&<path d="M157 74l46 46h-46z" fill={gold}/>}{line('M183 103L230 57h76',gold)}{label(267,45,b?'Weld':'Joint')}</>
 case 'Drilling':case 'Fusion 360':case 'AutoCAD':return <>{line('M43 54H317V122H43Z')}{(name==='Drilling'||name==='Fusion 360'&&b)&&line('M43 54l17-16h274v68l-17 16m0-68 17-16')}{line('M24 88H335','#587999')}{group(name==='Drilling'?5:2,i=>{const x=80+i*(name==='Drilling'?50:200);return name==='Drilling'&&!b?line('M'+(x-7)+' 88h14m-7-7v14',gold):ring(x,88,12,'#172739')})}{name==='AutoCAD'&&b?<>{line('M43 54V25m37 47V25m200 47V25M43 33H280',gold)}{label(62,23,'15')}{label(178,23,'80 mm')}</>:label(180,151,b?'Through holes':'Centreline')}</>
 case 'Inverters & batteries':return <>{box(19,55,81,58)}{line('M33 55v-9h12v9m28 0v-9h12v9M100 84h45m75 0h55')}{label(60,90,'+   −',b?ink:gold)}{box(145,47,75,74)}{line('M145 121l75-74M154 68h26m-26 6h26M182 99q7-24 14 0t14 0',b?gold:ink)}{ring(301,84,26,b?'#936421':'none')}{line('M283 66l36 36m0-36-36 36')}{label(60,144,'DC')}{label(182,144,'Inverter')}{label(301,144,'AC')}</>
 case 'Technical research':return <>{line('M22 24V126H340M180 126V24',ink)}{b&&line('M85 126V74m190 52V74',gold)}{label(85,150,'90 Hz')}{label(180,150,'100 Hz')}{label(275,150,'110 Hz')}{label(180,18,'Carrier')}</>
 case 'Electrical testing':return <>{ring(180,49,30)}{label(180,55,b?'3 V':'Ω')}{line('M150 49H70V120H141M210 49H290V120H219',gold)}{b?box(141,107,78,26):line('M141 120H219')}{label(180,155,b?'Across the load':'Isolated track')}</>
 case 'AutoCAD Electrical':return <>{line('M27 21V147M333 21V147M27 48H99m45 0h91m42 0h56M27 120H99m45 0h91m42 0h56')}{line('M99 48l45-18M99 120l45-18',gold)}{ring(256,48,21)}{ring(256,120,21)}{line('M241 105l30 30m0-30-30 30')}{label(256,54,'K1')}{label(112,86,'K1')}{label(180,158,b?'Contact and lamp':'Push button and coil')}</>
 case 'Proteus':return b?<>{line('M24 123H337M24 30V123')}{line('M24 115H64V43H141V115H214V43H291V115H337',gold)}{label(180,151,'Output vs time')}</>:<>{box(20,47,86,70)}{label(63,89,'555')}{line('M106 82h28l7-12 14 24 14-24 14 24 7-12h39M229 63v38l34-19zM263 63v38m0-19h50v34m-16 0h32m-26 7h20m-15 7h10',gold)}{label(162,53,'R')}{label(246,53,'LED')}</>
 case 'Troubleshooting':case 'Technical writing':return <>{label(88,32,'Go')}{label(272,32,'Caution')}{group(2,i=><g>{box(14+i*184,46,148,60)}{group(3,j=>ring(46+i*184+j*42,76,15,j===0?'#ff5757':j===2-i?(i?'#ffc949':'#36d388'):'#24324a'))}</g>)}{label(180,141,b?'Next check · red LED path':'Red stayed on in both phases',gold)}</>
 default:{const names=name==='Simulink'?['Accel.','Velocity','Angle']:['Input','ADC','Display']
 return <>{group(3,i=><g>{box(11+123*i,49,92,58)}{label(57+123*i,84,names[i])}</g>)}{line('M103 78h29l-7-6m7 6-7 6m101-6h29l-7-6m7 6-7 6',gold)}{name==='Simulink'&&b?line('M303 107v30H57v-30l-6 7m6-7 6 7',gold):label(180,142,b?'Model output':'Signal flow')}</>}
 }
 }
 return <svg className="skillArt" viewBox="0 0 360 170" aria-hidden="true" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none">{art()}</svg>
}

export function SkillNote({name}:{name:string}){
 const dialog=useRef<HTMLDialogElement>(null)
 const [second,choose]=useState(false)
 const [opened,open]=useState(false)
 if(!notes[name])return <>{name}</>
 const [topic,project,first,left,last,right]=notes[name]
 return <><button className="skillOpen" aria-haspopup="dialog" onClick={()=>{choose(false);open(true);dialog.current?.showModal()}}>{name} <span aria-hidden="true">＋</span></button>
 <dialog className="skillSheet" ref={dialog} aria-label={name} onClose={()=>open(false)}>
 <form method="dialog"><button aria-label="Close">×</button></form>
 <small>{name}</small><h3>{topic}</h3>
 {opened&&<Illustration name={name} b={second}/>}
 <small>Illustrative example</small>
 <div className="skillViews">{[first,last].map((label,i)=><button key={label} aria-pressed={second===!!i} onClick={()=>choose(!!i)}>{label}</button>)}</div>
 <p aria-live="polite">{second?right:left}</p>
 <a href={'?project='+project} onClick={()=>dialog.current?.close()}>{name==='Avid Pro Tools'?'Explore signal waveforms':'Explore a related project'} ↗</a>
 </dialog></>
}
