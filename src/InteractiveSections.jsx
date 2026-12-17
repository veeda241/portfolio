import { useMemo, useState } from 'react';
import {
  FaChalkboardUser,
  FaCubes,
  FaDatabase,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaMedium,
  FaNetworkWired,
  FaPenNib,
  FaTerminal,
  FaTrophy,
  FaUsers
} from 'react-icons/fa6';
import {
  LuAudioLines,
  LuBrainCircuit,
  LuChartScatter,
  LuDatabaseZap,
  LuFileSearch,
  LuLayers,
  LuScanEye,
  LuScanText,
  LuSlidersHorizontal,
  LuSparkles,
  LuWorkflow
} from 'react-icons/lu';
import {
  SiDocker,
  SiFastapi,
  SiFlask,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiGithubpages,
  SiGooglegemini,
  SiHuggingface,
  SiJavascript,
  SiKeras,
  SiLangchain,
  SiMediapipe,
  SiMeta,
  SiMongodb,
  SiNodedotjs,
  SiOpencv,
  SiPandas,
  SiPostgresql,
  SiPython,
  SiPytorch,
  SiReact,
  SiRender,
  SiScikitlearn,
  SiSocketdotio,
  SiSupabase,
  SiTensorflow,
  SiTypescript,
  SiVercel,
  SiYolo
} from 'react-icons/si';
import AccordionGallery from './AccordionGallery';
import './InteractiveSections.css';

const trackSpot = e => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
};

const SPECIALIZATIONS = [
  { label: 'AI/ML Engineering', group: 1, icon: LuBrainCircuit },
  { label: 'Generative and Agentic AI', group: 2, icon: LuSparkles },
  { label: 'Computer Vision', group: 3, icon: LuScanEye },
  { label: 'AI Application Development', group: 5, icon: SiReact }
];

