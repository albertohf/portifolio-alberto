import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { copy, type Locale } from './content'

const SCENE_MS = 20800
const delay = (s: number): CSSProperties => ({ animationDelay: `${s}s` })

function PageScene({ t }: { t: (typeof copy)[Locale]['build'] }) {
  return <>
    <g className="assemble-part assembly-frame"><rect className="canvas-paper" x="24" y="20" width="552" height="372" rx="9" /><path className="diagram-rule" d="M24 53h552" /><circle className="browser-dot" cx="42" cy="37" r="3" /><circle className="browser-dot" cx="53" cy="37" r="3" /><circle className="browser-dot" cx="64" cy="37" r="3" /><rect className="address-bar" x="200" y="30" width="200" height="13" rx="3" /><text className="address-text" x="300" y="39" textAnchor="middle">albertofernandes / studio</text></g>
    <g className="assemble-part assembly-header"><text className="mini-logo" x="48" y="88">af.</text><text className="mini-nav" x="333" y="83">{t.pageNav[0]}</text><text className="mini-nav" x="420" y="83">{t.pageNav[1]}</text><text className="mini-nav" x="494" y="83">{t.pageNav[2]}</text><path className="diagram-rule" d="M48 104h504" /></g>
    <g className="assemble-part assembly-content"><text className="mini-heading" x="48" y="153">{t.pageTitle[0]}</text><text className="mini-heading mini-emphasis" x="48" y="189">{t.pageTitle[1]}</text><text className="mini-body" x="48" y="218">{t.pageText}</text><rect className="mini-button" x="48" y="237" width="145" height="33" rx="2" /><text className="mini-button-label" x="61" y="258">{t.pageCta}</text><path className="mini-button-arrow" d="m169 260 9-9m-9 0h9v9" /></g>
    <g className="assemble-part assembly-art"><rect className="art-surface" x="356" y="125" width="196" height="151" rx="2" /><path className="art-line" d="M376 253V148h106v105zm22 0v-83h84m-61 83v-61h61m-39 61v-39h39" /><circle className="art-circle" cx="504" cy="164" r="22" /><path className="art-arc" d="M462 253a42 42 0 0 1 84 0" /></g>
    <g className="assemble-part assembly-components"><path className="diagram-rule" d="M48 298h504" />{t.cards.map((card, index) => <g key={card} transform={`translate(${48 + index * 174} 317)`}><rect className="component-tile" width="156" height="49" rx="2" /><path className="tile-symbol" d="M12 15h12m-6-6v12" /><text className="mini-card-text" x="12" y="37">{card}</text></g>)}</g>
    <g className="assemble-part assembly-published"><rect className="published-surface" x="345" y="377" width="223" height="34" rx="17" /><circle className="published-dot" cx="363" cy="394" r="4" /><text className="published-text" x="376" y="398">{t.ready}</text><path className="published-check" d="m544 394 4 4 7-8" /></g>
  </>
}

const clouds = [[70, .3], [400, .9], [210, 1.5], [490, 2.1], [120, 2.7]]
const bars = [40, 62, 50, 88, 104, 128, 150]
function RocketScene({ r }: { r: (typeof copy)[Locale]['build']['scenes']['rocket'] }) {
  return <>
    <clipPath id="sky-clip"><rect x="24" y="20" width="552" height="372" rx="9" /></clipPath>
    <rect className="sky" x="24" y="20" width="552" height="372" rx="9" />
    <g clipPath="url(#sky-clip)">
      {[[90, 70], [520, 60], [300, 40], [560, 200], [40, 180], [180, 120]].map(([x, y], i) => <circle key={i} className="star" cx={x} cy={y} r="1.6" style={delay(i * .4)} />)}
      {clouds.map(([x, d], i) => <g key={i} transform={`translate(${x} 0)`}><g className="cloud" style={delay(d)}><ellipse rx="44" ry="14" /><ellipse cx="-16" cy="-9" rx="22" ry="15" /><ellipse cx="18" cy="-13" rx="24" ry="17" /></g></g>)}
      <g className="rocket"><g className="flame-wrap"><path className="flame" d="M-8 30Q0 78 8 30Z" /></g><path className="rocket-fin" d="M-14 10-30 38-14 30ZM14 10 30 38 14 30Z" /><path className="rocket-body" d="M0-48C17-30 19 0 15 30H-15C-19 0-17-30 0-48Z" /><circle className="rocket-window" cy="-12" r="7" /></g>
    </g>
    <g className="dash-part" style={delay(3.6)}><rect className="canvas-paper" x="48" y="44" width="504" height="330" rx="7" /><text className="mini-logo" x="72" y="82">af.</text><text className="mini-body" x="520" y="78" textAnchor="end">{r.title}</text><path className="diagram-rule" d="M72 96h456" /></g>
    {r.kpis.map(([label, value], i) => <g key={label} className="dash-part" style={delay(4.4 + i * .4)}><rect className="component-tile" x={72 + i * 154} y="110" width="144" height="62" rx="3" /><text className="mini-body" x={86 + i * 154} y="132">{label}</text><text className="kpi-value" x={86 + i * 154} y="160">{value}</text></g>)}
    <path className="diagram-rule dash-part" style={delay(5.6)} d="M72 350h262" />
    {bars.map((h, i) => <rect key={i} className="bar" x={80 + i * 36} y={350 - h} width="22" height={h} rx="2" style={delay(5.8 + i * .15)} />)}
    <g className="dash-part" style={delay(6.4)}><circle className="ring-track" cx="448" cy="272" r="48" /><circle className="ring" cx="448" cy="272" r="48" transform="rotate(-90 448 272)" style={delay(6.6)} /><text className="kpi-value" x="448" y="279" textAnchor="middle">87%</text><text className="mini-body" x="448" y="344" textAnchor="middle">{r.ring}</text></g>
    <g className="assemble-part dash-ready" style={delay(8.4)}><rect className="published-surface" x="345" y="377" width="223" height="34" rx="17" /><circle className="published-dot" cx="363" cy="394" r="4" /><text className="published-text" x="376" y="398">{r.ready}</text><path className="published-check" d="m544 394 4 4 7-8" /></g>
  </>
}

