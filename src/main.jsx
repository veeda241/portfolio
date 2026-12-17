import ThoughtLine from './ThoughtLine'
import FadeContent from './FadeContent'
import AnimatedContent from './AnimatedContent'
import {createRoot} from 'react-dom/client'
import {useState,useEffect} from 'react'
import SplitText from './components/SplitText'
import {createPortal} from 'react-dom'
import BlurText from './BlurText'
import '@fontsource/poppins/latin-500.css'
import '@fontsource/poppins/latin-700.css'
import './orbit.css'
import {showCase} from './cases'
import MagicBento from './MagicBento'
import TechText from './TechText'
import GradientText from './GradientText'
import DarkVeil from './DarkVeil'
import ShapeGrid from './ShapeGrid'
import './studio.css'
import {Navigation,Action,Spotlight,Highlights,Contact,waves} from './dynamic'
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const $=s=>document.querySelector(s)
const intro=createRoot($('#intro'))
function Boot(){
 const [phase,set]=useState(0)
 useEffect(()=>{const ids=[650,1300,2240,3100].map((ms,i)=>setTimeout(()=>set(i+1),ms));return()=>ids.forEach(clearTimeout)},[])
 const steps=['Profile and skills','Project case studies','Writing and connections']
 return phase<4?<div className="boot">
 <AnimatedContent trigger="mount" distance={reduced?0:20} duration={.55}><small>PORTFOLIO / VYAS S</small>
 {reduced?<div className="nova">NOVA</div>:<BlurText className="nova" text="NOVA" animateBy="letters" delay={75}/>}</AnimatedContent>
 <FadeContent trigger="mount" duration={.4} className="introSteps"><ThoughtLine working={phase<3} steps={steps.slice(0,phase+1)} label="Loading portfolio" doneLabel="Ready in" glyph="sparkle" color="#e7ebff" glyphColor="#a2ccff" fontSize={17} collapsible={false} collapseOnSettle={false} showTimer/></FadeContent>
 <button className="skipIntro" autoFocus onClick={()=>set(4)}>Skip intro →</button></div>:createPortal(reduced?"Hello, you!":<SplitText text="Hello, you!" delay={100} duration={0.6} tag="span" trigger="load"/>,document.getElementById("welcome"))
}
intro.render(<Boot/>)
const header=$('header'),main=$('main'),nav=$('nav'),footer=$('footer')
const socials=[...nav.querySelectorAll('a')]
try{document.documentElement.dataset.mode=localStorage.getItem('portfolio-mode')||'dark'}catch{}
function Theme(){
 const [light,set]=useState(document.documentElement.dataset.mode==='light')
 return <button className="theme" aria-label={light?'Switch to dark mode':'Switch to light mode'} onClick={()=>{const mode=light?'dark':'light';document.documentElement.dataset.mode=mode;try{localStorage.setItem('portfolio-mode',mode)}catch{}set(!light);layers();draw()}}>{light?'☾':'☀'}</button>
}
const names=['Home','About','Skills','Experience','Education','Community','Certifications','Projects','Contact']
const blocks=names.map((name,i)=>{
 const el=document.createElement('div')
 el.className='panel';el.id=name.toLowerCase()
 if(i)el.innerHTML='<h2>'+name+'</h2>'
 document.body.insertBefore(el,header)
 return el
})
const [home,about,skills,experience,edu,community,cert,projects,contact]=blocks
home.innerHTML='<canvas aria-hidden="true"></canvas><div><div id="welcome"></div><h1>Vyas S</h1><p>AI Engineer | Machine Learning Research | Multimodal AI</p></div>'

about.append(header)
$('header small').remove()
$('header h1').outerHTML='<h3>Vyas Senthilkumar</h3>'
const links=document.createElement('div');links.className='socials';links.append(...socials);$('header div').append(links)
const rows=[...main.querySelectorAll('aside')]
experience.append(...rows.slice(0,3));edu.append(rows[4]);community.append(rows[5])
cert.innerHTML+='<ul>'+['Google Cloud · Vertex AI Prompt Design','IBM · Deep Learning with TensorFlow','IBM · AI Fundamentals','MongoDB · AI-Powered Search with Vector Search','Tata · GenAI Data Analytics Simulation (Forage)','Infosys Springboard · Data Science Foundation','Outskill · Generative AI Mastermind'].map(t=>'<li>'+t+'</li>').join('')+'</ul>'
projects.append($('section'));contact.append(footer);footer.append(socials[1].cloneNode(true))
main.remove()
function Menu(){return <><Navigation/><Theme/></>}