const SKILL_GROUPS = [
  {
    code: 'Py',
    icon: SiPython,
    title: 'Programming languages',
    subtitle: 'Core languages for modeling, data pipelines, and web applications',
    items: [
      { name: 'Python', icon: SiPython, tint: '#60a5fa', note: 'Primary language for deep learning, FastAPI inference, and ML research' },
      { name: 'SQL', icon: FaDatabase, tint: '#38bdf8', note: 'Relational querying, analytics, and database workflows' },
      { name: 'JavaScript', icon: SiJavascript, tint: '#facc15', note: 'Interactive web interfaces, canvas visuals, and Node.js services' },
      { name: 'TypeScript', icon: SiTypescript, tint: '#60a5fa', note: 'Type-safe frontend engineering and AI developer workflows' }
    ]
  },
  {
    code: 'ML',
    icon: LuBrainCircuit,
    title: 'Machine Learning & Deep Learning',
    subtitle: 'Classical ML, neural architectures, and leakage-free validation',
    items: [
      { name: 'PyTorch', icon: SiPytorch, tint: '#fb7185', note: 'Multimodal emotion networks and custom training loops', project: 1 },
      { name: 'TensorFlow', icon: SiTensorflow, tint: '#fb923c', note: 'Affective well-being modeling in Nova AI', project: 2 },
      { name: 'Keras', icon: SiKeras, tint: '#f87171', note: 'Rapid neural prototyping and classification heads' },
      { name: 'Scikit-learn', icon: SiScikitlearn, tint: '#fbbf24', note: 'Feature pipelines, baselines, and metric evaluation' },
      { name: 'CatBoost', icon: LuChartScatter, tint: '#fde047', note: 'F1 pit-stop counterfactual race simulator (0.856 MAE)', project: 0 },
      { name: 'Neural networks, CNNs & Vision Transformers', icon: LuBrainCircuit, tint: '#a78bfa', note: 'Hybrid visual and representation architectures', project: 1 },
      { name: 'Feature engineering & fine-tuning', icon: LuSlidersHorizontal, tint: '#67e8f9', note: 'Adapting pretrained transformers and domain features' },
      { name: 'Cross-validation & evaluation', icon: LuChartScatter, tint: '#5eead4', note: 'Grouped CV across unseen tracks, macro-F1, RMSE, and MAE', project: 0 }
    ]
  },
  {
    code: 'AI',
    icon: LuSparkles,
    title: 'Generative AI & LLMs',
    subtitle: 'Agentic orchestration, retrieval grounding, and multimodal models',
    items: [
      { name: 'LangChain', icon: SiLangchain, tint: '#4ade80', note: 'Session synthesis and LLM orchestration chains', project: 2 },
      { name: 'LlamaIndex', icon: LuDatabaseZap, tint: '#c084fc', note: 'Structured document indexing and retrieval pipelines' },
      { name: 'Retrieval-Augmented Generation (RAG)', icon: LuFileSearch, tint: '#67e8f9', note: 'Grounded generation with dense semantic retrieval' },
      { name: 'Agentic AI & multi-agent systems', icon: LuWorkflow, tint: '#818cf8', note: 'Multi-agent risk scoring and stateful workflows', project: 3 },
      { name: 'Prompt engineering', icon: FaTerminal, tint: '#a5b4fc', note: 'Production prompt testing, debugging, and reproducible workflows' },
      { name: 'OpenAI API, Claude & Google Gemini', icon: SiGooglegemini, tint: '#7dd3fc', note: 'Multi-provider reasoning, synthesis, and tool-use integrations', project: 2 },
      { name: 'Hugging Face Transformers', icon: SiHuggingface, tint: '#facc15', note: 'RoBERTa fine-tuning and Gradio model deployments', project: 1 },
      { name: 'Multimodal AI', icon: LuLayers, tint: '#f472b6', note: 'Fusing speech, facial expressions, and text context', project: 2 }
    ]
  },
  {
    code: 'CV',
    icon: LuScanEye,
    title: 'Computer Vision & NLP',
    subtitle: 'Real-time visual perception, audio emotion, and text understanding',
    items: [
      { name: 'YOLOv8', icon: SiYolo, tint: '#60a5fa', note: 'Live unauthorized device and object detection in ExamGuard Pro', project: 3 },
      { name: 'MediaPipe', icon: SiMediapipe, tint: '#2dd4bf', note: 'Real-time face mesh and gaze tracking over webcam feeds', project: 3 },
      { name: 'Facial emotion recognition', icon: SiOpencv, tint: '#818cf8', note: 'Extracting affective signals from session video frames', project: 2 },
      { name: 'Gaze tracking & object detection', icon: LuScanEye, tint: '#67e8f9', note: 'Weighted WebSocket proctoring event streams', project: 3 },
      { name: 'RoBERTa & emotion2vec', icon: SiHuggingface, tint: '#fbbf24', note: '28-label GoEmotions text (0.44 macro-F1) & 92.7% RAVDESS speech', project: 1 },
      { name: 'Speech & sentiment analysis', icon: LuAudioLines, tint: '#f472b6', note: '16 kHz audio processing and tone classification', project: 2 },
      { name: 'OCR', icon: LuScanText, tint: '#38bdf8', note: 'Extracting visible on-screen text for exam review pipelines', project: 3 }
    ]
  },
  {
    code: 'DB',
    icon: FaDatabase,
    title: 'Data Science & Databases',
    subtitle: 'Numerical computing, relational/document stores, and vector search',
    items: [
      { name: 'Pandas & NumPy', icon: SiPandas, tint: '#a5b4fc', note: 'Data cleaning, feature matrices, and simulation analysis' },
      { name: 'PostgreSQL', icon: SiPostgresql, tint: '#60a5fa', note: 'Structured application data and relational queries' },
      { name: 'MongoDB', icon: SiMongodb, tint: '#4ade80', note: 'Flexible document persistence for AI pipelines' },
      { name: 'Supabase', icon: SiSupabase, tint: '#34d399', note: 'Realtime backend storage for ExamGuard Pro', project: 3 },
      { name: 'FAISS', icon: SiMeta, tint: '#60a5fa', note: 'Fast local similarity search over dense embeddings' },
      { name: 'Pinecone', icon: FaNetworkWired, tint: '#38bdf8', note: 'Managed vector indexing for semantic retrieval' },
      { name: 'ChromaDB', icon: FaCubes, tint: '#fb923c', note: 'Lightweight vector store for RAG experimentation' },
      { name: 'MongoDB Vector Search', icon: SiMongodb, tint: '#4ade80', note: 'Hybrid metadata + vector search queries' }
    ]
  },
  {
    code: 'Web',
    icon: SiReact,
    title: 'Full-Stack Development',
    subtitle: 'Interactive AI interfaces and real-time inference backends',
    items: [
      { name: 'React.js', icon: SiReact, tint: '#38bdf8', note: 'Interactive dashboards, Nova AI frontend, and production UI', project: 2 },
      { name: 'React Bits', icon: LuSparkles, tint: '#c084fc', note: 'Interactive motion primitives and UI components' },
      { name: 'FastAPI', icon: SiFastapi, tint: '#2dd4bf', note: 'Low-latency ML inference services for Tessellate AI, Nova & ExamGuard', project: 0 },
      { name: 'Flask', icon: SiFlask, tint: '#cbd5e1', note: 'Lightweight Python API endpoints and prototypes' },
      { name: 'Node.js', icon: SiNodedotjs, tint: '#4ade80', note: 'Backend JavaScript services and tooling' },
      { name: 'REST APIs & WebSockets', icon: SiSocketdotio, tint: '#e2e8f0', note: 'Live streaming proctoring alerts and real-time inference', project: 3 }
    ]
  },
  {
    code: 'Ops',
    icon: SiDocker,
    title: 'DevOps & Deployment',
    subtitle: 'Version control, CI automation, and cloud hosting',
    items: [
      { name: 'Git & GitHub', icon: SiGit, tint: '#fb923c', note: 'Source control, collaborative branching, and open-source workflows' },
      { name: 'GitHub Actions', icon: SiGithubactions, tint: '#60a5fa', note: 'Automated CI checks and deployment pipelines' },
      { name: 'Docker (basic)', icon: SiDocker, tint: '#38bdf8', note: 'Containerizing ML and API environments' },
      { name: 'Vercel', icon: SiVercel, tint: '#f1f5f9', note: 'Frontend web application deployments' },
      { name: 'Render', icon: SiRender, tint: '#a78bfa', note: 'Backend API and ML service hosting' },
      { name: 'GitHub Pages', icon: SiGithubpages, tint: '#93c5fd', note: 'Static portfolio and documentation hosting' }
    ]
  },
  {
    code: 'Lead',
    icon: FaUsers,
    title: 'Leadership & Communication',
    subtitle: 'Community building, technical writing, and hands-on mentorship',
    items: [
      { name: 'Community leadership', icon: FaUsers, tint: '#67e8f9', note: 'Community Lead at CodeHack Pirates; active in GDG Chennai & GDG SJCE' },
      { name: 'Technical blogging', icon: FaPenNib, tint: '#f472b6', note: 'Writing on LangGraph, RAG, Multimodal AI, and Deep Learning on Medium & Blogger' },
      { name: 'Hackathon organization', icon: FaTrophy, tint: '#facc15', note: 'Coordinating student hackathons and builder events' },
      { name: 'Technical workshops', icon: FaChalkboardUser, tint: '#60a5fa', note: 'Leading hands-on AI and developer sessions' },
      { name: 'Open-source contributions', icon: SiGithub, tint: '#e2e8f0', note: 'Sharing public ML projects, model cards, and documentation on GitHub' }
    ]
  }
];

