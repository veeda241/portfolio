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