const flowPos = [[90, 260], [225, 170], [360, 280], [495, 190]]
const flowWire = (i: number) => {
  const [x1, y1] = flowPos[i], [x2, y2] = flowPos[i + 1]
  return `M${x1 + 42} ${y1}C${x1 + 80} ${y1} ${x2 - 80} ${y2} ${x2 - 42} ${y2}`
}
function FlowScene({ f }: { f: (typeof copy)[Locale]['build']['scenes']['flow'] }) {
  return <>
    <rect className="canvas-paper" x="24" y="20" width="552" height="372" rx="9" />
    <text className="mini-heading flow-title" x="48" y="82">{f.title}</text>
    {[0, 1, 2].map(i => <g key={i}>
      <path className="flow-wire" pathLength="1" d={flowWire(i)} style={delay(1 + i * 1.3)} />
      <circle className="flow-pulse" r="4.5" opacity="0"><animateMotion path={flowWire(i)} dur="2.2s" begin={`${5.5 + i * .7}s`} repeatCount="indefinite" /><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.12;.88;1" dur="2.2s" begin={`${5.5 + i * .7}s`} repeatCount="indefinite" /></circle>
    </g>)}
    {f.nodes.map((label, i) => <g key={label} transform={`translate(${flowPos[i][0] - 42} ${flowPos[i][1] - 23})`}><g className="flow-node" style={delay(i * 1.3)}><rect className="component-tile flow-box" width="84" height="46" rx="4" /><circle className="flow-index" cx="14" cy="14" r="5" /><text className="mini-card-text" x="42" y="33" textAnchor="middle">{label}</text></g></g>)}
    <g className="assemble-part flow-ready" style={delay(5)}><rect className="published-surface" x="345" y="377" width="223" height="34" rx="17" /><circle className="published-dot" cx="363" cy="394" r="4" /><text className="published-text" x="376" y="398">{f.ready}</text><path className="published-check" d="m544 394 4 4 7-8" /></g>
  </>
}

export default function PageAssembly({ locale, scene, setScene }: { locale: Locale, scene: number, setScene: (s: number | ((s: number) => number)) => void }) {
  const [replay, setReplay] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [canAnimate, setCanAnimate] = useState(() => !document.hidden && !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const figureRef = useRef<HTMLElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const remaining = useRef(SCENE_MS)
  const running = playing && canAnimate
  const t = copy[locale].build
  const { names, rocket, flow } = t.scenes
  const meta = [t, rocket, flow][scene]
  const steps = scene === 0 ? t.steps : scene === 1 ? rocket.steps : flow.nodes
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let inView = false
    function syncPlayback() {
      setCanAnimate(inView && !document.hidden && !motion.matches)
    }
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      syncPlayback()
    })
    if (figureRef.current) observer.observe(figureRef.current)
    document.addEventListener('visibilitychange', syncPlayback)
    motion.addEventListener('change', syncPlayback)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', syncPlayback)
      motion.removeEventListener('change', syncPlayback)
    }
  }, [])
  useEffect(() => {
    remaining.current = SCENE_MS
  }, [scene, replay])
  useEffect(() => {
    if (!running) return
    const started = performance.now()
    const id = setTimeout(() => setScene(s => (s + 1) % 3), remaining.current)
    return () => {
      clearTimeout(id)
      remaining.current = Math.max(0, remaining.current - (performance.now() - started))
    }
  }, [scene, replay, running, setScene])
  useEffect(() => {
    const svg = svgRef.current
    if (running) svg?.unpauseAnimations()
    else svg?.pauseAnimations()
  }, [running, scene, replay])
  return <figure ref={figureRef} className="page-assembly" data-motion-mode="loop" data-paused={!running}>
    <figcaption><span>{t.title}</span><span className="visual-symbol" aria-hidden="true">af.</span></figcaption>
    <svg ref={svgRef} key={`${scene}-${replay}`} className="assembly-canvas" role="img" aria-labelledby="assembly-title assembly-desc" viewBox="0 0 600 430">
      <title id="assembly-title">{meta.accessible}</title><desc id="assembly-desc">{meta.description}</desc>
      {scene === 0 ? <PageScene t={t} /> : scene === 1 ? <RocketScene r={rocket} /> : <FlowScene f={flow} />}
    </svg>
    <ol className="assembly-steps" aria-label={meta.accessible}>{steps.map(step => <li key={step}><span className="step-dot" />{step}</li>)}</ol>
    <div className="assembly-footer">
      <div className="scene-tabs" role="group" aria-label={t.scenes.label}>{names.map((name, i) => <button key={name} type="button" aria-pressed={scene === i} onClick={() => { setScene(i); setReplay(v => v + 1) }}>{name}</button>)}</div>
      <span>{t.example}</span>
      <button className="playback-toggle" type="button" aria-pressed={!playing} onClick={() => setPlaying(value => !value)}>{playing ? t.pause : t.play}</button>
      <button className="replay-animation" type="button" onClick={() => setReplay(value => value + 1)}><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M4 10a8 8 0 1 1 1 8M4 4v6h6" /></svg>{t.replay}</button>
    </div>
  </figure>
}