const PROJECT_NAMES = ['Tessellate AI', 'Emotion-aware dialogue', 'Nova AI', 'ExamGuard Pro'];

export function InteractiveSkills({ onOpenCase }) {
  const [groupIdx, setGroupIdx] = useState(1);
  const [chipIdx, setChipIdx] = useState(0);
  const activeGroup = SKILL_GROUPS[groupIdx];
  const activeChip = activeGroup.items[chipIdx] || activeGroup.items[0];
  const GroupIcon = activeGroup.icon;
  const ActiveChipIcon = activeChip.icon;

  const selectGroup = idx => {
    setGroupIdx(idx);
    setChipIdx(0);
  };

  return (
    <div className="skills-wrap">
      <div className="skills-specs" role="group" aria-label="Core specializations">
        {SPECIALIZATIONS.map(spec => {
          const SpecIcon = spec.icon;
          return (
            <button
              key={spec.label}
              type="button"
              className="skills-spec"
              aria-pressed={groupIdx === spec.group}
              onClick={() => selectGroup(spec.group)}
            >
              <SpecIcon className="skills-spec__icon" aria-hidden="true" />
              <span>{spec.label}</span>
            </button>
          );
        })}
      </div>

      <div className="skills-stage">
        <div className="hex">
          {[0, 3, 5].map((start, row) => (
            <div key={start}>
              {SKILL_GROUPS.slice(start, start + (row === 1 ? 2 : 3)).map((grp, j) => {
                const HexIcon = grp.icon;
                return (
                  <button
                    key={grp.code}
                    type="button"
                    className="hex-btn"
                    title={grp.title}
                    aria-pressed={groupIdx === start + j}
                    onClick={() => selectGroup(start + j)}
                  >
                    <HexIcon className="hex-btn__icon" aria-hidden="true" />
                    <span className="hex-btn__code">{grp.code}</span>
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        <div className="ix-spot skills-detail" onPointerMove={trackSpot} aria-live="polite">
          <div className="skills-detail__top">
            <span className="skills-detail__badge" aria-hidden="true">
              <GroupIcon />
            </span>
            <small className="skills-detail__num">0{groupIdx + 1} / 08</small>
          </div>
          <h3>{activeGroup.title}</h3>
          <p className="skills-detail__sub">{activeGroup.subtitle}</p>
          <div className="skills-chips" role="group" aria-label={`${activeGroup.title} tools`}>
            {activeGroup.items.map((item, idx) => {
              const ChipIcon = item.icon;
              return (
                <button
                  key={item.name}
                  type="button"
                  className="skills-chip"
                  style={{ '--chip-tint': item.tint }}
                  aria-pressed={chipIdx === idx}
                  onClick={() => setChipIdx(idx)}
                >
                  <ChipIcon className="skills-chip__icon" aria-hidden="true" />
                  <span>{item.name}</span>
                </button>
              );
            })}
          </div>
          <div className="skills-note">
            <span className="skills-note__lead" style={{ '--chip-tint': activeChip.tint }}>
              <ActiveChipIcon className="skills-note__icon" aria-hidden="true" />
              <span>
                <strong>{activeChip.name}:</strong> {activeChip.note}
              </span>
            </span>
            {activeChip.project !== undefined && onOpenCase && (
              <button
                type="button"
                className="skills-jump"
                onClick={() => onOpenCase(activeChip.project)}
              >
                {PROJECT_NAMES[activeChip.project]} ↗
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

const EXPERIENCE_DATA = [
  {
    period: 'DEC 2025 – PRESENT',
    live: true,
    role: 'React & AI Developer Support Intern · Stackrack Tech India',
    summary:
      'I test prompts, debug language model behavior in production applications and document reproducible workflows.',
    tags: ['Prompt Testing', 'LLM Debugging', 'React', 'Reproducible Workflows'],
    details: [
      'Trace edge-case LLM failure modes in live React applications and craft deterministic prompt fixes.',
      'Build repeatable reproduction test cases to speed up developer handoff and regression checks.'
    ]
  },
  {
    period: 'JUN – JUL 2026',
    live: false,
    role: 'AI Engineer Intern · IQmath Technologies',
    summary:
      'I built and evaluated machine learning and generative AI pipelines, from data processing to deployment on production infrastructure.',
    tags: ['ML Pipelines', 'Generative AI', 'Evaluation', 'Production Infra'],
    details: [
      'Designed end-to-end preprocessing, model training, and quantitative validation stages.',
      'Packaged inference pipelines for reliable deployment on production infrastructure.'
    ]
  },
  {
    period: 'JUN – JUL 2025',
    live: false,
    role: 'Artificial Intelligence Intern · Inspire Softech',
    summary:
      'I chained models for real-time chat and deployed Hugging Face models with Gradio interfaces in Google Colab.',
    tags: ['Hugging Face', 'Gradio', 'Model Chaining', 'Google Colab'],
    details: [
      'Connected multi-step inference chains for low-latency interactive chat prototypes.',
      'Shipped shareable Gradio demos backed by Hugging Face Transformers in Colab.'
    ]
  }
];

export function ExperienceTimeline() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div className="timeline">
      {EXPERIENCE_DATA.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={item.role}
            className="ix-spot timeline-item"
            data-open={isOpen}
            data-live={item.live}
            onPointerMove={trackSpot}
            onClick={() => setOpenIdx(isOpen ? -1 : idx)}
          >
            <span className="timeline-dot" aria-hidden="true" />
            <div className="timeline-head">
              <div>
                <small>{item.period}</small>
                <h3>{item.role}</h3>
              </div>
              <button
                type="button"
                className="timeline-toggle"
                aria-expanded={isOpen}
                aria-label={isOpen ? `Collapse ${item.role}` : `Expand ${item.role}`}
                onClick={e => {
                  e.stopPropagation();
                  setOpenIdx(isOpen ? -1 : idx);
                }}
              >
                +
              </button>
            </div>
            <p className="timeline-summary">{item.summary}</p>
            <div className="timeline-tags">
              {item.tags.map(tag => (
                <span key={tag} className="timeline-tag">
                  {tag}
                </span>
              ))}
            </div>
            <div className="timeline-extra">
              <div>
                <ul>
                  {item.details.map(d => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

const CERT_ITEMS = [
  {
    issuer: 'Google Cloud',
    title: 'Vertex AI Prompt Design',
    category: 'AI & GenAI',
    image: './assets/cert-google-cloud.svg'
  },
  {
    issuer: 'IBM',
    title: 'Deep Learning with TensorFlow',
    category: 'Deep Learning',
    image: './assets/cert-ibm-tf.svg'
  },
  {
    issuer: 'IBM',
    title: 'AI Fundamentals',
    category: 'AI & GenAI',
    image: './assets/cert-ibm-ai.svg'
  },
  {
    issuer: 'MongoDB',
    title: 'AI-Powered Search with Vector Search',
    category: 'Data & Vector',
    image: './assets/cert-mongodb.svg'
  },
  {
    issuer: 'Tata (Forage)',
    title: 'GenAI Data Analytics Simulation',
    category: 'Data & Vector',
    image: './assets/cert-tata.svg'
  },
  {
    issuer: 'Infosys Springboard',
    title: 'Data Science Foundation',
    category: 'Data & Vector',
    image: './assets/cert-infosys.svg'
  },
  {
    issuer: 'Outskill',
    title: 'Generative AI Mastermind',
    category: 'AI & GenAI',
    image: './assets/cert-outskill.svg'
  }
];

const CERT_CATS = ['All', 'AI & GenAI', 'Deep Learning', 'Data & Vector'];

export function CertificationsGrid() {
  const [filter, setFilter] = useState('All');
  const visible = useMemo(
    () => (filter === 'All' ? CERT_ITEMS : CERT_ITEMS.filter(c => c.category === filter)),
    [filter]
  );

  const galleryItems = useMemo(
    () =>
      visible.map(cert => ({
        image: cert.image,
        label: `${cert.issuer} · ${cert.title}`,
        alt: `${cert.title} certification from ${cert.issuer}`
      })),
    [visible]
  );

  return (
    <>
      <div className="cert-filters" role="group" aria-label="Filter certifications">
        {CERT_CATS.map(cat => (
          <button
            key={cat}
            type="button"
            aria-pressed={filter === cat}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="cert-gallery-wrap">
        <AccordionGallery
          key={filter}
          items={galleryItems}
          defaultIndex={filter === 'All' ? 2 : 0}
          accentColor="#9ab3ff"
          overlayColor="#070a18"
          textColor="#f8f9ff"
          height={420}
          gap={10}
          radius={18}
          expandRatio={filter === 'All' ? 0.46 : 0.56}
          trigger="hover"
          grayscale
          tilt={7}
          parallax={0.5}
        />
        <p className="cert-gallery-hint">Hover, tap, or use arrow keys to expand each credential</p>
      </div>
    </>
  );
}

const FOOTER_NAV = [
  ['Home', '#home'],
  ['About', '#about'],
  ['Experience', '#experience'],
  ['Projects', '#projects'],
  ['Skills', '#skills'],
  ['Certifications', '#certifications'],
  ['Education', '#education'],
  ['Community', '#community'],
  ['Blog', './blog/'],
  ['Contact', '#contact']
];

export function ContactHub() {
  const [copied, setCopied] = useState(false);

  const copyHandle = async () => {
    try {
      await navigator.clipboard.writeText('https://linkedin.com/in/vyas-s-veeda');
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <>
      <div className="contact-hub">
        <a
          className="contact-pill contact-pill--primary"
          href="https://linkedin.com/in/vyas-s-veeda"
          target="_blank"
          rel="noopener noreferrer"
        >
          Connect on LinkedIn ↗
        </a>
        <a
          className="contact-pill"
          href="https://github.com/veeda241"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub (@veeda241) ↗
        </a>
        <a
          className="contact-pill"
          href="https://medium.com/@vyas.sk17"
          target="_blank"
          rel="noopener noreferrer"
        >
          Medium ↗
        </a>
        <a className="contact-pill" href="./blog/">
          Blog &amp; Notes ↗
        </a>
        <button type="button" className="contact-pill" onClick={copyHandle}>
          {copied ? '✓ LinkedIn URL copied!' : '⧉ Copy LinkedIn link'}
        </button>
      </div>
      <div className="contact-note" aria-live="polite">
        Open to AI / ML research internships &amp; financial ML collaborations.
      </div>

      <div className="site-footer">
        <div className="site-footer__grid">
          <div className="site-footer__nav" role="navigation" aria-label="Footer navigation">
            {FOOTER_NAV.map(([label, href], idx) => (
              <a key={label} href={href} className={idx === 0 ? 'is-home' : undefined}>
                {label}
              </a>
            ))}
          </div>

          <blockquote className="site-footer__quote">
            “Dream is not that which you see while sleeping, it is something that does not let you sleep.” — APJ Abdul Kalam
          </blockquote>

          <div className="site-footer__contact">
            <h3>Contact</h3>
            <a href="https://www.linkedin.com/in/vyas-s-veeda/" target="_blank" rel="noopener noreferrer">
              <span>Vyas Senthilkumar</span>
              <FaLinkedin size={16} aria-hidden="true" />
            </a>
            <a href="https://github.com/veeda241" target="_blank" rel="noopener noreferrer">
              <span>github.com/veeda241</span>
              <FaGithub size={16} aria-hidden="true" />
            </a>
            <a href="https://medium.com/@vyas.sk17" target="_blank" rel="noopener noreferrer">
              <span>medium.com/@vyas.sk17</span>
              <FaMedium size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>
            Designed by <strong>Vyas Senthilkumar</strong>
          </p>
          <div className="site-footer__icons">
            <a
              href="https://github.com/veeda241"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub size={22} />
            </a>
            <a
              href="https://www.linkedin.com/in/vyas-s-veeda/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={22} />
            </a>
            <a
              href="https://www.instagram.com/veeda_241/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <FaInstagram size={22} />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
