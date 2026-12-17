import {createRoot} from 'react-dom/client'
import {useState,useEffect} from 'react'
import SplitText from './components/SplitText'
import {createPortal} from 'react-dom'
import BlurText from './BlurText'
import '@fontsource/poppins/latin-500.css'
import '@fontsource/poppins/latin-700.css'
import './orbit.css'
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const $=s=>document.querySelector(s)
const intro=createRoot($('#intro'))
function Boot(){
 const [show,set]=useState(true)
 useEffect(()=>{const timer=setTimeout(()=>set(false),3000);return ()=>clearTimeout(timer)},[])
 return show?<div className="boot"><small> SYSTEM INITIATION </small>{reduced?<div className="nova">NOVA</div>:<BlurText className="nova" text="NOVA" animateBy="letters" delay={110}/>}<div className="track"/><small>Initializing portfolio…</small><button autoFocus onClick={()=>set(false)}>Skip intro →</button></div>:createPortal(reduced?"Hello, you!":<SplitText text="Hello, you!" delay={100} duration={0.6} tag="span" trigger="load"/>,document.getElementById("welcome"))
}
let count=0
function replay(){intro.render(<Boot key={++count}/>)}
replay()
const header=$('header'),main=$('main'),nav=$('nav'),footer=$('footer')
const socials=[...nav.querySelectorAll('a')]
const names=['Home','About','Skills','Experience','Education','Community','Certifications','Projects','Contact']
const blocks=names.map((name,i)=>{
 const el=document.createElement('div')
 el.className='panel';el.id=name.toLowerCase()
 if(i)el.innerHTML='<h2>'+name+'</h2>'
 document.body.insertBefore(el,header)
 return el
})
const [home,about,skills,experience,edu,community,cert,projects,contact]=blocks
home.innerHTML='<canvas aria-hidden="true"></canvas><div><div id="welcome"></div><h1>Vyas S</h1><p>AI Engineer | Machine Learning Research | Multimodal AI</p></div><button id="pause">Ⅱ Pause motion</button><button id="replay">↻ Replay intro</button>'
$('#replay').onclick=replay
about.append(header)
$('header small').remove()
$('header h1').outerHTML='<h3>Vyas Senthilkumar</h3>'
const links=document.createElement('div');links.className='socials';links.append(...socials);$('header div').append(links)
const rows=[...main.querySelectorAll('aside')]
experience.append(...rows.slice(0,3));edu.append(rows[4]);community.append(rows[5])
cert.innerHTML+='<ul>'+['Google Cloud · Vertex AI Prompt Design','IBM · Deep Learning with TensorFlow','IBM · AI Fundamentals','MongoDB · AI-Powered Search with Vector Search','Tata · GenAI Data Analytics Simulation (Forage)','Infosys Springboard · Data Science Foundation','Outskill · Generative AI Mastermind'].map(t=>'<li>'+t+'</li>').join('')+'</ul>'
projects.append($('section'));contact.append(footer);footer.append(socials[1].cloneNode(true))
main.remove()
function Menu(){
 const [active,set]=useState('home'),[open,toggle]=useState(false)
 useEffect(()=>{const check=()=>set(blocks.filter(b=>b.getBoundingClientRect().top<=innerHeight*.4).at(-1)?.id||'home');check();addEventListener('scroll',check)},[])
 return <><a href="#home" onClick={()=>toggle(false)}><b>V</b> Vyas S</a><button aria-expanded={open} onClick={()=>toggle(!open)}>☰ Menu</button><div className={open?'open':''}>{names.map((n,i)=><a key={n} href={'#'+blocks[i].id} aria-current={active===blocks[i].id?'location':undefined} onClick={()=>toggle(false)}>{n}</a>)}</div></>
}
createRoot(nav).render(<Menu/>)
const data=[['ML','Machine learning','PyTorch, TensorFlow, Keras, CatBoost, scikit-learn'],['AI','Language models','Hugging Face, LangChain, LlamaIndex, Gemini'],['Py','Programming','Python, SQL, TypeScript, JavaScript'],['CV','Computer vision','YOLOv8, MediaPipe, Vision Transformers'],['DB','Retrieval','FAISS, ChromaDB, Pinecone, MongoDB Vector Search'],['API','Deployment','FastAPI, Flask, Node.js, Docker, GitHub Actions'],['F1','Evaluation','Grouped cross-validation, macro-F1, RMSE, MAE']]
function Skills(){
 const [i,set]=useState(0)
 return <><div className="hex">{[0,2,5].map((a,r)=><div key={a}>{data.slice(a,a+(r===1?3:2)).map(([label,title],j)=><button key={label} title={title} aria-pressed={i===a+j} onClick={()=>set(a+j)}>{label}</button>)}</div>)}</div><div aria-live="polite"><h3>{data[i][1]}</h3><p>{data[i][2]}</p></div></>
}
const holder=document.createElement('div');skills.append(holder);createRoot(holder).render(<Skills/>)
const canvas=$('canvas'),ctx=canvas.getContext('2d')
let x=.65,y=.58,tx=x,ty=y,t=0,playing=!reduced,last=0,visible=true
function draw(){
 const w=canvas.clientWidth,h=canvas.clientHeight,d=Math.min(devicePixelRatio,2)
 if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){canvas.width=w*d;canvas.height=h*d}
 ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,w,h)
 for(let i=0;i<130;i++){
  const z=(i*.618034+t*.095)%1,a=i*2.4
  const dx=Math.cos(a)*w,dy=Math.sin(a)*h
  ctx.beginPath()
  ctx.moveTo(w*.5+dx*z*z,h*.5+dy*z*z)
  ctx.lineTo(w*.5+dx*z*z*1.012,h*.5+dy*z*z*1.012)
  ctx.strokeStyle='rgba(190,225,255,'+(.12+z*.72)+')'
  ctx.lineWidth=.5+z*1.6
  ctx.stroke()
 }
 ctx.translate(w*x,h*y);ctx.rotate(-.23+.2*Math.sin(t*.4));ctx.scale(1,.48+.13*Math.cos(t*.5))
 for(let i=0;i<54;i++){
 const r=(.035+i*.018)*Math.min(w*.65,h*1.16),a=i*2.39+t*(i%2?1:-1)*(.35+1.3/(i+1))
 ctx.beginPath();ctx.arc(0,0,r,a,a+1.4+1.6*Math.sin(i*14)**2)
 ctx.lineWidth=(1+12*(1-i/54)**3)*Math.min(1,w/780)
 ctx.strokeStyle='hsla('+((i*43+t*19)%360)+',96%,59%,'+(1-i/62)+')';ctx.stroke()
 }
}
function tick(now){
 if(!playing||!visible)return
 if(now-last>25){t+=Math.min(.05,(now-last)/1000);last=now;x+=(tx-x)*.065;y+=(ty-y)*.065;draw()}
 requestAnimationFrame(tick)
}
home.onpointermove=e=>{const r=home.getBoundingClientRect();tx=(e.clientX-r.left)/r.width;ty=(e.clientY-r.top)/r.height}
home.onpointerleave=()=>{tx=.65;ty=.58}
const pause=$('#pause')
function label(){pause.textContent=playing?'Ⅱ Pause motion':'▷ Play motion'}
pause.onclick=()=>{playing=!playing;label();if(playing)requestAnimationFrame(tick)}
new IntersectionObserver(([e])=>{const was=visible;visible=e.isIntersecting;if(!was&&visible)requestAnimationFrame(tick)}).observe(home)
addEventListener('resize',draw);label();draw();requestAnimationFrame(tick)
if(blocks.some(b=>'#'+b.id===location.hash))$(location.hash).scrollIntoView({behavior:'instant'})

if(!reduced){
 const reveal=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
  if(!isIntersecting)return
  reveal.unobserve(target)
  if(playing)target.animate([{opacity:.25,transform:'translateY(22px)'},{opacity:1,transform:'none'}],{duration:540,easing:'ease-out'})
 }))
 document.querySelectorAll('.panel h2,article,aside').forEach(el=>reveal.observe(el))
}
