import { NavLink, Route, Routes, useNavigate } from 'react-router-dom'
import {
  ArrowRight, Bell, ChevronDown, CircleHelp, Instagram, LayoutDashboard,
  MousePointer2, Play, Plus, Settings, Sparkles, Users, Workflow, Zap,
} from 'lucide-react'
import { Background, Controls, ReactFlow } from '@xyflow/react'

const workflowNodes = [
  { id: '1', position: { x: 55, y: 150 }, data: { label: 'Instagram comment' }, type: 'input' },
  { id: '2', position: { x: 290, y: 150 }, data: { label: 'Intent: Pricing?' } },
  { id: '3', position: { x: 525, y: 70 }, data: { label: 'Send pricing DM' } },
  { id: '4', position: { x: 525, y: 230 }, data: { label: 'Ask a qualifying question' } },
]

const workflowEdges = [
  { id: 'e1-2', source: '1', target: '2', animated: true },
  { id: 'e2-3', source: '2', target: '3', label: 'Yes' },
  { id: 'e2-4', source: '2', target: '4', label: 'Other' },
]

function Navbar() {
  const navigate = useNavigate()
  return (
    <header className="nav-wrap">
      <nav className="floating-nav">
        <button className="brand" onClick={() => navigate('/')}><span className="brand-mark">n</span> nx</button>
        <div className="nav-links">
          <a href="#features">Product</a>
          <a href="#how">How it works</a>
          <a href="#pricing">Pricing</a>
        </div>
        <div className="nav-actions">
          <button className="text-button" onClick={() => navigate('/dashboard')}>Sign in</button>
          <button className="primary-button small" onClick={() => navigate('/dashboard')}>Start free <ArrowRight size={15}/></button>
        </div>
      </nav>
    </header>
  )
}

function Landing() {
  const navigate = useNavigate()
  return (
    <main>
      <Navbar />
      <section className="hero">
        <div className="eyebrow"><Sparkles size={14}/> AI-powered Instagram growth</div>
        <h1>Turn every comment<br/>into a <span>qualified lead.</span></h1>
        <p>Anvaya listens to your Instagram, replies in your brand voice, and moves high-intent buyers directly into your DMs.</p>
        <div className="hero-actions">
          <button className="primary-button" onClick={() => navigate('/dashboard')}>Build your first flow <ArrowRight size={17}/></button>
          <button className="secondary-button"><Play size={16} fill="currentColor"/> Watch 90-sec demo</button>
        </div>
        <div className="proof-row">
          <div className="avatars"><span>AK</span><span>RM</span><span>JS</span></div>
          <div><strong>2,400+ creators</strong><small>automating more conversations</small></div>
        </div>
      </section>

      <section className="preview-shell" id="features">
        <div className="preview-topbar">
          <div className="preview-brand"><span className="brand-mark">n</span> nx studio</div>
          <div className="preview-status"><span/> Live workflow</div>
        </div>
        <div className="preview-body">
          <aside className="preview-sidebar">
            <button className="active"><Workflow size={18}/></button>
            <button><Users size={18}/></button>
            <button><MousePointer2 size={18}/></button>
          </aside>
          <div className="preview-canvas">
            <ReactFlow nodes={workflowNodes} edges={workflowEdges} fitView fitViewOptions={{ padding: 0.35 }} nodesDraggable={false} nodesConnectable={false}>
              <Background color="#dbe4f0" gap={18}/>
              <Controls showInteractive={false}/>
            </ReactFlow>
          </div>
          <aside className="preview-panel">
            <div className="panel-heading"><span>AI Agent</span><Settings size={16}/></div>
            <label>Persona</label>
            <div className="select-like">Friendly sales expert <ChevronDown size={15}/></div>
            <label>Instructions</label>
            <textarea readOnly value="Reply warmly. Share the price when asked and collect the customer's preferred time."/>
            <button className="test-button"><Play size={14} fill="currentColor"/> Test conversation</button>
          </aside>
        </div>
      </section>
    </main>
  )
}

