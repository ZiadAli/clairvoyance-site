import { useEffect } from 'react'
import './App.css'
import './careers.css'
import Nav from './Nav.jsx'
import Careers from './Careers.jsx'
import JobPage from './JobPage.jsx'
import { usePathname } from './router.js'
import { findJob } from './jobs.js'
import Backers from './Backers.jsx'

// Set to true to show the Home / Careers links on the home page.
// (They always show on the careers pages; /careers works either way.)
const SHOW_NAV_ON_HOME = true

function Landing() {
  return (
    <div className="landing">
      <div className="bg" />

      <main className="hero">
        <img className="hero-logo" src="/logo-white.svg" alt="" aria-hidden="true" />
        <h1 className="wordmark">clairvoyance</h1>
        <p className="tagline">The future of human data.</p>
        <p className="coming-soon">Coming soon.</p>

        <a href="mailto:admin@clairvoyance.bio" className="contact-btn">
          Get in touch
        </a>
      </main>

      <Backers />
    </div>
  )
}

function App() {
  const path = usePathname()

  let page
  let title = 'Clairvoyance'
  let lightPage = false // job pages are white
  if (path === '/careers') {
    page = <Careers />
    title = 'Careers — Clairvoyance'
  } else if (path.startsWith('/careers/')) {
    const job = findJob(path.slice('/careers/'.length))
    page = job ? <JobPage key={job.slug} job={job} /> : <Careers />
    if (job) {
      title = `${job.title} — Clairvoyance`
      lightPage = true
    }
    else title = 'Careers — Clairvoyance'
  } else {
    page = <Landing />
  }

  useEffect(() => {
    document.title = title
  }, [title])

  // The home page is a fixed, non-scrolling screen (App.css). Inner pages need to scroll.
  const isHome = page.type === Landing
  useEffect(() => {
    document.documentElement.classList.toggle('page-scroll', !isHome)
  }, [isHome])

  return (
    <>
      {(!isHome || SHOW_NAV_ON_HOME) && <Nav path={path} light={lightPage} />}
      {page}
    </>
  )
}

export default App