const data=[['ML','Machine learning','PyTorch, TensorFlow, Keras, CatBoost, scikit-learn'],['AI','Language models','Hugging Face, LangChain, LlamaIndex, Gemini'],['Py','Programming','Python, SQL, TypeScript, JavaScript'],['CV','Computer vision','YOLOv8, MediaPipe, Vision Transformers'],['DB','Retrieval','FAISS, ChromaDB, Pinecone, MongoDB Vector Search'],['API','Deployment','FastAPI, Flask, Node.js, Docker, GitHub Actions'],['F1','Evaluation','Grouped cross-validation, macro-F1, RMSE, MAE']]
function Skills(){
 const [i,set]=useState(0)
 return <><div className="hex">{[0,2,5].map((a,r)=><div key={a}>{data.slice(a,a+(r===1?3:2)).map(([label,title],j)=><button key={label} title={title} aria-pressed={i===a+j} onClick={()=>set(a+j)}>{label}</button>)}</div>)}</div><div aria-live="polite"><h3>{data[i][1]}</h3><p>{data[i][2]}</p></div></>
}
const holder=document.createElement('div');skills.append(holder);createRoot(holder).render(<Skills/>)

home.insertAdjacentElement('afterend',projects)
const order=[home,projects,skills,experience,about,edu,community,cert,contact]
order.forEach(el=>document.body.append(el));const menuMount=document.createElement('div');menuMount.id='menus';nav.replaceWith(menuMount);createRoot(menuMount).render(<Menu/>)
const lead=home.querySelector('div')
lead.className='lead'
lead.querySelector('h1').innerHTML='I’m <span id="name">Vyas</span><span>.</span>'
lead.querySelector('p').innerHTML='<strong>AI engineer &amp; ML researcher</strong><br>I build systems that read emotion across voice, text and video, and help people make decisions with data.'
lead.insertAdjacentHTML('beforeend','<div class="cta"><a href="#projects">Explore work ↓</a><a href="https://github.com/veeda241">GitHub ↗</a></div>')
home.insertAdjacentHTML('beforeend','<div class="portrait"><div><img src="./vyas.jpg" alt="Vyas Senthilkumar"></div><span>Chennai, India</span></div><div class="status">Open to research internships</div>')
about.querySelector('figure').remove()
projects.querySelector('h2').textContent='Selected work'
skills.querySelector('h2').textContent='Technical skills'
contact.querySelector('h2').textContent='Let’s talk.'
const art=[
 '<path d="M83 93 H269 Q300 93 319 59 C344 12 401 22 393 62 L374 128 Q366 154 331 154 H210 Q185 154 164 132 L130 108 L79 136 Q42 144 46 117 Q47 93 83 93Z" stroke-width="12"/><path d="M83 93 H269 Q300 93 319 59 C344 12 401 22 393 62 L374 128 Q366 154 331 154 H210 Q185 154 164 132 L130 108 L79 136 Q42 144 46 117 Q47 93 83 93Z" stroke="#121b35" stroke-width="2" stroke-dasharray="6 5"/>',
 Array.from({length:67},(_,i)=>{let h=5+Math.abs(Math.sin(i*.28)*Math.sin(i*1.7))*67;return '<path stroke-width="3" d="M'+(32+i*5.7)+' '+(90-h)+'v'+2*h+'"/>'}).join(''),
 Array.from({length:30},(_,i)=>'<ellipse cx="220" cy="90" rx="124" ry="43" transform="rotate('+(i*6-87)+' 220 90) scale(1 .75)" />'.replace('scale(1 .75)','')).join(''),
 '<path d="M140 59V20H180M260 20H300V59M140 121V160H180M260 160H300V121M112 90H328" stroke-width="3"/><circle cx="220" cy="90" r="46"/><circle cx="220" cy="90" r="19"/><path d="M149 90Q220 8 291 90Q220 172 149 90Z"/>'
]
projects.querySelectorAll('article').forEach((card,i)=>{
 card.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" viewBox="0 0 440 180" fill="none" stroke="currentColor">'+art[i]+'</svg>')
 const extra=card.querySelector('p+p')
 if(extra){const details=document.createElement('details');details.innerHTML='<summary>Model results</summary>';details.append(extra);card.querySelector('p').after(details)}
})
const grid=projects.querySelector('section')
const dialog=document.createElement('dialog')
dialog.className='study'
document.body.append(dialog)
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
const cards=[...grid.querySelectorAll('article')]
const summaries=['Compare pit strategies across five tyre ages in a simulated race.','92.7% accuracy on six speech emotion classes.','Three signals for a session-level report.','Live proctoring with face, gaze and device detection.']
const items=cards.map((card,i)=>{
 const title=card.querySelector('h3').textContent
 const label=card.querySelector('small').textContent
 const visual=card.querySelector('svg').outerHTML
 return {title,colSpan:i===0||i===3?2:1,content:<><small>{label}</small><div className={'drawing d'+i} dangerouslySetInnerHTML={{__html:visual}}/><div className="projectName">{title} ↗</div><div className="summary">{summaries[i]}</div></>,onClick:()=>{
  showCase(dialog,i)
 }}
})
grid.replaceChildren()
const bento=createRoot(grid)
waves()
const action=document.createElement('div');lead.querySelector('.cta a').replaceWith(action)
createRoot(action).render(<Action onClick={()=>location.hash='projects'}>Explore work ↓</Action>)
const featured=document.createElement('div');featured.className='featured';home.after(featured);createRoot(featured).render(<Spotlight items={items}/>)
if(!reduced){const highlight=document.createElement('div');highlight.className='highlights';skills.append(highlight);createRoot(highlight).render(<Highlights/>)}
const contactRoot=createRoot(contact.querySelector('h2'))
const canvas=home.querySelector('canvas'),ctx=canvas.getContext('2d')
let x=.65,y=.58,tx=x,ty=y,t=0,playing=!reduced,last=0,visible=true
const layer=document.createElement('div')
layer.className='layers';home.prepend(layer)
const role=lead.querySelector('strong')
const profession=role.textContent
role.nextSibling.remove()
role.remove()
const roleHost=document.createElement('div')
roleHost.className='profession'
lead.querySelector('p').before(roleHost)
const roleRoot=createRoot(roleHost)
const workRoot=createRoot(projects.querySelector('h2'))
const titleRoot=createRoot($("#name"))
const backdrop=createRoot(layer)
function layers(){
 const light=document.documentElement.dataset.mode==='light'
 const colors=light?['#153bb8','#8121ad','#126080']:['#75eaff','#aea3ff','#ffaae7']
 contactRoot.render(reduced?'Let’s talk.':<Contact light={light}/>)
 bento.render(<MagicBento items={items} columns={innerWidth<980?1:3} rowHeight={340} gap={18} theme={light?'light':'dark'} enableTilt={!reduced} enableStars={!reduced} particleCount={9} disableAnimations={reduced} textAutoHide={false}/>)
 const tech={fontFamily:'Poppins',fontWeight:700,color:light?'#10142e':'#fafaff',accentColor:light?'#583cb3':'#a8baff',labels:false,selection:false,draggable:false,speed:.65,strokeWidth:1,specks:5}
 roleRoot.render(playing?<TechText {...tech} text={profession} fontSize={26} align={innerWidth<=850?'center':'left'} reach={90}/>:profession)
 workRoot.render(playing?<TechText {...tech} text="Selected work" align="left" fontSize={58}/>: 'Selected work')
 titleRoot.render(playing?<GradientText colors={colors} animationSpeed={5} followPointer>Vyas</GradientText>:<span style={{backgroundImage:'linear-gradient(90deg,'+colors.join(',')+')',backgroundClip:'text',color:'transparent'}}>Vyas</span>)
 backdrop.render(<>
 <DarkVeil color="#6543ff" paused={!playing} speed={.62} flow={1.2} mouseInteraction={playing} lightMode={light} intro={!reduced} brightness={1.4} quality={.45} />
 <ShapeGrid opacity={.23} shape="square" direction="diagonal" cellSize={48} lineColor={light?'#4754a4':'#abc2ff'} hoverColor="#ffffff" hoverFillColor="#a5b7ff" fillOpacity={.22} speed={.18} paused={!playing} intro={!reduced} fade={.2}/>
 </>)
}
matchMedia('(max-width:850px)').addEventListener('change',layers);matchMedia('(max-width:979px)').addEventListener('change',layers)
layers()
function draw(){
 const w=canvas.clientWidth,h=canvas.clientHeight,d=Math.min(devicePixelRatio,2)
 if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){canvas.width=w*d;canvas.height=h*d}
 ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,w,h)
 const light=document.documentElement.dataset.mode==='light'
 const cx=w*(.74+.04*Math.sin(t*.67)+.09*(x-.5)),cy=h*(.48+.08*Math.cos(t*.53)+.12*(y-.5))
 const glow=ctx.createRadialGradient(cx,cy,0,cx,cy,w*.56)
 glow.addColorStop(0,light?'#91acff99':'#404de69e');glow.addColorStop(1,'#5265ff00')
 ctx.fillStyle=glow;ctx.fillRect(0,0,w,h)
