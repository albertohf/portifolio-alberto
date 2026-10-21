import './App.css'

const images = {
  strip: [
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=500&q=80',
    'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=500&q=80',
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=500&q=80',
    'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=500&q=80',
    'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=500&q=80',
  ],
  philosophy: 'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1200&q=90',
  projects: [
    'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1400&q=90',
    'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=90',
    'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=90',
  ],
}

const projects = [
  ['Solen Villa', 'Quiet coastal retreat shaped by light, texture, and open space'],
  ['Vanta Residence', 'Refined modern residence with bold architectural forms'],
  ['Linea Loft', 'Urban loft combining minimalism and warm materiality'],
]

function App() {
  return (
    <main className="folio">
      <section className="editorial">
        <header className="site-header">
          <a className="brand" href="#top">auren</a>
          <nav aria-label="Studio navigation">
            <a href="#projects">Projects</a><a href="#services">Services</a><a href="#the-studio">The Studio</a><span>Blog</span><span>Careers</span>
          </nav>
          <a href="mailto:hello@auren.studio">Contact</a>
        </header>

        <div className="intro" id="top">
          <p className="eyebrow">Architecture & interiors / 2024—25</p>
          <h1>The Studio</h1>
          <div className="image-strip" aria-label="Selected architecture details">
            {images.strip.map((src, i) => <img src={src} alt="" key={src} loading="lazy" decoding="async" style={{ '--index': i } as React.CSSProperties} />)}
          </div>
        </div>

        <section className="manifesto" id="the-studio">
          <span>2024</span>
          <h2>We create timeless architectural and interior spaces focused on clarity, functionality, and modern living</h2>
          <span>2025</span>
        </section>

        <section className="philosophy" id="services">
          <div className="philosophy-copy">
            <p className="eyebrow">Philosophy</p>
            <p>Every project is shaped through proportion, light, texture, and balance. We believe great design should feel natural over time, creating environments that are both functional and emotionally connected to everyday life.</p>
          </div>
          <img src={images.philosophy} alt="Modern residence with glass walls framed by greenery" loading="lazy" decoding="async" />
          <div className="crop-row" aria-hidden="true"><span /><span /></div>
        </section>
      </section>

      <aside className="projects" id="projects" aria-label="Selected projects">
        {projects.map(([title, description], index) => (
          <article className="project" key={title}>
            <img src={images.projects[index]} alt={`${title}: contemporary residential interior`} loading={index ? 'lazy' : 'eager'} fetchPriority={index ? 'auto' : 'high'} decoding="async" />
            <div className="project-copy"><p className="project-number">0{index + 1} / selected work</p><h2>{title}</h2><p>{description}</p></div>
            {index === 2 && <span className="arrow" aria-hidden="true">↗</span>}
          </article>
        ))}
      </aside>
    </main>
  )
}

export default App
