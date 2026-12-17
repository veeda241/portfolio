import {createRoot} from 'react-dom/client'
import {useState} from 'react'
import Dock from './Dock'
import {FaStackOverflow,FaDev,FaLinkedin,FaGithub,FaMedium,FaBlogger,FaInstagram,FaXTwitter} from 'react-icons/fa6'
import './social.css'
const links=[
 ['LinkedIn',FaLinkedin,'https://www.linkedin.com/in/vyas-s-veeda/'],
 ['GitHub',FaGithub,'https://github.com/veeda241'],
 ['Stack Overflow',FaStackOverflow,'https://stackoverflow.com/users/31174172/vyas-senthilkumar'],
 ['DEV',FaDev,'https://dev.to/vyas_senthilkumar_63e85cd'],
 ['Medium',FaMedium,'https://medium.com/@vyas.sk17'],
 ['Blogger',FaBlogger,'https://techlearning17.blogspot.com/'],
 ['Instagram',FaInstagram,'https://www.instagram.com/veeda_241/'],
 ['X',FaXTwitter,'https://x.com/veeda_241']
]
const items=links.map(([label,Icon,url])=>({label,icon:<Icon size="62%"/>,onClick:()=>window.open(url,'_blank','noopener,noreferrer')}))
const host=document.createElement('div')
host.id='connections'
document.body.append(host)
const mq=matchMedia('(max-width: 920px)')
function Social(){
 const [open,set]=useState(false)
 return <><button className="handle" aria-label="Social links" aria-expanded={open} onClick={()=>set(!open)}>{open?'×':'↗'}</button><div className={'side '+(open?'expanded':'')}><Dock items={items} position="right" baseItemSize={36} magnification={matchMedia('(prefers-reduced-motion: reduce)').matches?36:50} panelHeight={48} gap={7} distance={96}/></div></>
}
createRoot(host).render(<Social/>)

import TargetCursor from './TargetCursor'
if(matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)').matches){
 const cursor=document.createElement('div')
 document.body.append(cursor)
 createRoot(cursor).render(<TargetCursor targetSelector="a,button:not(:disabled),.magic-bento__card,[role=tab]" showLabel={false} size={26} cornerSize={8} thickness={2} hideDefaultCursor={false}/>)
}
