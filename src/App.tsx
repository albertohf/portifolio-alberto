import { useEffect, useState } from 'react'
import { copy, type Locale } from './content'
import PageAssembly from './PageAssembly'
import './App.css'

const whatsapp = 'https://wa.me/34664528599'
function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d={diagonal ? 'M5 19 19 5M5 5h14v14' : 'M4 12h16m-6-6 6 6-6 6'} /></svg>
}
function App() {
  const [locale, setLocale] = useState<Locale>(() => {
    const lang = new URLSearchParams(window.location.search).get('lang') ?? navigator.language
    return lang.startsWith('es') ? 'es' : 'pt-PT'
  })
  const [scene, setScene] = useState(0)
  const t = copy[locale]
  const hero = scene === 0 ? t : t.sceneHero[scene - 1]
  useEffect(() => {
    document.documentElement.lang = locale
    document.title = t.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta)
  }, [locale, t])
  function changeLocale(next: Locale) {
    setLocale(next)
    const url = new URL(window.location.href)
    url.searchParams.set('lang', next)
    window.history.replaceState(null, '', url)
  }
  return <>
    <a className="skip-link" href="#conteudo">{t.skip}</a>
    <header className="site-header"><a className="brand" href="#inicio" aria-label={`Alberto Fernandes — ${t.home}`}><span className="brand-mark">af<span>.</span></span><span>Alberto<br />Fernandes</span></a><nav aria-label={t.navigation}><a href="#solucoes">{t.nav[0]}</a><a href="#abordagem">{t.nav[1]}</a><a href="#sobre">{t.nav[2]}</a></nav><div className="header-actions"><div className="language-switch" role="group" aria-label="Idioma"><button type="button" lang="pt-PT" aria-label="Português de Portugal" aria-pressed={locale === 'pt-PT'} onClick={() => changeLocale('pt-PT')}>PT</button><span aria-hidden="true">/</span><button type="button" lang="es" aria-label="Español" aria-pressed={locale === 'es'} onClick={() => changeLocale('es')}>ES</button></div><a className="header-contact" href="#contato">{t.talk} <Arrow diagonal /></a></div></header>
    <main id="conteudo">
      <section className="hero" id="inicio"><div className="hero-copy"><div className="hero-text" key={`${locale}-${scene}`}><h1>{hero.headline[0]}<br />{hero.headline[1]} <em>{hero.headline[2]}</em></h1><p className="hero-description">{hero.description}</p></div><div className="hero-actions"><a className="button" href={whatsapp} target="_blank" rel="noreferrer">{t.cta} <Arrow diagonal /></a><a className="text-link" href="#solucoes">{t.discover} <Arrow /></a></div><div className="hero-signature"><span className="status-dot" /><p>Alberto Fernandes<span>{t.role}</span></p></div></div><PageAssembly key={locale} locale={locale} scene={scene} setScene={setScene} /></section>
      <div className="expertise-strip">{t.proof.map(text => <span key={text}>{text}</span>)}</div>
      <section className="intro-section section-pad" id="abordagem"><h2>{t.approach[0]}<br />{t.approach[1]} <em>{t.approach[2]}</em></h2><div className="intro-copy"><p>{t.approachIntro} <strong>Forward Deployed Engineer</strong>{t.approachDefinition}</p><p>{t.approachText}</p><a className="text-link" href="#contato">{t.approachLink} <Arrow /></a></div></section>
      <section className="services-section section-pad" id="solucoes"><div className="section-heading"><h2>{t.servicesHeading[0]}<br /><em>{t.servicesHeading[1]}</em></h2><p>{t.servicesNote[0]}<br />{t.servicesNote[1]}</p></div><div className="service-list">{t.services.map(service => <article className="service" key={service.title}><h3>{service.title}</h3><div><p>{service.text}</p><ul className="tags" aria-label={t.areas}>{service.tags.map(tag => <li key={tag}>{tag}</li>)}</ul></div><a href={`${whatsapp}?text=${encodeURIComponent(`${t.message} ${service.title.toLowerCase()}.`)}`} target="_blank" rel="noreferrer" className="service-link" aria-label={`${t.serviceTalk} ${service.title}`}><span>{t.serviceCta}</span><Arrow diagonal /></a></article>)}</div></section>
      <section className="agency-section section-pad"><div><h2>{t.agency[0]}<br />{t.agency[1]}<br /><em>{t.agency[2]}</em></h2><a className="button button-light" href={whatsapp} target="_blank" rel="noreferrer">{t.agencyCta} <Arrow diagonal /></a></div><div className="agency-copy"><p>{t.agencyIntro}</p><p>{t.agencyText}</p><div className="agency-path"><span>{t.path[0]}</span><Arrow /><span>{t.path[1]}</span><Arrow /><span>{t.path[2]}</span></div></div></section>
      <section className="about-section section-pad" id="sobre"><div className="about-monogram" aria-hidden="true">af<span>.</span><span className="monogram-caption">{t.monogram}</span></div><div className="about-copy"><h2>{t.aboutHeading} <em>Alberto.</em></h2>{t.about.map(text => { const [before, after] = text.split(t.aboutLink); return <p key={text}>{after === undefined ? text : <>{before}<a className="inline-link" href={whatsapp} target="_blank" rel="noreferrer">{t.aboutLink}</a>{after}</>}</p> })}<a className="text-link" href="mailto:albertohf91@gmail.com">{t.emailCta} <Arrow diagonal /></a></div></section>
      <section className="contact-section section-pad" id="contato"><div><h2>{t.contact[0]}<br /><em>{t.contact[1]}</em></h2><p>{t.contactText}</p><a className="button" href={whatsapp} target="_blank" rel="noreferrer">{t.whatsapp} <Arrow diagonal /></a></div><a className="email-link" href="mailto:albertohf91@gmail.com">{t.preferEmail}<span>albertohf91@gmail.com <Arrow diagonal /></span></a></section>
    </main><footer><a className="footer-name" href="#inicio">Alberto Fernandes<span>{t.tagline}</span></a><span>© {new Date().getFullYear()} Alberto Fernandes</span><a href="#inicio">{t.back} <Arrow diagonal /></a></footer>
  </>
}
export default App

