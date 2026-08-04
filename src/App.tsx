import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, BookOpen, Boxes, ChevronDown, CircleHelp, Coins, FastForward, FileText, Gauge, Leaf, Pause, Play, RotateCcw, Scale, Settings2, SkipForward, Sparkles, Sprout, Wheat } from 'lucide-react'

type Branch = 'produce' | 'consume'
const phases = [
  { season: 'AUTUMN · YEAR 1', title: 'The harvest', detail: 'Alice gathers 100 food units from the field.', alice: 100, bob: 0, note: 0 },
  { season: 'EARLY WINTER', title: 'Reserve what sustains', detail: '50 food is protected for winter and 20 seed for spring.', alice: 100, bob: 0, note: 0 },
  { season: 'MIDWINTER', title: 'Present goods for a promise', detail: 'Alice lends 20 food. Bob promises 22 after harvest.', alice: 80, bob: 20, note: 22 },
  { season: 'SPRING · YEAR 2', title: 'The productive choice', detail: 'Bob uses present sustenance to plant, work, and produce.', alice: 30, bob: 6, note: 22 },
  { season: 'AUTUMN · YEAR 2', title: 'Production makes redemption possible', detail: 'A new harvest exists. The promise can now be fulfilled.', alice: 30, bob: 36, note: 22 },
  { season: 'SETTLEMENT', title: 'The note is redeemed', detail: '22 real food units return to Alice; Bob keeps the surplus.', alice: 52, bob: 14, note: 0 },
]

