import { useState } from 'react'
import { copy, experienceCopy, type Locale } from './content'

const whatsapp = 'https://wa.me/34664528599'
function Direction() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14" /></svg>
}
function Check() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="m5 12 4 4L19 6" /></svg>
}

export function WorkingProcess({ locale }: { locale: Locale }) {
  const [step, setStep] = useState(0)
  const t = experienceCopy[locale]
  const active = t.process[step]
  return <div className="working-process">
    <div className="process-navigation"><h3>{t.processTitle[0]}<br /><em>{t.processTitle[1]}</em></h3><p>{t.processHint}</p><div className="process-buttons" role="group" aria-label={t.processHint}>{t.process.map((item, index) => <button type="button" key={item.name} aria-pressed={step === index} aria-controls="process-detail" onClick={() => setStep(index)}><span className="process-step">0{index + 1}</span><span>{item.name}</span><Direction /></button>)}</div></div>
    <div className="process-detail" id="process-detail" aria-live="polite"><div key={step} className="process-detail-content"><div className="process-progress" aria-hidden="true">{t.process.map((item, index) => <span key={item.name} data-complete={index <= step} />)}</div><span className="process-stage" aria-hidden="true">0{step + 1}</span><h4>{active.title}</h4><p>{active.text}</p><ul>{active.items.map(item => <li key={item}><Check />{item}</li>)}</ul><div className="process-result"><span className="status-dot" />{active.result}</div></div></div>
  </div>
}

function ServiceVisual({ index, locale }: { index: number; locale: Locale }) {
  const t = experienceCopy[locale]
  const preview = t.previews[index]
  return <div className={`service-visual service-visual-${index}`} key={index}>
    <div className="visual-caption"><span>{t.demo}</span><span className="visual-corner" aria-hidden="true">af.</span></div>
    {index === 1 ? <div className="conversation-demo"><div className="conversation-question">{preview.input}</div><div className="conversation-answer"><span className="assistant-symbol" aria-hidden="true">af.</span><p>{preview.output}</p></div></div>
    : index === 2 ? <div className="mini-site-demo" aria-hidden="true"><div className="mini-site-nav"><b>af.</b><span /><span /><span /></div><div className="mini-site-content"><div><span className="mini-site-line" /><span className="mini-site-line short" /><span className="mini-site-copy" /><span className="mini-site-cta" /></div><div className="mini-site-shape"><span /><span /><span /></div></div><div className="mini-site-bottom"><span /><span /><span /></div></div>
    : index === 3 ? <div className="pipeline-demo">{preview.nodes.map((node, i) => <div className="pipeline-lane" key={node}><span>{node}</span><div className="pipeline-ticket" style={{ animationDelay: `${i * 90}ms` }}><span className="ticket-line" /><span className="ticket-line short" /><span className="ticket-dot" /></div></div>)}</div>
    : index === 5 ? <div className="security-demo"><svg viewBox="0 0 160 150" aria-hidden="true"><path className="shield-outer" d="M80 12 134 32v39c0 33-28 54-54 67-26-13-54-34-54-67V32Z" /><path className="shield-inner" d="M80 31 116 45v26c0 23-18 40-36 50-18-10-36-27-36-50V45Z" /><path className="shield-check" pathLength="1" d="m61 73 13 13 28-30" /></svg><div>{preview.nodes.map(node => <span key={node}><Check />{node}</span>)}</div></div>
    : index === 4 ? <div className="search-demo"><div className="search-field"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="10" cy="10" r="6" /><path d="m15 15 5 5" /></svg>{copy[locale].services[index].title}</div><div className="search-result"><span>www.a-sua-empresa.example</span><strong>{preview.output}</strong><div /><div className="short" /></div></div>
    : index >= 6 ? <div className="video-demo"><div className="video-stage" aria-hidden="true">{index === 6 ? <svg viewBox="0 0 300 110"><path className="motion-curve" pathLength="1" d="M14 88C70 88 90 24 150 24S230 88 286 88" /><g className="motion-key" style={{ animationDelay: '300ms' }}><rect x="5" y="79" width="18" height="18" transform="rotate(45 14 88)" /><circle cx="14" cy="88" r="5" /></g><g className="motion-key" style={{ animationDelay: '500ms' }}><rect x="141" y="15" width="18" height="18" transform="rotate(45 150 24)" /><rect x="144" y="18" width="12" height="12" /></g><g className="motion-key" style={{ animationDelay: '700ms' }}><rect x="277" y="79" width="18" height="18" transform="rotate(45 286 88)" /><path d="M286 82 292 93H280Z" /></g></svg>
      : index === 7 ? <div className="edit-timeline">{[[3, 2, 4], [2, 4, 3]].map((track, row) => <div className="edit-track" key={row}>{track.map((size, i) => <span className="edit-clip" key={i} style={{ flex: size, animationDelay: `${(row * 3 + i) * 80}ms` }} />)}</div>)}<span className="edit-cut" /></div>
      : <div className="product-frame"><span className="product-block" /><div className="product-copy"><span className="mini-site-line" /><span className="mini-site-line short" /><span className="mini-site-copy" /></div><span className="product-play"><svg viewBox="0 0 24 24"><path d="M9 6.5v11l9-5.5Z" /></svg></span></div>}</div>
      <div className="video-flow"><span>{preview.input}</span><span aria-hidden="true">→</span><span>{preview.output}</span></div></div>
    : <div className="automation-demo">{preview.nodes.map((node, i) => <div className="automation-node" key={node} style={{ animationDelay: `${i * 120}ms` }}><span className="automation-port" /><span>{node}</span><Check /></div>)}</div>}
    <div className="visual-outcome"><span className="status-dot" />{preview.title}</div>
  </div>
}

