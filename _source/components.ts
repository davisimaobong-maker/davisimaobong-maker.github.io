// Hit regions are in half-resolution artwork coordinates, independent of display size.
export const groups=['Power & I/O','Timers','Resistors','Capacitors','LEDs','Board'] as const
type Group=typeof groups[number]
export interface Part {
 id:string; group:Group; name:string; x:number; y:number; w:number; h:number
 description:string; check:string; color?:string
}
export const parts:Part[]=[]
function add(id:string,group:Group,name:string,x:number,y:number,w:number,h:number,description:string,check:string,color?:string){
 parts.push({id,group,name,x,y,w,h,description,check,color})
}
add('+V','Power & I/O','Positive supply',65,202,75,44,
 'The supply provides energy to both timers and the LEDs. On a 555 the supply pin is pin 8, labelled VCC.',
 'The 16 V printed on a capacitor is its voltage rating. It does not tell us the supply voltage used in the workshop.')
add('GND','Power & I/O','Ground reference',75,249,75,44,
 'Ground provides the common voltage reference and return path. On each NE555 it connects to pin 1.',
 'A voltage reading at an output only makes sense relative to a reference. Here that reference is GND.')
add('OUT','Power & I/O','Signal output',82,297,75,46,
 'An output terminal makes a signal available outside the board. Each NE555 has its own output on pin 3.',
 'The illustration does not establish which timer reaches this terminal. That requires a schematic or continuity check.')
for(const [id,x,y] of [['U1',308,230],['U2',477,211]] as const)
 add(id,'Timers','NE555 timer '+id.slice(1),x,y,116,124,
 id==='U1'?'A 555 can generate a repeating pulse as a capacitor charges and discharges. In the standard astable circuit, pins 2 and 6 monitor capacitor voltage and pin 7 provides a discharge path.':
 'A second 555 can time another interval. In one-shot mode, a trigger at pin 2 starts a pulse. Pin 6 ends it when the timing capacitor reaches the threshold.',
 id==='U1'?'With the default control voltage, the switching levels are approximately one-third and two-thirds of VCC.':'For a standard one-shot, pulse duration is about 1.1 × R × C in seconds, using ohms and farads. The actual timer connections are unverified.')
const resistors=[[190,218],[199,269],[207,323],[578,199],[589,254],[412,323]]
resistors.forEach(([x,y],i)=>{
 const notes=[
 'In a timing network, a resistor controls how quickly charge enters a capacitor.',
 'In a common two-resistor 555 oscillator, one resistor participates in both the charge and discharge paths.',
 'A resistor in series with an LED limits current through the diode.',
 'A pull-up resistor can keep a control input high when no other signal drives it.',
 'A resistor can also pull an input toward ground so its idle state is predictable.',
 'Resistors can form a voltage divider, setting a fraction of the supply at a sensing point.'
 ]
 add('R'+(i+1),'Resistors','Fixed resistor',x,y,78,40,
 'Resistance limits current. '+notes[i],
 'Example use only. The value and connection of R'+(i+1)+' need confirmation from the physical circuit. Ohm’s law gives I = V / R.')
})
const capacitors=[[217,131],[430,109],[310,165],[526,138],[295,333],[505,309]]
capacitors.forEach(([x,y],i)=>{
 const ceramic=i===2||i===3
 add('C'+(i+1),'Capacitors',ceramic?'Ceramic capacitor':'Electrolytic capacitor',x,y,ceramic?54:70,ceramic?42:86,
 ceramic?'A small ceramic capacitor can filter fast voltage changes. A common 555 application uses 10 nF at pin 5 to help stabilise the control voltage.':
 'A capacitor stores charge. In a timing circuit, more capacitance means a longer wait for the same resistor. Across a supply, it can help smooth voltage dips.',
 'Illustrated marking · '+(ceramic?'10 nF. This type is generally non-polarised.':(i<2?'100':'10')+' µF, 16 V. Polarity matters for this type.')+' The prototype values are unconfirmed.')
})
const leds=[
 ['Red','Stop',660,150,'#ff473d','Red stayed on during both observed phases. This is the fault I want to isolate.'],
 ['Amber','Caution',733,140,'#ffbf24','Amber came on after green. Red remained lit at the same time.'],
 ['Green','Go',804,130,'#4aff86','Green came on with red, then gave way to amber.']
] as const
leds.forEach(([color,state,x,y,light,note],i)=>add('D'+(i+1),'LEDs','LED '+(i+1)+' · '+color,x,y,66,112,
 state+' indicator. A light-emitting diode emits light when forward current flows. A series resistor is commonly used to limit that current.',note,light))
add('PCB','Board','Copper traces',688,309,230,35,'Copper paths connect component pads on a printed circuit board. The dark surface represents the protective solder mask.','This is a concept illustration. I used a breadboard and vero board for the physical prototype.')
add('Holes','Board','Mounting holes',809,58,44,36,'The corner holes allow the board to be secured to a support with spacers.','A plated rim alone does not establish a connection to ground.')
export const pinNames=['Ground','Trigger','Output','Reset','Control','Threshold','Discharge','Supply']
