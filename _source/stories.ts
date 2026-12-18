type Story={category:string,question:string,steps:[string,string][]}
export const stories:Record<string,Story>={
 timer:{category:'Workshop · Prototype',question:'Why did red stay on when the signal changed?',steps:[
 ['Timers','Two 555 timers set the sequence. I built the first circuit on a breadboard so I could check the LED connections before moving to vero board.'],
 ['Changeover','The green LED gave way to amber. Select Explore in 3D and switch phases to replay the observation on a conceptual board.'],
 ['Fault check','Red stayed lit in both phases. I would compare the timer outputs with the red LED connection before deciding whether the fault lies in the timing or the wiring.']]},
 arduino:{category:'Embedded systems',question:'Where does an analogue signal become a digital decision?',steps:[
 ['Sensor','The slider represents a sensor voltage between 0 and 5 V. Try 2.4 V to put the input just below the switching point.'],
 ['ADC','The analogue-to-digital converter splits 5 V into 1,024 levels. At 2.4 V it reads 491. At 2.5 V it reads 512.'],
 ['Output','The model turns the output on at 512 counts. A real sensor fluctuating near the threshold could cause rapid switching. Separate on and off thresholds would reduce that effect.']]},
 motor:{category:'Electrical machines',question:'Why does the rotor lag behind the magnetic field?',steps:[
 ['Supply','The frequency slider controls how quickly the field rotates in the four-pole motor.'],
 ['Field','At 50 Hz, the synchronous speed is 120 × 50 ÷ 4, or 1,500 rpm. The animation slows the rotation so the two markers are visible.'],
 ['Rotor','The model assumes 4% slip. The rotor runs at 1,440 rpm, leaving a 60 rpm difference. The real slip depends on load.']]},
 transformer:{category:'Power conversion',question:'How many turns does it take to double the voltage?',steps:[
 ['Primary','The primary winding has 100 turns and receives 12 V AC in this ideal model.'],
 ['Core','Changing magnetic flux links the two windings. Each turn sees the same induced voltage under the ideal coupling assumption.'],
 ['Secondary','With 200 secondary turns the output reaches 24 V. An ideal transformer increases voltage at the expense of available current for the same power.']]},
 pendulum:{category:'Mechanical dynamics',question:'What changes when a pendulum becomes four times longer?',steps:[
 ['Release','The simulation starts 20 degrees from the vertical. Reset returns the pendulum to its starting angle.'],
 ['Restoring torque','Gravity accelerates the bob toward the vertical. Damping removes energy on each swing, shrinking the peaks on the plot.'],
 ['Period','Compare 0.5 m and 2 m. The ideal period doubles because it scales with the square root of length. The nonlinear simulation can differ slightly from the small-angle estimate.']]},
 motion:{category:'Sensors · Control',question:'Can movement switch a light off instead of on?',steps:[
 ['Detection','Simulate movement to send a brief detection signal and leave the automatic demonstration.'],
 ['Inverted logic','My lighting project reversed the familiar motion-light response. Detection immediately turns the indicator off in this reconstruction.'],
 ['Delay','After the sensor clears, the controller waits three seconds before lighting the indicator again. Enable playback to observe the delay.']]},
 generator:{category:'Electromagnetic induction',question:'How does turning a coil produce alternating voltage?',steps:[
 ['Rotation','My generator project explored how mechanical motion produces AC. Here the animation slows a rotating coil to make its angle visible.'],
 ['Flux','The magnetic flux through the coil changes with angle. Induced voltage peaks where flux changes fastest, and reaches zero where flux is at an extreme.'],
 ['AC output','The voltage reverses every half-turn. Increasing the frequency from 25 to 50 Hz doubles the ideal peak voltage because the flux changes twice as fast.']]},
 solar:{category:'Renewable energy',question:'How many hours of sun cover the daily load?',steps:[
 ['PV array','A 250 W panel operating for four equivalent peak sun hours produces 1,000 Wh before losses. The model keeps 75% of that estimate.'],
 ['Inverter','A 120 W load running for five hours needs 600 Wh of AC energy. At 90% inverter efficiency, the DC supply must provide about 667 Wh.'],
 ['Balance','The difference is about 83 Wh at four hours. A positive daily balance alone cannot establish battery capacity or overnight reliability.']]},
 am:{category:'Communication systems',question:'Where do the frequencies on either side of the carrier come from?',steps:[
 ['Message','The lower-frequency signal carries the information. Start with a 10 Hz message and modulation index of 0.6.'],
 ['Carrier','The message varies the amplitude of a 100 Hz carrier. Watch the outline of the waveform as you change the modulation index.'],
 ['Spectrum','The sum and difference frequencies appear at 110 and 90 Hz. A 20 Hz message moves them to 120 and 80 Hz, doubling the occupied span.']]},
 circuit:{category:'Circuit analysis',question:'Why does doubling the supply quadruple the power?',steps:[
 ['Resistance','The parallel 12 Ω and 4 Ω branches combine to 3 Ω. With the 6 Ω series resistor, the source sees 9 Ω.'],
 ['Branch currents','At 9 V the source delivers 1 A. The branches share 3 V, so 0.25 A and 0.75 A recombine to 1 A. This checks Kirchhoff’s current law.'],
 ['Power','At 18 V the current reaches 2 A. Multiplying 18 V by 2 A gives 36 W, four times the power at 9 V.']]}
}
export const skills:[string,string[],string][]=[
 ['Software & simulation',['Python','MATLAB','Simulink','System modelling','Software development','Avid Pro Tools'],'pendulum'],
 ['Embedded systems & control',['Arduino I/O','Arduino IDE','Sensors','Relays','Automation','Embedded systems'],'arduino'],
 ['Circuits & electronics',['AC/DC circuit analysis','555 timers','Breadboard & vero board','Proteus','Electrical testing','Troubleshooting'],'timer'],
 ['Power & electrical machines',['Power systems','Transformers','Motors','Three-phase AC','Generators','Solar PV','Inverters & batteries'],'solar'],
 ['Mechanical design & workshop',['Fusion 360','AutoCAD','AutoCAD Electrical','Welding','Drilling','Generator assembly'],'generator'],
 ['Signals & technical evaluation',['Communication systems','Technical research','Technical writing','AI circuit evaluation'],'circuit']
]
