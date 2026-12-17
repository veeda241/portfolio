import {useState,useEffect} from 'react'
import SpecularButton from './SpecularButton'
import ParticleText from './ParticleText'
import FallingText from './FallingText'
import BubbleMenu from './BubbleMenu'
import './dynamic.css'
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
export function Action({children,onClick}){
 return <SpecularButton size="md" tint="#473ebc" tintOpacity={.97} radius={28} thickness={2} idleIntensity={.9} autoAnimate={!reduced} speed={.7} onClick={onClick}>{children}</SpecularButton>
}
export function Navigation(){
 const items=['Home','Projects','Skills','Experience','About','Education','Certifications','Blog','Contact'].map((label,i)=>({label,href:label==='Blog'?'./blog/':'#'+label.toLowerCase(),rotation:i%2?4:-4,hoverStyles:{bgColor:'#978afd',textColor:'#100d26'}}))
 return <BubbleMenu useFixedPosition logo={<a href="#home">Vyas S.</a>} items={items} animationDuration={reduced?0:.38} staggerDelay={.035} menuBg="#e2e6ff" menuContentColor="#12132e"/>
}
export function Highlights(){
 return <><p>Drag the skills to explore</p><FallingText text="PyTorch NLP Python FastAPI RAG CatBoost SQL React" highlightWords={['Python','PyTorch','RAG']} variant="tiles" trigger="scroll" restoreDelay={3} fontSize="clamp(16px,2vw,26px)" accentColor="#8273f8"/></>
}
export function Contact({light}){
 return <ParticleText text="Let’s talk." color={light?'#292162':'#eef3ff'} highlightColor={light?'#6943ea':'#78e7ff'} fontFamily="Poppins" fontWeight={700} density={3} particleSize={2.5} fontSize="clamp(40px,12vw,128px)" gatherDuration={950} idleDrift={1.2}/>
}
export function Spotlight({items}){
 const [index,set]=useState(0),[hold,pause]=useState(false)
 useEffect(()=>{if(reduced||hold)return;const id=setInterval(()=>{if(!document.hidden&&!document.querySelector('dialog[open]'))set(n=>(n+1)%items.length)},5500);return()=>clearInterval(id)},[hold,items])
 const item=items[index]
 return <div className="feature" onPointerEnter={()=>pause(true)} onPointerLeave={()=>pause(false)} onFocus={()=>pause(true)} onBlur={()=>pause(false)} onTouchStart={e=>e.currentTarget.dataset.start=e.touches[0].clientX} onTouchEnd={e=>{const d=e.currentTarget.dataset.start-e.changedTouches[0].clientX;if(Math.abs(d)>55)set((index+items.length+Math.sign(d))%items.length)}}>
 <small>FEATURED / 0{index+1}</small><button key={index} className="featureTitle" onClick={item.onClick}>{item.title} ↗</button>
 <div className="dots">{items.map((it,i)=><button key={it.title} aria-label={'Preview '+it.title} aria-pressed={index===i} onClick={()=>set(i)}/>)}</div><Action onClick={item.onClick}>View case study</Action></div>
}
export function waves(){
 const surface=document.createElement('canvas')
 surface.className='waveSurface';surface.setAttribute('aria-hidden','true')
 document.body.prepend(surface)
 const ctx=surface.getContext('2d')
 let w,h,last=0,px=.65,py=.5,x=px,y=py
 function size(){
  w=innerWidth;h=innerHeight
  surface.width=w;surface.height=h
 }
 size();addEventListener('resize',size)
 addEventListener('pointermove',e=>{px=e.clientX/w;py=e.clientY/h},{passive:true})
 function render(now){
  if(!reduced||new URLSearchParams(location.search).get('motion')==='on')requestAnimationFrame(render)
  if(now-last<32)return
  last=now
  const t=now*.001
  x+=(px-x)*.09;y+=(py-y)*.09
  ctx.clearRect(0,0,w,h)
  const shade=ctx.createLinearGradient(0,0,w,0)
  shade.addColorStop(0,'#32c5ff');shade.addColorStop(.5,'#9674ff');shade.addColorStop(1,'#f273ec')
  ctx.strokeStyle=shade
  for(let j=0;j<28;j++){
   const z=j/27
   ctx.beginPath()
   for(let a=0;a<=110;a++){
    const u=a/110
    const ripple=(y-.5)*.55*Math.exp(-18*(u-x)**2)
    const v=.61+.19*Math.sin(6*u+t*1.35+z*2)+.08*Math.cos(9*u-t*1.7+z)+.2*(z-.5)+ripple
    ctx.lineTo(w*u,h*v)
   }
   ctx.globalAlpha=.38+.32*Math.sin(z*Math.PI);ctx.lineWidth=j%7===0?2:1;ctx.stroke()
  }
 }
 render(50)
}