export function ServiceExplorer({ locale }: { locale: Locale }) {
  const [selected, setSelected] = useState(0)
  const t = copy[locale]
  const x = experienceCopy[locale]
  return <div className="service-explorer"><div className="service-selection"><p className="explorer-hint">{x.explore}</p><div role="group" aria-label={t.areas}>{t.services.map((service, index) => <button key={service.title} type="button" aria-pressed={selected === index} aria-controls={`service-detail-${index}`} onClick={() => setSelected(index)}><span>{service.title}</span><Direction /></button>)}</div></div><div className="service-stage">{t.services.map((service, index) => <article id={`service-detail-${index}`} key={service.title} className="service-detail" hidden={selected !== index}><ServiceVisual index={index} locale={locale} /><div className="service-detail-copy"><h3>{service.title}</h3><p>{service.text}</p><ul className="scope-list" aria-label={t.areas}>{service.tags.map(tag => <li key={tag}><Check />{tag}</li>)}</ul>{index >= 6 && (service.media?.kind === 'video' ? <video className="video-media" controls preload="none" playsInline poster={service.media.poster} src={service.media.src} aria-label={service.media.alt} />
          : service.media ? <img className="video-media" loading="lazy" src={service.media.src} width={service.media.width} height={service.media.height} alt={service.media.alt} />
          : <div className="video-slot"><strong>{x.videoSoon}</strong><p>{x.videoSoonText}</p></div>)}<a className="button" href={`${whatsapp}?text=${encodeURIComponent(service.message ?? `${t.message} ${service.title.toLowerCase()}.`)}`} target="_blank" rel="noreferrer">{service.cta ?? t.serviceCta}<Direction /></a></div></article>)}</div></div>
}

export function AgencyConnection({ locale }: { locale: Locale }) {
  const [connected, setConnected] = useState(false)
  const t = experienceCopy[locale]
  return <div className="agency-lab" data-connected={connected}><div className="agency-lab-header"><h3>{t.agencyDemo}</h3><span>{t.demo}</span></div><div className="connection-stage"><svg className="connection-wires" viewBox="0 0 1000 180" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M125 88H875" /><path className="connection-signal" pathLength="1" d="M125 88H875" /></svg><div className="connection-nodes">{t.agencyNodes.map((node, index) => <div className="connection-node" key={node}><span className="connection-icon" aria-hidden="true">{index === 0 ? <svg viewBox="0 0 32 32"><path d="M6 13h7l12-6v18l-12-6H6Zm4 6 3 8h4l-2-7" /></svg> : index === 1 ? <svg viewBox="0 0 32 32"><circle cx="16" cy="11" r="5" /><path d="M6 27v-3a10 10 0 0 1 20 0v3" /></svg> : index === 2 ? <svg viewBox="0 0 32 32"><rect x="5" y="5" width="22" height="22" rx="2" /><path d="M5 12h22M13 12v15" /></svg> : <svg viewBox="0 0 32 32"><circle cx="11" cy="11" r="4" /><circle cx="24" cy="12" r="3" /><path d="M3 27v-4a8 8 0 0 1 16 0v4m2-8a6 6 0 0 1 8 6v2" /></svg>}</span><strong>{node}</strong><span className="connection-detail">{connected ? t.afterDetails[index] : t.beforeDetails[index]}</span></div>)}</div></div><div className="agency-lab-bottom"><div aria-live="polite"><strong>{connected ? t.connected : t.disconnected}</strong><p>{connected ? t.after : t.before}</p></div><button type="button" aria-pressed={connected} onClick={() => setConnected(value => !value)}>{connected ? t.disconnect : t.connect}<Direction /></button></div></div>
}

export function ProfileLayers({ locale }: { locale: Locale }) {
  const t = experienceCopy[locale]
  return <div className="profile-composition"><div className="profile-orbit" aria-hidden="true" /><div className="profile-identity"><span className="profile-brand" aria-hidden="true">af<span>.</span></span><span>Alberto Fernandes</span></div><div className="profile-layers">{t.profile.map((label, index) => <div className="profile-layer" key={label}><span className="profile-layer-dot" /><span>{label}</span><span className="layer-symbol" aria-hidden="true">{index === 0 ? <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3" /><path d="M12 1v4m0 14v4M1 12h4m14 0h4" /></svg> : index === 1 ? <svg viewBox="0 0 24 24"><path d="m8 5-7 7 7 7m8-14 7 7-7 7m-3-15-2 20" /></svg> : <svg viewBox="0 0 24 24"><path d="M4 4h6v6H4zm10 10h6v6h-6zm-7-4v7h7m3-13v6h-6" /></svg>}</span></div>)}</div><p>{t.profileNote}</p></div>
}

export function ProjectStart({ locale }: { locale: Locale }) {
  const [selected, setSelected] = useState(0)
  const t = experienceCopy[locale]
  return <div className="project-start"><h3>{t.start}</h3><p>{t.choose}</p><div className="project-options" role="group" aria-label={t.start}>{t.options.map((option, index) => <button type="button" key={option} aria-pressed={selected === index} onClick={() => setSelected(index)}><span>{option}</span><span className="option-check"><Check /></span></button>)}</div><a className="project-send" href={`${whatsapp}?text=${encodeURIComponent(`${t.projectMessage} ${t.options[selected].toLowerCase()}.`)}`} target="_blank" rel="noreferrer"><span>{copy[locale].whatsapp}<small>{t.selected} {t.options[selected].toLowerCase()}</small></span><Direction /></a></div>
}

