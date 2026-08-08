import './AuthLayout.css'

export default function AuthLayout({ heading, subheading, children, onNavigateHome }) {
  return (
    <div className="auth">
      <div className="auth__side">
        <a
          href="#home"
          className="auth__logo"
          onClick={onNavigateHome}
          aria-label="Go to WebAcademia home"
        >
          <span className="auth__logo-mark">{'</>'}</span>
          <span className="auth__logo-text">WebAcademia</span>
        </a>

        {/* Placeholder for the Figma illustration (Coding workshop-amico).
            Swap this div for the real exported asset when available. */}
        <div className="auth__illustration" aria-hidden="true">
          <span>🎓💻</span>
        </div>

        <h2 className="auth__hero-title">
          Discover your ideal
          <br />
          web development
          <br />
          career path
        </h2>
        <p className="auth__hero-subtitle">
          A career preference system built for BSIT students and graduates.
        </p>
      </div>

      <div className="auth__panel">
        <div className="auth__form-wrap">
          <div className="auth__heading">
            <h1>{heading}</h1>
            <p>{subheading}</p>
          </div>
          {children}
        </div>
      </div>
    </div>
  )
}