function AppShell() {
  return (
    <div className="app-shell">
      <aside className="app-sidebar">
        <button className="brand app-brand"><span className="brand-mark">n</span></button>
        <nav>
          <NavLink to="/dashboard" end><LayoutDashboard size={19}/><span>Overview</span></NavLink>
          <NavLink to="/flows"><Workflow size={19}/><span>Flows</span></NavLink>
          <NavLink to="/contacts"><Users size={19}/><span>Contacts</span></NavLink>
          <NavLink to="/integrations"><Zap size={19}/><span>Integrations</span></NavLink>
        </nav>
        <button className="profile"><span>AS</span><div><strong>Ananya Studio</strong><small>Growth plan</small></div></button>
      </aside>
      <Routes>
        <Route path="/dashboard" element={<Dashboard/>}/>
        <Route path="/flows" element={<FlowStudio/>}/>
        <Route path="/contacts" element={<Placeholder title="Contacts" icon={<Users/>}/>}/>
        <Route path="/integrations" element={<Placeholder title="Integrations" icon={<Zap/>}/>}/>
      </Routes>
    </div>
  )
}

function Dashboard() {
  return (
    <main className="dashboard">
      <header className="app-header">
        <div><small>Tuesday, 17 December</small><h1>Good morning, Ananya</h1></div>
        <div className="header-actions"><button className="icon-button"><CircleHelp size={18}/></button><button className="icon-button"><Bell size={18}/></button><button className="primary-button small"><Plus size={16}/> New flow</button></div>
      </header>
      <section className="metrics">
        <Metric label="Comments handled" value="1,284" change="+18.4%" icon={<Instagram/>}/>
        <Metric label="Leads qualified" value="386" change="+12.1%" icon={<Users/>}/>
        <Metric label="DMs sent" value="742" change="+24.6%" icon={<ArrowRight/>}/>
        <Metric label="Revenue influenced" value="₹2.8L" change="+9.8%" icon={<Zap/>}/>
      </section>
      <section className="dashboard-grid">
        <article className="card chart-card">
          <div className="card-heading"><div><small>Performance</small><h3>Conversation volume</h3></div><button>Last 30 days <ChevronDown size={14}/></button></div>
          <div className="chart"><div className="chart-bars">{[42,58,48,72,62,88,76,92,68,84,96,78].map((height, i) => <span key={i} style={{height: `${height}%`}}/> )}</div></div>
        </article>
        <article className="card flow-card">
          <div className="card-heading"><div><small>Top flow</small><h3>Launch week campaign</h3></div><span className="live-pill">Live</span></div>
          <div className="flow-stat"><strong>94%</strong><span>response rate</span></div>
          <div className="flow-progress"><span/></div>
          <button className="text-link">Open flow <ArrowRight size={15}/></button>
        </article>
      </section>
    </main>
  )
}

function Metric({label, value, change, icon}: {label:string; value:string; change:string; icon:React.ReactNode}) {
  return <article className="metric-card"><div className="metric-icon">{icon}</div><small>{label}</small><div className="metric-value"><strong>{value}</strong><span>{change}</span></div></article>
}

function FlowStudio() {
  return (
    <main className="studio">
      <header className="studio-header"><div><button className="back-button">←</button><div><small>Automation</small><h1>Launch week campaign</h1></div></div><div><button className="secondary-button compact">Test</button><button className="primary-button small">Publish</button></div></header>
      <div className="studio-canvas">
        <ReactFlow nodes={workflowNodes} edges={workflowEdges} fitView fitViewOptions={{ padding: 0.25 }}>
          <Background color="#dbe4f0" gap={20}/>
          <Controls/>
        </ReactFlow>
      </div>
    </main>
  )
}

function Placeholder({title, icon}: {title:string; icon:React.ReactNode}) {
  return <main className="dashboard"><header className="app-header"><div><small>Workspace</small><h1>{title}</h1></div></header><section className="empty-state"><div>{icon}</div><h2>{title} are ready to connect</h2><p>This workspace surface is included and ready for tenant data.</p></section></main>
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing/>}/>
      <Route path="/*" element={<AppShell/>}/>
    </Routes>
  )
}
