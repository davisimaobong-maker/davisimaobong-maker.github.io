// Reference examples, not photographs of the portfolio owner's workshop builds.
// Crops and WebP conversions are adaptations of the attributed originals.
type Photo={file:string;title:string;author:string;license:string;source:string;note?:string}
const commons='https://commons.wikimedia.org/wiki/File:'
const photo=(file:string,title:string,author:string,license:string,source:string,note?:string):Photo=>({file,title,author,license,source:commons+source,note})
const motorSource='Rotterdam_Ahoy_Europort_2011_%2814%29.JPG'
const motorPhoto=(file:string,title:string,note:string)=>photo(file,title,'S.J. de Waard','by-sa/3.0',motorSource,note)
export const photos:Record<string,Photo>={
 timer:photo('0','NE555 timer IC','Stefan506','by-sa/3.0','Signetics_NE555N.JPG'),
 uno:photo('1','Arduino Uno R3','SparkFun Electronics','by/2.0','Arduino_Uno_-_R3.jpg'),
 analog:photo('uno-analog','Arduino analogue input header','SparkFun Electronics','by/2.0','Arduino_Uno_-_R3.jpg','Cropped board-edge header; the model uses A0.'),
 digital:photo('uno-digital','Arduino digital I/O header','SparkFun Electronics','by/2.0','Arduino_Uno_-_R3.jpg','Cropped digital pin bank.'),
 adc:photo('uno-adc','Arduino microcontroller close-up','SparkFun Electronics','by/2.0','Arduino_Uno_-_R3.jpg','The ADC is inside the chip; it is not separately visible.'),
 resistor:photo('9','Axial resistors','Evan-Amos','','Electronic-Axial-Lead-Resistors-Array.png','Representative resistors; the pictured values are not the simulation values.'),
 battery:photo('battery','Sealed lead-acid batteries','Jennycraig0825','','SLAs.jpg','Examples of DC energy storage, not the voltage or capacity used in the project.'),
 breadboard:photo('breadboard','Solderless breadboard','Evan-Amos','','Electronics-White-Breadboard.jpg'),
 bulb:photo('bulb','Incandescent lamp','KMJ; alpha masking by Edokter','by-sa/3.0','Gluehlampe_01_KMJ.png','Example electrical load.'),
 capacitor:photo('capacitors','Electrolytic capacitors','Evan-Amos','','Electronic-Component-Elec-Capacitors.jpg'),
 inverter:photo('inverter','DC-to-AC inverter','C J Cowie','by-sa/3.0','Inverter_CJC01.jpg','Example portable inverter; not a specification of the solar setup.'),
 led:photo('led','Through-hole LEDs','Elmepi','by/2.0','LED_Rainbow_Pack_-_5mm_PTH_12903-01_new_aranged.jpg'),
 motor: motorPhoto('motor','Cutaway electric motor','A real machine cutaway for component identification.'),
 stator: motorPhoto('motor-stator','Stator and housing close-up','The stationary assembly surrounds the rotor. Cropped from a real motor cutaway.'),
 rotor: motorPhoto('motor-rotor','Rotor assembly close-up','The rotating assembly is visible in the centre. Cropped from a real motor cutaway.'),
 shaft: motorPhoto('motor-shaft','Shaft close-up','The metal shaft projects from the rotor. Cropped from a real motor cutaway.'),
 pot:photo('pot','Rotary potentiometer','Evan-Amos','','Electronic-Component-Potentiometer.jpg','Example adjustable analogue input; no claim this sensor was used in the build.'),
 transformer:photo('transformer','Cutaway three-phase transformer','Stahlkocher','by-sa/3.0','Drehstromtransformater_im_Schnitt_Hochspannung.jpg','Real windings and core; the simulation models an ideal single-phase equivalent.'),
 toroid:photo('3','Toroidal transformer','BillC','by-sa/3.0','Small_toroidal_transformer.jpg','Windings share a ring core.'),
 wire:photo('wire','Jumper leads','oomlout','by-sa/2.0','A_few_Jumper_Wires.jpg'),
 pir:photo('5','PIR motion detector','Versatile Techno','by-sa/4.0','PIR_Motion_Sensor-Sensinova_%28SN-PR11%29.png'),
 pendulum:photo('4','Foucault pendulum, Paris','Rémih','by-sa/3.0','Panth%C3%A9on_Pendule_de_Foucault2.JPG','A real suspended pendulum, not the laboratory setup.'),
 pv:photo('7','Photovoltaic array','NREL','','NREL_Array.jpg'),
 spectrum:photo('8','AM spectrum reference','Mysid','','AM_signal.jpg','Reference spectrum, not a recording of the project.'),
 controller:photo('controller-front','PWM solar charge controller','Cody Kabus / U.S. Department of Energy','','Kabus_000245_171295_516064_4578_%2836775931446%29.jpg','Example controller; the model does not specify a particular controller type.'),
 solarInstall:photo('solar-install','Solar power installation','Cody Kabus / U.S. Department of Energy','','Kabus_000244_171294_516060_4578_%2836775931686%29.jpg','Charge controller on the left, batteries in the centre, inverter on the right. An independent reference installation.'),
 genstator:photo('gen-stator','Hydroelectric generator stator winding','Astronomyinertia','by-sa/3.0','Stator_winding_at_WPS.JPG','The stationary winding assembly in this real machine. Its topology differs from the simplified rotating-coil model.'),
 genrotor:photo('gen-rotor','Hoover Dam generator rotor','Ratwod','by/3.0','Hoover_dam_rotor.jpg','Real rotor and shaft; this machine has a different winding arrangement from the simplified model.'),
 genmachine:photo('gen-machine','Industrial generator','Peter Van den Bossche','by-sa/2.0','Generator-20071117.jpg','Real generating equipment, shown for context.'),
 generator:photo('6','Historic AC generating machinery','Unknown','','Ames_Colorado_generator_alternating_current_power_plant_1891_Gold_King_Mine.png','Historic installation, not the workshop generator.')
}
export const systemPhotos:Record<string,string>={motor:'motor',solar:'solarInstall',generator:'genmachine',arduino:'uno'}
export const partPhotos:Record<string,(string|null)[]>={
 arduino:['pot','wire','analog','adc','digital','led'],
 motor:[null,'stator','rotor','shaft',null],
 transformer:[null,'transformer','toroid','transformer','bulb'],
 pendulum:['pendulum','pendulum',null,'pendulum',null],
 motion:['pir',null,null,'bulb'],
 generator:['genstator','genrotor','genrotor',null,null],
 solar:['pv','controller','battery','inverter','bulb'],
 am:[null,null,null,'spectrum'],
 circuit:['battery','resistor','resistor','resistor','wire']
}
export function PhotoImage({item,thumb=false}:{item:Photo;thumb?:boolean}){
 return <img className={thumb?'photoThumb':'physicalPhoto'} src={'./references/'+item.file+'.webp'} alt={item.title} decoding="async" draggable={false}/>
}
export function PhotoCredit({item}:{item:Photo}){
 return <div className="photoCredit"><strong>{item.title}</strong>{item.note&&<span>{item.note}</span>}
 <span>Reference image · <a href={item.source} target="_blank" rel="noreferrer">{item.author}</a> · {item.license?<a href={'https://creativecommons.org/licenses/'+item.license+'/'} target="_blank" rel="noreferrer">CC {item.license.toUpperCase()}</a>:<a href={item.source} target="_blank" rel="noreferrer">Public domain / source</a>} · resized / WebP</span></div>
}
