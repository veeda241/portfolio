import FadeContent from './FadeContent'
import {createRoot} from 'react-dom/client'
import {useState} from 'react'
import './cases.css'
const repo='https://github.com/veeda241/Tessellate-AI'
const cases=[
 ['Tessellate AI','Formula 1 strategy','Should a driver stop for fresh tyres or stay on track? I built a tool that estimates where the car would finish under each choice.','Python · CatBoost · FastAPI · Pydantic',[
 ['The trade-off','A stop costs time in the pit lane. Fresh tyres can recover that time, but a driver who rejoins behind slower cars may never get the chance. That is why tyre age alone cannot decide the strategy.'],
 ['Building the race snapshot','I combine the circuit, lap, current position, tyre condition and gaps between cars with the time a stop would cost and the traffic a driver could encounter on rejoining. A separate process handles timing data or a recorded replay so the prediction service can respond independently.'],
 ['How the prediction works','FastAPI validates the snapshot and passes two copies to the same CatBoost regression model. I set will_pit to 1 for one copy and 0 for the other. All other inputs stay fixed. The smaller predicted finishing position wins because first place beats second.'],
 ['Testing on unseen circuits','I grouped the simulated examples by circuit and used three-fold cross-validation. Each round held out entire tracks. A random split could put examples from the same circuit on both sides and make the model look more accurate on unfamiliar tracks.'],
 ['What the scores mean','The baseline assumes every driver finishes where they are now. Its mean absolute error was 3.322 positions. CatBoost brought that down to 0.856 positions. Its root mean squared error was 1.144 positions. That second metric gives larger misses more weight.'],
 ['Where the evidence ends','The shipped model learned from physics-based simulations. A live timing feed can supply inputs, but these scores measure performance in simulation. Only one strategy happens in a real race, so the predicted advantage cannot prove what the alternative would have achieved.']
 ],[['Source code',repo],['Model card',repo+'/blob/main/MODEL_CARD.md'],['Architecture and examples',repo+'/blob/main/docs/ARCHITECTURE.md']]],
 ['Emotion-aware dialogue','Multimodal research','How should a conversational agent respond when a person’s words and tone suggest different emotions?','PyTorch · RoBERTa · emotion2vec · Vision Transformer · Gradio',[
 ['The research question','A person can say “I’m fine” with a strained voice. My research explores how to combine language, speech and facial cues before a language model generates a response for behaviour-change support.'],
 ['Text and speech','I fine-tuned RoBERTa on GoEmotions to classify text across 28 labels. For audio, I trained a classification head on emotion2vec representations using six emotion classes from RAVDESS.'],
 ['How I evaluated each model','The text model scored 0.44 macro-F1 on the test set. This averages the F1 scores of individual labels equally. The speech model classified 92.7% of test clips correctly. Different datasets, label counts and metrics mean these numbers cannot rank the two models against one another.'],
 ['Video and the next experiment','I built a hybrid convolutional and vision transformer model for video. The fusion network is still in development. A useful next test is to compare the combined system to each individual model when one input is missing or the signals disagree.']
 ],[]],
 ['Nova AI','Conversational AI','Nova combines language, facial expressions and tone of voice to produce a session-level well-being report.','Python · FastAPI · React · LangChain · Gemini',[
 ['Why a session matters','A smile can last a second, while the conversation around it describes a difficult day. I wanted the system to capture context across a conversation without treating one expression as the whole story.'],
 ['Three input channels','The application processes text, facial images and microphone audio separately. The voice pipeline converts audio into model inputs at 16 kHz. The face and voice models use trained classification heads on top of frozen encoders.'],
 ['From signals to a report','The system combines the three channels into a shared representation of emotional context. A small language model uses session-level context to write a summary. The React interface presents the conversation while FastAPI handles model requests.'],
 ['What to look for','If a user laughs while describing frustration, a useful summary should preserve that uncertainty. The output is an interpretation of observable signals. It cannot establish what someone feels or provide a clinical assessment.']
 ],[['Source code','https://github.com/veeda241/NOVA-']]],
 ['ExamGuard Pro','Real-time computer vision','I built a dashboard that helps an exam reviewer decide which events deserve a closer look.','Python · FastAPI · MediaPipe · YOLOv8 · Supabase · WebSockets',[
 ['The problem','Looking away from the screen can mean many things. A reviewer needs context to distinguish a momentary glance from a pattern that warrants attention.'],
 ['Collecting observations','A Chrome extension connects the exam session to the monitoring system. MediaPipe tracks face and gaze cues, YOLOv8 detects devices, and optical character recognition extracts visible text.'],
 ['How the dashboard works','The system combines observations into a weighted risk score. A multi-agent pipeline sends updates through WebSockets so the dashboard can show changes during the session. The three review levels are Safe, Review and Suspicious.'],
 ['Reading an alert','A gaze change and a device detection provide different kinds of evidence. A reviewer can use the combined alert to decide where to investigate. The score alone cannot establish misconduct.']
 ],[]]
]
const examples=[[4,10.28,6.46],[16,9.59,7.50],[20,9.14,8.18],[24,8.29,9.45],[28,7.01,11.28]]
function Race(){
 const [pick,set]=useState(3)
 const [age,pit,stay]=examples[pick]
 return <div className="race"><small>BRITISH GRAND PRIX · MODEL REPLAY</small><h4>When does a stop pay off?</h4><p>Choose a tyre age to compare five recorded model outputs. These are saved predictions from the project documentation.</p>
 <div className="ages" role="group" aria-label="Tyre age in laps">{examples.map(([laps],i)=><button key={laps} aria-pressed={pick===i} onClick={()=>set(i)}>{laps} laps</button>)}</div>
 <div aria-live="polite">{[['Pit now',pit],['Stay out',stay]].map(([choice,value])=><div className="prediction" key={choice}><span>{choice}</span><div><i style={{width:value/12*100+'%',background:value===Math.min(pit,stay)?'var(--accent)':'#8189a0'}}/></div><b>{value.toFixed(2)}</b></div>)}<p>Lower is better. Values represent estimated finishing positions.</p><p><strong>{pit<stay?'Pit now':'Stay out'}</strong> · At {age} laps the model favours this choice by {Math.abs(pit-stay).toFixed(2)} positions.</p></div></div>
}
const projImages=['./assets/proj-tessellate.svg','./assets/proj-dialogue.jpg','./assets/proj-nova.jpg','./assets/proj-examguard.svg']
let root
export function showCase(dialog,index){
 root??=createRoot(dialog)
 const [title,topic,description,stack,parts,links]=cases[index]
 root.render(<div className="caseBody" key={index}><div className="caseBar"><small>{topic}</small><button onClick={()=>dialog.close()}>Close ×</button></div><FadeContent trigger="mount" duration={0.35} className="caseText"><img className="caseHero" src={projImages[index]} alt={title}/><h2>{title}</h2><p className="deckline">{description}</p><p className="tools">{stack}</p>
 {parts.map(([heading,body],i)=><div key={heading}><h4>{heading}</h4><p>{body}</p>{index===0&&i===0&&<Race/>}</div>)}
 <div className="resources">{links.map(([name,url])=><a key={name} href={url} target="_blank" rel="noopener">{name} ↗</a>)}</div>
 <button onClick={()=>showCase(dialog,(index+1)%cases.length)}>Next project · {cases[(index+1)%cases.length][0]} →</button></FadeContent></div>)
 dialog.setAttribute('aria-label',title)
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
 requestAnimationFrame(()=>dialog.querySelector('button')?.focus({preventScroll:true}))
}
