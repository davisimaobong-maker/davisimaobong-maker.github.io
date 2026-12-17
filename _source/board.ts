import * as T from 'three'
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js'
export function show(host:HTMLElement){
 const renderer=new T.WebGLRenderer({antialias:true,alpha:true})
 const canvas=renderer.domElement
 canvas.tabIndex=0
 canvas.setAttribute('aria-label','3D traffic light board. Use arrow keys or drag to rotate.')
 renderer.setPixelRatio(Math.min(2,devicePixelRatio))
 host.append(canvas)
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(36,1,.1,100)
 const controls=new OrbitControls(camera,canvas)
 controls.enablePan=false;controls.enableZoom=false
 controls.maxPolarAngle=1.48
 const metal=0xbabcc1,gold=0xd6a652
 function part(shape:T.BufferGeometry,color:number,x:number,y:number,z:number,metalness=.15){
  const obj=new T.Mesh(shape,new T.MeshStandardMaterial({color,metalness,roughness:.38}))
  obj.position.set(x,y,z);scene.add(obj);return obj
 }
 function box(x:number,y:number,z:number,w:number,h:number,d:number,c:number){
  return part(new T.BoxGeometry(w,h,d),c,x,y,z)
 }
 function cyl(x:number,y:number,z:number,r:number,h:number,c:number){
  return part(new T.CylinderGeometry(r,r,h,36),c,x,y,z)
 }
 box(0,0,0,10,.18,4.6,0x202123)
 for(const x of [-4.65,4.65])for(const z of [-1.95,1.95]){
  cyl(x,.1,z,.19,.025,gold);cyl(x,.12,z,.108,.02,0x090909)
 }
 for(const z of [-1.82,-1.69,1.7,1.86])box(0,.097,z,8.6,.01,.025,0x866137)
 for(const x of [-2.42,-.12]){
  box(x,.38,0,1.5,.46,.94,0x17181c)
  cyl(x-.54,.62,.24,.08,.02,0x49494b)
  for(const side of [-1,1]){
   for(let j=0;j<4;j++){
    const p=x-.54+.36*j
    box(p,.25,.54*side,.14,.26,.24,metal)
    box(p,.098,1.18*side,.036,.012,1.06,0x967643)
    cyl(p,.112,.64*side,.106,.03,gold)
   }
   const z=side*1.27
   box(x,.19,z,1.72,.05,.05,metal)
   const body=cyl(x,.24,z,.128,1.06,0xe8c38c)
   body.rotation.z=Math.PI/2
   ;[0x673226,0x161313,0xbd4123,gold].forEach((c,i)=>{cyl(x-.34+i*.21,.24,z,.132,.07,c).rotation.z=Math.PI/2})
  }
 }
 for(const x of [-3.63,1.18]){
  cyl(x,.54,-1.04,.36,.89,0x23262c);cyl(x,1,-1.04,.35,.04,metal)
  for(const r of [-.72,.72])box(x,1.03,-1.04,.56,.01,.02,0x535253).rotation.y=r
 }
 for(let i=0;i<3;i++){
  const z=-.43+i*.65
  box(-4.27,.46,z,.9,.74,.64,0xe7dfcf)
  cyl(-4.27,.84,z,.207,.03,metal);box(-4.27,.865,z,.32,.02,.04,0x333333).rotation.y=.6
 }
 const lamps=[0xff2314,0xffaa07,0x16e761].map((c,i)=>{
  const x=1.87+1.07*i
  box(x,.098,.35,.04,.01,2.8,0xb08043)
  cyl(x,.18,0,.43,.16,gold)
  const lamp=cyl(x,.61,0,.354,.74,c)
  const dome=part(new T.SphereGeometry(.354,32,18),c,x,.96,0)
  const light=new T.PointLight(c,0,2.3); light.position.set(x,.7,.48);scene.add(light)
  return (on:boolean)=>{for(const a of [lamp,dome]){a.material.emissive.setHex(c);a.material.emissiveIntensity=on?.8:0;a.material.color.setHex(c).multiplyScalar(on?1:.12)}light.intensity=on?1.5:0}
 })
 const key=new T.DirectionalLight(0xfff4df,3);key.position.set(-4,9,3)
 scene.add(key,new T.HemisphereLight(0xe7f2ff,0xaa9977,2))
 const render=()=>renderer.render(scene,camera)
 function reset(){
  camera.position.set(-2.2,8,9).normalize().multiplyScalar(Math.max(12,18/camera.aspect))
  controls.target.set(0,0,0);controls.update();render()
 }
 function resize(){
  const w=host.clientWidth,h=host.clientHeight
  if(!w||!h)return
  renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix();reset()
 }
 function switchPhase(n:number){lamps.forEach((light,i)=>light(i===0||i===2-n));render()}
 canvas.onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return
  e.preventDefault()
  const pos=new T.Spherical().setFromVector3(camera.position)
  pos.theta+=e.key==='ArrowLeft'?-.14:e.key==='ArrowRight'?.14:0
  pos.phi=T.MathUtils.clamp(pos.phi+(e.key==='ArrowUp'?-.12:e.key==='ArrowDown'?.12:0),.05,1.48)
  camera.position.setFromSpherical(pos);controls.update()
 }
 controls.addEventListener('change',render)
 const observer=new ResizeObserver(resize);observer.observe(host);resize();switchPhase(0)
 return {reset,switchPhase,dispose(){observer.disconnect();controls.dispose();scene.traverse(o=>{if(o instanceof T.Mesh){o.geometry.dispose();o.material.dispose()}});renderer.dispose();canvas.remove()}}
}
