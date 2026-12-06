import { Link } from './Link.jsx'
import ApplicationForm from './ApplicationForm.jsx'

function Block({ block }) {
  if (typeof block === 'string') return <p>{block}</p>
  if (block.h3) return <h3>{block.h3}</h3>
  if (block.ul)
    return (
      <ul>
        {block.ul.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    )
  return null
}

export default function JobPage({ job }) {
  return (
    <div className="page page-light">
      <main className="page-inner">
        <Link to="/careers" className="back-link">← All roles</Link>

        <header className="page-header">
          <h1 className="page-title job-page-title">{job.title}</h1>
        </header>

        <section className="job-description">
          {job.sections.map((s) => (
            <div key={s.heading} className="job-section">
              <h2>{s.heading}</h2>
              {s.body.map((block, i) => (
                <Block key={i} block={block} />
              ))}
            </div>
          ))}
        </section>

        <section className="apply" aria-labelledby="apply-heading">
          <h2 id="apply-heading" className="apply-heading">Apply</h2>
          <ApplicationForm position={job.title} questions={job.questions} />
        </section>
      </main>
    </div>
  )
}
