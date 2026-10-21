import { copy } from './content'

const lang = new URLSearchParams(window.location.search).get('lang') ?? navigator.language
const locale = lang.startsWith('es') ? 'es' : 'pt-PT'
const t = copy[locale]
const imageModal = document.querySelector<HTMLDialogElement>('.image-modal')!
const modalImage = imageModal.querySelector('img')!
imageModal.querySelector('button')!.ariaLabel = locale === 'es' ? 'Cerrar imagen' : 'Fechar imagem'
document.querySelectorAll<HTMLButtonElement>('.project-gallery button').forEach(button => {
  button.addEventListener('click', () => {
    const image = button.querySelector('img')!
    modalImage.src = image.src
    modalImage.alt = image.alt
    imageModal.ariaLabel = image.alt
    imageModal.showModal()
    imageModal.scrollTop = 0
  })
})
imageModal.addEventListener('click', event => {
  if (event.target === imageModal) imageModal.close()
})
const projectCopy: Record<string, string> = locale === 'es' ? {
  heading: 'Proyectos', intro: 'Una selección de mi trabajo, del panel a la experiencia móvil.',
  andaimo: 'Gestión de andamios, proyectos y equipos.', carevita: 'La gestión de los cuidados en el panel y en la aplicación móvil.',
  presentation: 'Presentación', map: 'Mapa del proyecto', hours: 'Equipo y horas', fullPage: 'Página completa',
  panel: 'Panel', mobile: 'Móvil', dashboard: 'Dashboard operativo', patients: 'Pacientes', schedules: 'Turnos',
  screenOne: 'Pantalla 1', screenTwo: 'Pantalla 2', screenThree: 'Pantalla 3',
  andaimoHero: 'Andaimo — presentación', andaimoMap: 'Andaimo — mapa del proyecto', andaimoHours: 'Andaimo — equipo y horas', andaimoPage: 'Andaimo — página completa',
  carevitaPage: 'Carevita — página completa', mobileOne: 'Carevita móvil — pantalla 1', mobileTwo: 'Carevita móvil — pantalla 2', mobileThree: 'Carevita móvil — pantalla 3',
} : {}

if (locale === 'es') {
  document.querySelectorAll<HTMLElement>('[data-project-copy]').forEach(element => {
    element.textContent = projectCopy[element.dataset.projectCopy!]
  })
  document.querySelectorAll<HTMLImageElement>('[data-project-alt]').forEach(element => {
    element.alt = projectCopy[element.dataset.projectAlt!]
  })
}

document.documentElement.lang = locale
document.title = `${locale === 'es' ? 'Proyectos' : 'Projetos'} — Alberto Fernandes`
document.querySelector('.brand')?.setAttribute('aria-label', `Alberto Fernandes — ${t.home}`)
document.querySelector('nav')?.setAttribute('aria-label', t.navigation)
document.querySelectorAll('nav a').forEach((link, index) => { link.textContent = t.nav[index] })
document.querySelector('.header-contact span')!.textContent = t.talk
document.querySelectorAll<HTMLAnchorElement>('.site-header a').forEach(link => {
  const url = new URL(link.href)
  url.searchParams.set('lang', locale)
  link.href = url.href
})