const positions=w<850?[[.11,.24],[.88,.11],[.78,.85]]:[[.48,.23],[.56,.68],[.94,.39],[.07,.84]]
 positions.forEach(([u,v],k)=>{
 const a=t*.39+k*1.8,b=.8*Math.sin(t*.46+k),size=Math.min(w*.068,61)
 const nodes=Array.from({length:6},(_,j)=>{
 const angle=j*Math.PI/3+a,depth=Math.sin(angle)*Math.sin(b)
 return [u*w+Math.cos(angle)*size+Math.sin(t*.52+k)*22+(x-.5)*30,v*h+Math.sin(angle)*size*Math.cos(b)+Math.cos(t*.6+k)*27+(y-.5)*26,depth]
 })
 ctx.strokeStyle=light?'#526da6aa':'#b2ceffd6';ctx.lineWidth=1.6
 nodes.forEach(([px,py,z],j)=>{
 const [nx,ny]=nodes[(j+1)%6];ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(nx,ny);ctx.stroke()
 })
 nodes.forEach(([px,py,z],j)=>{
 const r=(j%3===0?9:5)*(1+.32*z)
 const shade=ctx.createRadialGradient(px-r*.35,py-r*.4,0,px,py,r)
 shade.addColorStop(0,'#fff');shade.addColorStop(.4,j%3?'#a7baff':'#64eee5');shade.addColorStop(1,'#384594')
 ctx.fillStyle=shade;ctx.beginPath();ctx.arc(px,py,r,0,Math.PI*2);ctx.fill()
 })
 })
}
function tick(now){
 if(!playing||!visible)return
 if(now-last>25){t+=Math.min(.05,(now-last)/1000);last=now;x+=(tx-x)*.065;y+=(ty-y)*.065;draw()}
 requestAnimationFrame(tick)
}
home.onpointermove=e=>{const r=home.getBoundingClientRect();tx=(e.clientX-r.left)/r.width;ty=(e.clientY-r.top)/r.height}
home.onpointerleave=()=>{tx=.65;ty=.58}
new IntersectionObserver(([e])=>{const was=visible;visible=e.isIntersecting;if(!was&&visible)requestAnimationFrame(tick)}).observe(home)
addEventListener('resize',draw);draw();requestAnimationFrame(tick)
if(location.hash==='#about')about.scrollIntoView();
if(blocks.some(b=>'#'+b.id===location.hash))$(location.hash).scrollIntoView({behavior:'instant'})

if(!reduced){
 const reveal=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
  if(!isIntersecting)return
  reveal.unobserve(target)
  if(playing)target.animate([{opacity:.25,transform:'translateY(22px)'},{opacity:1,transform:'none'}],{duration:540,easing:'ease-out'})
 }))
 document.querySelectorAll('.panel h2,article,aside').forEach(el=>reveal.observe(el))
}
