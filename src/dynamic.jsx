import {useState,useEffect} from 'react'
import {createRoot} from 'react-dom/client'
import SpecularButton from './SpecularButton'
import ParticleText from './ParticleText'
import FallingText from './FallingText'
import BubbleMenu from './BubbleMenu'
import InteractiveBackground from './InteractiveBackground'
import './dynamic.css'
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
export function Action({children,onClick}){
 return <SpecularButton size="md" tint="#473ebc" tintOpacity={.97} radius={28} thickness={2} idleIntensity={.9} autoAnimate={!reduced} speed={.7} onClick={onClick}>{children}</SpecularButton>
}
export function Navigation(){
 const items=['Home','About','Experience','Projects','Skills','Certifications','Education','Blog','Contact'].map((label,i)=>({label,href:label==='Blog'?'./blog/':'#'+label.toLowerCase(),rotation:i%2?4:-4,hoverStyles:{bgColor:'#978afd',textColor:'#100d26'}}))
 return <BubbleMenu useFixedPosition logo={<a href="#home">Vyas S.</a>} items={items} animationDuration={reduced?0:.22} staggerDelay={.018} menuBg="#e2e6ff" menuContentColor="#12132e"/>
}
export function Highlights(){
 return <><p>Drag the skills to explore</p><FallingText text="Python PyTorch LangChain RAG YOLOv8 FastAPI React CatBoost SQL Gemini" highlightWords={['Python','PyTorch','RAG','Gemini']} variant="tiles" trigger="scroll" restoreDelay={3} fontSize="clamp(16px,2vw,24px)" accentColor="#8273f8"/></>
}
export function Contact({light}){
 return <ParticleText text="Let’s talk." color={light?'#292162':'#eef3ff'} highlightColor={light?'#6943ea':'#78e7ff'} fontFamily="Poppins" fontWeight={700} density={3} particleSize={2.5} fontSize="clamp(40px,12vw,128px)" gatherDuration={550} idleDrift={1.2}/>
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
 const host=document.createElement('div')
 host.id='bg-root'
 document.body.prepend(host)
 createRoot(host).render(<InteractiveBackground/>)
 const bar=document.createElement('div')
 bar.className='scroll-progress'
 bar.setAttribute('aria-hidden','true')
 document.body.append(bar)
 const updateScroll=()=>{
  const max=Math.max(1,document.documentElement.scrollHeight-innerHeight)
  document.documentElement.style.setProperty('--scroll-p',String(Math.min(1,Math.max(0,scrollY/max))))
 }
 updateScroll()
 addEventListener('scroll',updateScroll,{passive:true})
 addEventListener('resize',updateScroll,{passive:true})
}
