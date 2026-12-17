// Each plate shares its stage control with the original walkthrough.
const swing='M28 14H132M80 14V91M80 14L109 85M101 85a8 8 0 1 0 16 0a8 8 0 1 0-16 0'
const wave='M10 55Q27 0 45 55T80 55T115 55T150 55'
const coil='M30 54h10q10-40 20 0t20 0q10-40 20 0t20 0h10'
const lamp='M70 75V68a25 25 0 1 1 20 0V75ZM71 81h18m-16 6h14M80 75V53l-8-8m8 8 8-8'
const plates:Record<string,[string,string][]> = {
 motion:[
 ['PIR sensor','M44 28h72v56H44zM55 59a25 25 0 0 1 50 0zM64 59q16-50 32 0M80 34v25M68 84v9m12-9v9m12-9v9M29 35q-14 17 0 34M19 25q-22 27 0 54M54 71h8m10 0h8m10 0h8'],
 ['Control · NOT','M16 50h31M47 22v56l52-28zM99 50a6 6 0 1 0 12 0a6 6 0 1 0-12 0M111 50h33'],
 ['Lamp · 3 s',lamp+'M38 44h8m68 0h8M49 13l6 6m50 0 6-6']],
 pendulum:[
 ['Release · 20°',swing+'M80 49q8 0 13-3M51 85Q80 97 109 85'],
 ['Gravity',swing+'M109 85v23l-5-6m5 6 5-6M109 85L73 99l5-7m-5 7 8 2'],
 ['One cycle','M12 20V91h139M15 35C50 35 48 80 80 80S112 35 145 35M15 19h130m-124-5-6 5 6 5m118-10 6 5-6 5']],
 arduino:[
 ['Sensor · 0–5 V','M65 10v13l-9 5 18 9-18 9 18 9-18 9 9 5v13M50 82h30m-24 6h18m-12 6h6M126 46H80l7-6m-7 6 7 6'],
 ['Arduino · A0','M26 19h108v68H26zM18 30h24v18H18zM51 49h67v23H51zM57 25h62M57 31h62M57 43v6m12-6v6m12-6v6m12-6v6m12-6v6M8 66h43M78 79h42'],
 ['LED output','M12 58H24l5-9 9 18 9-18 9 18 5-9h12M73 38v40l35-20zM108 38v40m0-20h38M90 33l14-14h-7m7 0v7m6 9 14-14h-7m7 0v7']],
 solar:[
 ['PV panel','M42 20h101l-25 60H17zM34 40h100M26 60h100M67 20 42 80M92 20 67 80M117 20 92 80M67 80v12H46m43-12v12h21'],
 ['DC to AC','M31 17h98v76H31zM31 93l98-76M44 36h31M44 43h8m5 0h8m5 0h5M82 71q9-22 18 0t18 0M11 55h20m98 0h20'],
 ['AC load',lamp]],
 generator:[
 ['Rotor','M80 54m-37 0a37 37 0 1 0 74 0a37 37 0 1 0-74 0M72 54a8 8 0 1 0 16 0a8 8 0 1 0-16 0M76 47 59 31l9-6 16 22m0 14 17 16-9 6-16-22M31 52Q34 11 71 8L63 4m8 4-6 8'],
 ['Coil in field','M13 20h22v68H13zM125 20h22v68h-22zM36 36h88M36 54h88M36 72h88M51 27l33-10 25 64-33 10zM57 30l24-7 22 55-24 7z'],
 ['AC voltage',wave+'M10 55h140M10 15v80']],
 motor:[
 ['AC supply',wave],
 ['Stator',coil+'M21 83V18h118v65M32 83V28h96v55'],
 ['Rotor', 'M80 54m-40 0a40 40 0 1 0 80 0a40 40 0 1 0-80 0M80 54m-24 0a24 24 0 1 0 48 0a24 24 0 1 0-48 0M80 54l17-15m-17 15-29 9M80 54V22']],
 transformer:[
 ['Primary',coil],['Iron core','M33 15h94v78H33zM51 32h58v44H51zM24 38h34m-34 9h34m-34 9h34m-34 9h34M102 38h34m-34 9h34m-34 9h34m-34 9h34'],['Secondary',coil+'M30 76h100M30 82h100']],
 am:[
 ['Baseband',wave],['Carrier','M8 54q6-48 12 0t12 0 12 0 12 0 12 0 12 0 12 0 12 0 12 0 12 0 12 0 12 0'],['Sidebands','M15 16v72h132M45 88V60M80 88V22M115 88V60']],
 circuit:[
 ['Series · 6 Ω','M10 52h36V37h68v30H46V52M114 52h36'],
 ['12 Ω ∥ 4 Ω','M10 52h23V26h24v-9h46v18H57v-9M103 26h24v52h-24v9H57V69h46v9M57 78H33V52M127 52h23'],
 ['P = VI','M26 16v75h114M26 91q77 0 109-75']]
}
export function Diagram({id,index}:{id:string,index:number}){
 const plate=plates[id]?.[index]
 if(!plate)return null
 return <span className="plate"><svg viewBox="0 0 160 112" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={plate[1]}/></svg><b>{plate[0]}</b></span>
}
