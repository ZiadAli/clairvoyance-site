import { jobs } from './jobs.js'
import { Link } from './Link.jsx'

export default function Careers() {
  return (
    <div className="page">
      <div className="bg" />
      <main className="page-inner">
        <header className="page-header">
          <h1 className="page-title">Careers</h1>
        </header>

        <ul className="job-list">
          {jobs.map((job) => (
            <li key={job.slug}>
              <Link to={`/careers/${job.slug}`} className="job-row">
                <span className="job-text">
                  <span className="job-title">{job.title}</span>
                  <span className="job-location">{job.location}</span>
                </span>
                <span className="job-arrow" aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </div>
  )
}
