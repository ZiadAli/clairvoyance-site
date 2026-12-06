import { Link } from './Link.jsx'

export default function Nav({ path, light = false }) {
  const isCareers = path.startsWith('/careers')
  return (
    <nav className={`site-nav${light ? ' site-nav-dark' : ''}`} aria-label="Main">
      <Link to="/" className={`nav-link${!isCareers ? ' is-active' : ''}`} aria-current={!isCareers ? 'page' : undefined}>
        Home
      </Link>
      <Link to="/careers" className={`nav-link${isCareers ? ' is-active' : ''}`} aria-current={isCareers ? 'page' : undefined}>
        Careers
      </Link>
    </nav>
  )
}