function App() {
  const [branch, setBranch] = useState<Branch>('produce')
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [speed, setSpeed] = useState(1)
  const [inspector, setInspector] = useState(false)
  const data = useMemo(() => {
    if (branch === 'produce') return phases
    return phases.map((p, i) => i < 3 ? p : i === 3 ? {...p, title:'The consumptive choice', detail:'Bob consumes the borrowed food and plants nothing.', bob:0} : i === 4 ? {...p, title:'No harvest appears', detail:'Time passes, but a claim on production is not production.', bob:0} : {...p, title:'The note defaults', detail:'Alice’s claim remains, but Bob has no goods with which to redeem it.', alice:30,bob:0,note:22})
  }, [branch])
  const current = data[step]

  useEffect(() => {
    if (!playing) return
    const id = window.setInterval(() => setStep(s => {
      if (s >= data.length - 1) { setPlaying(false); return s }
      return s + 1
    }), 1800 / speed)
    return () => clearInterval(id)
  }, [playing, speed, data.length])

  const changeBranch = (b: Branch) => { setBranch(b); setStep(2); setPlaying(false) }

  return <main>
    <header>
      <a className="brand" href="#"><span className="brand-mark"><Wheat size={19}/></span><span>FIRST PRINCIPLES</span><small>Economic simulations</small></a>
      <nav><button className="nav-active"><Sparkles size={15}/> Simulation</button><button onClick={()=>setInspector(!inspector)}><BookOpen size={15}/> Guide</button></nav>
      <div className="header-actions"><button className="icon-btn" aria-label="Help"><CircleHelp size={18}/></button><button className="scenario-btn">Agriculture & credit <ChevronDown size={15}/></button></div>
    </header>

    <section className="intro">
      <div><div className="eyebrow"><span/> GUIDED EXPERIMENT · 01</div><h1>What makes a promise <em>valuable?</em></h1><p>Follow one harvest through saving, credit, and production. Every unit is accounted for.</p></div>
      <div className="principle"><Scale size={18}/><div><small>PRINCIPLE IN FOCUS</small><strong>A claim is not the thing it claims.</strong></div></div>
    </section>

    <section className="stage-card">
      <div className="stage-top">
        <div><span className="live-dot"/> <small>{current.season}</small><h2>{current.title}</h2><p>{current.detail}</p></div>
        <button className="inspect" onClick={()=>setInspector(!inspector)}><Settings2 size={16}/> Inspect assumptions</button>
      </div>

      <div className="world">
        <div className="sun"/><div className="cloud cloud-one"/><div className="cloud cloud-two"/>
        <div className="hills"/><div className="field-lines"/>
        <div className="actor alice"><div className="avatar"><span>AL</span></div><div className="actor-label"><small>PRODUCER</small><strong>Alice</strong></div></div>
        <div className="barn"><div className="barn-roof"/><div className="barn-body"><div className="barn-door">×</div></div></div>
        <div className="resource alice-food"><div className="crate"><Wheat size={20}/></div><span><b>{current.alice}</b> food</span></div>
        <div className="transfer-line"><div className={step===2?'moving-token':''}><Boxes size={16}/></div><span>{step < 2 ? 'Surplus available' : '20 food transferred'}</span><ArrowRight size={17}/></div>
        <div className="note"><FileText size={19}/><div><small>PROMISSORY NOTE</small><b>{current.note || 'REDEEMED'}</b>{current.note ? ' food due' : ''}</div></div>
        <div className="actor bob"><div className="avatar bob-face"><span>BO</span></div><div className="actor-label"><small>BORROWER</small><strong>Bob</strong></div></div>
        <div className="resource bob-food"><div className="crate green"><Sprout size={20}/></div><span><b>{current.bob}</b> food</span></div>
        <div className={`plot ${branch==='consume' && step>2?'empty':''}`}><div className="sprouts">{Array.from({length: step>3 && branch==='produce'?8:step>2&&branch==='produce'?4:0}).map((_,i)=><Sprout key={i} size={19}/>)}</div><small>{branch==='consume'&&step>2?'UNPLANTED FIELD':'FUTURE HARVEST'}</small></div>
        <div className="world-caption"><Leaf size={16}/> Goods move. Claims record. Production creates.</div>
      </div>

      <div className="branch-row"><div><small>BOB’S DECISION</small><strong>What does he do with the borrowed value?</strong></div><div className="segmented"><button className={branch==='produce'?'selected':''} onClick={()=>changeBranch('produce')}><Sprout size={16}/> Plant & produce</button><button className={branch==='consume'?'selected danger':''} onClick={()=>changeBranch('consume')}><Coins size={16}/> Consume it</button></div></div>
    </section>

    <section className="playback">
      <div className="controls"><button onClick={()=>{setStep(0);setPlaying(false)}} aria-label="Restart"><RotateCcw size={17}/></button><button className="play" onClick={()=>setPlaying(!playing)} aria-label={playing?'Pause':'Play'}>{playing?<Pause size={20}/>:<Play size={20} fill="currentColor"/>}</button><button onClick={()=>setStep(s=>Math.min(s+1,data.length-1))} aria-label="Next step"><SkipForward size={18}/></button></div>
      <div className="timeline"><div className="timeline-track"><div className="timeline-fill" style={{width:`${step/(data.length-1)*100}%`}}/>{data.map((p,i)=><button key={p.season} className={i<=step?'passed':''} onClick={()=>{setStep(i);setPlaying(false)}} aria-label={`Go to ${p.title}`}><span/></button>)}</div><div className="timeline-labels"><span>Harvest</span><span>Winter</span><span>Credit</span><span>Spring</span><span>Harvest</span><span>Settle</span></div></div>
      <button className="speed" onClick={()=>setSpeed(s=>s===2?.5:s+.5)}><Gauge size={16}/>{speed}× <FastForward size={13}/></button>
    </section>

    <section className="ledger">
      <div className="ledger-title"><small>LIVE LEDGER</small><h3>Nothing hidden. Nothing appears from nowhere.</h3></div>
      <Metric icon={<Wheat/>} label="Alice · food" value={current.alice} note={step>2?'-50 winter reserve included':'total inventory'} />
      <Metric icon={<Sprout/>} label="Bob · food" value={current.bob} note={branch==='produce'?'available or produced':'consumed'} />
      <Metric icon={<FileText/>} label="Outstanding claim" value={current.note} note={current.note?'due at settlement':'obligation fulfilled'} suffix=" food" />
      <div className={`status ${branch==='consume'&&step===5?'bad':''}`}><span>{branch==='consume'&&step===5?'!':'✓'}</span><div><small>SYSTEM STATUS</small><strong>{branch==='consume'&&step===5?'Unsupported claim':'Resources conserved'}</strong></div></div>
    </section>

    {inspector && <aside className="drawer"><button onClick={()=>setInspector(false)}>×</button><div className="eyebrow"><span/> SCENARIO RULES</div><h2>Assumptions</h2><p>These rules drive the animation. The story never invents resources behind the scenes.</p><ul><li><b>100</b> food harvested by Alice</li><li><b>50</b> reserved for winter</li><li><b>20</b> retained as seed</li><li><b>20 → 22</b> food credit agreement</li><li>Repayment requires existing goods</li></ul></aside>}
  </main>
}

function Metric({icon,label,value,note,suffix=' units'}:{icon:React.ReactNode,label:string,value:number,note:string,suffix?:string}) { return <div className="metric"><div className="metric-icon">{icon}</div><div><small>{label}</small><strong>{value}<i>{suffix}</i></strong><span>{note}</span></div></div> }

export default App
