import {createRoot} from 'react-dom/client'
import {useState} from 'react'
import ScrollStack, {ScrollStackItem} from './ScrollStack'
import InteractiveBackground from './InteractiveBackground'
import './blog.css'

const posts = [
  ['Apr 2026', 'LangChain vs LangGraph', 'Comparing linear prompt chains against stateful cyclic graphs for multi-step agent workflows.', 'https://techlearning17.blogspot.com/2026/04/langchain-vs-langgraph.html'],
  ['Apr 2026', 'RAG Architecture', 'Designing chunking, vector retrieval, and reranking pipelines for grounded LLM responses.', 'https://techlearning17.blogspot.com/2026/04/rag-architecture.html'],
  ['May 2025', 'Meet Nova AI', 'Meet Nova AI: Your Personal Emotional Companion Powered by Artificial Intelligence.', 'https://techlearning17.blogspot.com/2025/05/meet-nova-ai-your-personal-emotional.html'],
  ['May 2025', 'Emotional AI', 'Emotional AI System: Combining facial expressions, vocal tone, and text cues into a shared context.', 'https://techlearning17.blogspot.com/2025/05/emotional-ai-system-smart-companion.html'],
  ['Apr 2025', 'GANs vs. CNNs', 'GANs vs. CNNs: Exploring generative synthesis and discriminative visual recognition.', 'https://techlearning17.blogspot.com/2025/03/%20GANs%20vs.%20CNNs%20The%20Power%20Behind%20AI%20Visual%20Recognition.html'],
  ['Mar 2025', 'Understanding NLP', 'Understanding Natural Language Processing (NLP): Foundations of human-machine communication.', 'https://techlearning17.blogspot.com/2025/03/understanding-natural-language.html'],
  ['Mar 2025', 'Introducing AI', 'Introducing Artificial Intelligence: Core concepts, learning paradigms, and real-world applications.', 'https://techlearning17.blogspot.com/2025/03/introducing-ai-artificial-intelligent.html']
]

const PALETTES = [
  ['#13245e', '#4f72f8'],
  ['#3c1752', '#da5f9c'],
  ['#093644', '#22b3a8'],
  ['#4a1d2e', '#eb8454']
]

function Blog() {
  const [completed, setCompleted] = useState(false)

  return (
    <div className="layout">
      <div className="copy">
        <small>VYAS S / BLOG</small>
        <h1>Writing</h1>
        <p className="blog-lead">
          Articles and engineering notes on multimodal emotion AI, retrieval architectures, and agent workflows.
        </p>
        <div className="stack-hint" aria-live="polite">
          <span className="stack-hint__dot" data-done={completed} aria-hidden="true" />
          <span>{completed ? 'All 7 articles stacked ✓' : 'Scroll the card stack to explore 7 articles ↓'}</span>
        </div>
        <footer>
          <a href="https://techlearning17.blogspot.com/" target="_blank" rel="noopener noreferrer">
            Blogger ↗
          </a>
          <a href="https://medium.com/@vyas.sk17" target="_blank" rel="noopener noreferrer">
            Medium ↗
          </a>
        </footer>
      </div>

      <div className="blog-stack">
        <ScrollStack
          itemDistance={68}
          itemStackDistance={18}
          stackPosition="8%"
          itemScale={0.045}
          baseScale={0.82}
          dimAmount={0.18}
          tiltAmount={4}
          rotationAmount={1.4}
          holdDistance={170}
          smoothScroll
          snap
          onStackComplete={() => setCompleted(true)}
        >
          {posts.map(([date, title, summary, url], i) => {
            const [c0, c1] = PALETTES[i % PALETTES.length]
            return (
              <ScrollStackItem
                key={title}
                itemClassName="blog-card"
                style={{
                  background: `linear-gradient(135deg, ${c0}, ${c1})`,
                  color: '#f8f9ff'
                }}
              >
                <div className="blog-card__top">
                  <small>0{i + 1} / {date.toUpperCase()}</small>
                  <span className="blog-card__tag">Article</span>
                </div>
                <h2>{title}</h2>
                <p>{summary}</p>
                <a className="blog-card__cta" href={url} target="_blank" rel="noopener noreferrer">
                  Read article ↗
                </a>
              </ScrollStackItem>
            )
          })}
        </ScrollStack>
      </div>
    </div>
  )
}

createRoot(document.getElementById('root')).render(
  <>
    <InteractiveBackground />
    <Blog />
  </>
)
