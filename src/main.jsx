import {createRoot} from 'react-dom/client'
import {useEffect,useState} from 'react'
import Aurora from './Aurora'
import BlurText from './BlurText'
function Boot(){
 const [done,setDone]=useState(false)
 useEffect(()=>{const id=setTimeout(()=>setDone(true),1750);return ()=>clearTimeout(id)},[])
 if(done)return null
 return <div className="boot"><small>01 / SYSTEM INITIATION</small><BlurText text="NOVA" animateBy="letters" className="nova" delay={80} stepDuration={.23}/><div className="track"/><small role="status">Initializing portfolio…</small><button onClick={()=>setDone(true)}>Skip intro →</button></div>
}
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
createRoot(document.querySelector('#intro')).render(<Boot/>)
createRoot(document.querySelector('#sky')).render(<Aurora speed={.45} colorStops={['#125962','#28ccac','#415aca']}/>)
}
import './pages.css'
const names=['Home','Projects','Experience','Skills','Education','Contact']
const links=names.map(x=>'#'+x.toLowerCase())
const getPage=()=>Math.max(0,links.indexOf(location.hash))
const nav=document.querySelector('nav'), footer=document.querySelector('footer')
const pages=[document.querySelector('header')]
const main=document.querySelector('main')
for(const heading of main.querySelectorAll('h2')){
 const page=document.createElement('div')
 main.insertBefore(page,heading)
 page.append(heading)
 while(page.nextElementSibling && page.nextElementSibling.tagName!=='H2')page.append(page.nextElementSibling)
 pages.push(page)
}
const contact=document.createElement('div')
contact.innerHTML='<h2>Get in touch</h2><p>I’m looking for a machine learning or AI research internship. I’d love to talk about multimodal models, evaluation and financial applications.</p>'
contact.append(...nav.querySelectorAll('a'))
main.append(contact)
pages.push(contact)
for(const page of pages){page.className='screen';page.tabIndex=-1}
document.body.classList.add('ready')
pages[0].firstElementChild.insertAdjacentHTML('beforeend','<div class="actions"><a href="#projects">Explore projects ↗</a><a href="#contact">Get in touch</a></div>')
const cards=[...document.querySelectorAll('article')]
const chooser=document.createElement('div')
pages[1].querySelector('section').prepend(chooser)
function Projects(){
 const [active,set]=useState(0)
 useEffect(()=>{cards.forEach((c,i)=>c.hidden=i!==active)},[active])
 return cards.map((card,i)=><button key={i} aria-pressed={active===i} onClick={()=>set(i)}>0{i+1}　{card.querySelector('h3').textContent}</button>)
}
createRoot(chooser).render(<Projects/>)
function Navigation(){
 const [index,set]=useState(getPage)
 useEffect(()=>{
 const go=()=>set(getPage())
 const key=e=>{
 if(e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return
 const dir=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0
 if(dir&&links[getPage()+dir])location.hash=links[getPage()+dir]
 }
 let start
 const down=e=>start=e.touches[0]
 const up=e=>{if(!start)return;const x=start.clientX-e.changedTouches[0].clientX,y=start.clientY-e.changedTouches[0].clientY
 if(Math.abs(x)>Math.max(75,2*Math.abs(y))&&links[getPage()+Math.sign(x)]) location.hash=links[getPage()+Math.sign(x)]}
 addEventListener('hashchange',go);addEventListener('keydown',key);addEventListener('touchstart',down,{passive:true});addEventListener('touchend',up)
 },[])
 useEffect(()=>{
 pages.forEach((p,i)=>p.hidden=i!==index)
 document.title=names[index]+' | Vyas S'
 window.scrollTo(0,0)
 pages[index].focus({preventScroll:true})
 },[index])
 return <><a className="brand" href="#home">✦ NOVA</a><div className="tabs">{names.map((n,i)=><a key={n} aria-current={index===i?'page':undefined} href={links[i]}>{n}</a>)}</div>{createPortal(<><a href={links[index-1]||links[5]}>← {names[index-1]||'Contact'}</a><small>0{index+1} / 06</small><a href={links[index+1]||links[0]}>{names[index+1]||'Home'} →</a></>,footer)}</>
}
import {createPortal} from 'react-dom'
footer.replaceChildren()
createRoot(nav).render(<Navigation/>)
