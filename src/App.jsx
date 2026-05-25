import './App.css'

function App() {
  return (
    <div className="landing">
      {/* Gradient orb background */}
      <div className="gradient-orb" />
      <div className="grain-overlay" />

      {/* Hero section */}
      <main className="hero">
        <h1 className="wordmark">clairvoyance</h1>
        <p className="tagline">The future of human data is magnetic.</p>

        {/* Blurb placeholder */}
        <p className="blurb">
          More details coming soon.
        </p>

        <a href="mailto:contact@clairvoyance.com" className="contact-btn">
          Get in touch
        </a>
      </main>

      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} Clairvoyance. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
