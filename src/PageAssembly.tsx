import { useState } from 'react'
import { copy, type Locale } from './content'

export default function PageAssembly({ locale }: { locale: Locale }) {
  const [replay, setReplay] = useState(0)
  const t = copy[locale].build
  return <figure className="page-assembly" data-motion-mode="reveal">
    <figcaption><span>{t.title}</span><span className="visual-symbol" aria-hidden="true">af.</span></figcaption>
    <svg key={replay} className="assembly-canvas" role="img" aria-labelledby="assembly-title assembly-desc" viewBox="0 0 600 430">
      <title id="assembly-title">{t.accessible}</title><desc id="assembly-desc">{t.description}</desc>
      <g className="assemble-part assembly-frame"><rect className="canvas-paper" x="24" y="20" width="552" height="372" rx="9" /><path className="diagram-rule" d="M24 53h552" /><circle className="browser-dot" cx="42" cy="37" r="3" /><circle className="browser-dot" cx="53" cy="37" r="3" /><circle className="browser-dot" cx="64" cy="37" r="3" /><rect className="address-bar" x="200" y="30" width="200" height="13" rx="3" /><text className="address-text" x="300" y="39" textAnchor="middle">albertofernandes / studio</text></g>
      <g className="assemble-part assembly-header"><text className="mini-logo" x="48" y="88">af.</text><text className="mini-nav" x="333" y="83">{t.pageNav[0]}</text><text className="mini-nav" x="420" y="83">{t.pageNav[1]}</text><text className="mini-nav" x="494" y="83">{t.pageNav[2]}</text><path className="diagram-rule" d="M48 104h504" /></g>
      <g className="assemble-part assembly-content"><text className="mini-heading" x="48" y="153">{t.pageTitle[0]}</text><text className="mini-heading mini-emphasis" x="48" y="189">{t.pageTitle[1]}</text><text className="mini-body" x="48" y="218">{t.pageText}</text><rect className="mini-button" x="48" y="237" width="145" height="33" rx="2" /><text className="mini-button-label" x="61" y="258">{t.pageCta}</text><path className="mini-button-arrow" d="m169 260 9-9m-9 0h9v9" /></g>
      <g className="assemble-part assembly-art"><rect className="art-surface" x="356" y="125" width="196" height="151" rx="2" /><path className="art-line" d="M376 253V148h106v105zm22 0v-83h84m-61 83v-61h61m-39 61v-39h39" /><circle className="art-circle" cx="504" cy="164" r="22" /><path className="art-arc" d="M462 253a42 42 0 0 1 84 0" /></g>
      <g className="assemble-part assembly-components"><path className="diagram-rule" d="M48 298h504" />{t.cards.map((card, index) => <g key={card} transform={`translate(${48 + index * 174} 317)`}><rect className="component-tile" width="156" height="49" rx="2" /><path className="tile-symbol" d="M12 15h12m-6-6v12" /><text className="mini-card-text" x="12" y="37">{card}</text></g>)}</g>
      <g className="assemble-part assembly-published"><rect className="published-surface" x="345" y="377" width="223" height="34" rx="17" /><circle className="published-dot" cx="363" cy="394" r="4" /><text className="published-text" x="376" y="398">{t.ready}</text><path className="published-check" d="m544 394 4 4 7-8" /></g>
    </svg>
    <ol className="assembly-steps" aria-label={t.accessible}>{t.steps.map((step, index) => <li key={step}><span className={`step-dot step-dot-${index}`} />{step}</li>)}</ol>
    <div className="assembly-footer"><span>{t.example}</span><button className="replay-animation" type="button" onClick={() => setReplay(value => value + 1)}><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M4 10a8 8 0 1 1 1 8M4 4v6h6" /></svg>{t.replay}</button></div>
  </figure>
}
