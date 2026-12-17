import {createRoot} from 'react-dom/client'
import {useState,useEffect} from 'react'
import DepthCarousel from './DepthCarousel'
import './blog.css'
const posts=[["Apr 2026","LangChain vs LangGraph","LangChain vs LangGraph","https://techlearning17.blogspot.com/2026/04/langchain-vs-langgraph.html"],["Apr 2026","RAG Architecture","RAG Architecture","https://techlearning17.blogspot.com/2026/04/rag-architecture.html"],["May 2025","Meet Nova AI","Meet Nova AI: Your Personal Emotional Companion Powered by Artificial Intelligence","https://techlearning17.blogspot.com/2025/05/meet-nova-ai-your-personal-emotional.html"],["May 2025","Emotional AI","Emotional AI System: A Smart Companion That Understands Your Emotions","https://techlearning17.blogspot.com/2025/05/emotional-ai-system-smart-companion.html"],["Apr 2025","GANs vs. CNNs","GANs vs. CNNs: The Power Behind AI Visual Recognition","https://techlearning17.blogspot.com/2025/03/%20GANs%20vs.%20CNNs%20The%20Power%20Behind%20AI%20Visual%20Recognition.html"],["Mar 2025","Understanding NLP","Understanding Natural Language Processing (NLP): The Future of Human-Machine Communication","https://techlearning17.blogspot.com/2025/03/understanding-natural-language.html"],["Mar 2025","Introducing AI","introducing AI (Artificial intelligent)","https://techlearning17.blogspot.com/2025/03/introducing-ai-artificial-intelligent.html"]]
function cover([topic,title],i){
 const palette=[['#13245e','#5b82ff'],['#411953','#fc78aa'],['#003944','#30c9bb'],['#51212e','#ffa369']][i%4]
 const lines=Array.from({length:36},(_,j)=>'<ellipse cx="300" cy="350" rx="'+(110+j*3.9)+'" ry="'+(38+j*2.2)+'" transform="rotate('+(j*(i+1)*1.8+i*45)+' 300 350)"/>').join('')
 const image='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 760"><defs><linearGradient id="g" x2=".8" y2="1"><stop stop-color="'+palette[0]+'"/><stop offset="1" stop-color="'+palette[1]+'"/></linearGradient></defs><rect width="600" height="760" fill="url(#g)"/><g fill="none" stroke="white" opacity=".72" stroke-width="1.7">'+lines+'</g><g fill="white" font-family="Arial"><text x="40" y="70" font-size="23" letter-spacing="3">0'+(i+1)+' / '+topic.toUpperCase()+'</text><text x="40" y="687" font-weight="bold" font-size="39">'+title+'</text></g></svg>'
 return {image:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(image),alt:title}
}
const slides=posts.map(cover)
function Blog(){
 const [active,set]=useState(0)
 const [topic,title,desc,url]=posts[active]
 return <div className="layout"><div className="copy"><small>VYAS S / BLOG</small><h1>Writing</h1><div key={active}><small>0{active+1} / {topic}</small><h2>{desc}</h2><a href={url} target="_blank" rel="noopener">Read article ↗</a></div><footer><a href="https://techlearning17.blogspot.com/">Blogger ↗</a><a href="https://medium.com/@vyas.sk17">Medium ↗</a></footer></div><div className="deck"><DepthCarousel items={slides} cardWidth={248} cardHeight={314} visibleCards={3} spread={105} tilt={15} autoplay={!matchMedia('(prefers-reduced-motion: reduce)').matches} autoplayDelay={8500} onChange={set}/></div></div>
}
createRoot(document.getElementById('root')).render(<Blog/>)
