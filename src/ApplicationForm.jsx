import { useState } from 'react'

// Submissions go to Netlify Forms. Netlify learns this form's fields at deploy time from
// public/__forms.html — if you add, rename or remove a field here, mirror it there too.

const FORM_NAME = 'application'
const MAX_RESUME_MB = 5 // Netlify caps a whole submission at 8 MB

const DEGREES = ['High school', "Associate's", "Bachelor's", "Master's", 'PhD', 'MD', 'MD/PhD', 'Other']

export default function ApplicationForm({ position, questions = [] }) {
  const [status, setStatus] = useState('idle') // idle | submitting | success | error
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)

    const resume = data.get('resume')
    if (resume && resume.size > MAX_RESUME_MB * 1024 * 1024) {
      setStatus('error')
      setError(`Your resume is larger than ${MAX_RESUME_MB} MB. Please upload a smaller file.`)
      return
    }

    setStatus('submitting')
    setError('')
    try {
      const res = await fetch('/__forms.html', { method: 'POST', body: data })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      setStatus('success')
      form.reset()
    } catch {
      setStatus('error')
      setError(
        import.meta.env.DEV
          ? 'Submissions only work on the deployed Netlify site, not in local development.'
          : 'Something went wrong sending your application. Please try again, or email admin@clairvoyance.bio.',
      )
    }
  }

  if (status === 'success') {
    return (
      <div className="form-success" role="status">
        <p className="form-success-title">Thanks for applying.</p>
        <p>We've received your application for {position} and will be in touch.</p>
      </div>
    )
  }

  return (
    <form className="app-form" name={FORM_NAME} onSubmit={handleSubmit} encType="multipart/form-data">
      <input type="hidden" name="form-name" value={FORM_NAME} />
      <input type="hidden" name="position" value={position} />
      <p className="hp" aria-hidden="true">
        <label>
          Leave this empty <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <div className="field-grid">
        <Field label="Full name" name="name" required autoComplete="name" />
        <Field label="Email" name="email" type="email" required autoComplete="email" />
        <Field label="Current role / title" name="title" required autoComplete="organization-title" />
        <Field label="Current company or institution" name="company" required autoComplete="organization" />

        <label className="field">
          <span className="field-label">Highest degree <span className="field-hint">(completed or in progress)</span></span>
          <select name="degree" required defaultValue="">
            <option value="" disabled>Select…</option>
            {DEGREES.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </label>
        <Field label="School for that degree" name="school" required />
      </div>

      <fieldset className="field field-full">
        <legend className="field-label">Will you now or in the future need visa sponsorship to work in the US?</legend>
        <div className="radio-row">
          <label className="radio"><input type="radio" name="sponsorship" value="Yes" required /> Yes</label>
          <label className="radio"><input type="radio" name="sponsorship" value="No" /> No</label>
        </div>
      </fieldset>

      <label className="field field-full">
        <span className="field-label">Resume <span className="field-hint">(PDF or Word, up to {MAX_RESUME_MB} MB)</span></span>
        <input type="file" name="resume" accept=".pdf,.doc,.docx" required className="file-input" />
      </label>

      {questions.map((q) =>
        q.type === 'choice' ? <ChoiceQuestion key={q.name} {...q} /> : <LongAnswer key={q.name} {...q} />,
      )}

      <div className="field-grid">
        <Field label="LinkedIn" name="linkedin" optional placeholder="linkedin.com/in/…" inputMode="url" />
        <Field label="GitHub" name="github" optional placeholder="github.com/…" inputMode="url" />
        <Field label="Google Scholar" name="scholar" optional placeholder="scholar.google.com/…" inputMode="url" />
      </div>

      {status === 'error' && <p className="form-error" role="alert">{error}</p>}

      <button type="submit" className="submit-btn" disabled={status === 'submitting'}>
        {status === 'submitting' ? 'Submitting…' : 'Submit application'}
      </button>
    </form>
  )
}

function Field({ label, optional, type = 'text', ...inputProps }) {
  return (
    <label className="field">
      <span className="field-label">
        {label} {optional && <span className="field-hint">(optional)</span>}
      </span>
      <input type={type} {...inputProps} />
    </label>
  )
}

const countWords = (text) => (text.trim() ? text.trim().split(/\s+/).length : 0)

function LongAnswer({ name, label, maxWords, required }) {
  const [words, setWords] = useState(0)
  const over = maxWords && words > maxWords

  function handleInput(e) {
    const n = countWords(e.target.value)
    setWords(n)
    e.target.setCustomValidity(maxWords && n > maxWords ? `Please keep your answer to ${maxWords} words or fewer.` : '')
  }

  return (
    <label className="field field-full">
      <span className="field-label">
        {label} {!required && <span className="field-hint">(optional)</span>}
      </span>
      <textarea name={name} rows={6} required={required} onInput={handleInput} />
      {maxWords && (
        <span className={`word-count${over ? ' is-over' : ''}`} aria-live="polite">
          {words} / {maxWords} words
        </span>
      )}
    </label>
  )
}

function ChoiceQuestion({ name, label, options, required }) {
  return (
    <fieldset className="field field-full">
      <legend className="field-label">{label}</legend>
      <div className="radio-row">
        {options.map((opt, i) => (
          <label key={opt} className="radio">
            <input type="radio" name={name} value={opt} required={required && i === 0} /> {opt}
          </label>
        ))}
      </div>
    </fieldset>
  )
}
