import './LandingPage.css'

const trackCards = [
  {
    id: 'frontend',
    color: '#5f73f8',
    icon: '</>',
    title: 'Front-End Dev',
    stack: 'HTML/CSS · JS · REACT.JS',
    match: 83,
  },
  {
    id: 'backend',
    color: '#d8f040',
    icon: '{ }',
    title: 'Back-End Dev',
    stack: 'NODE.JS · PHP · SQL',
    match: 67,
  },
  {
    id: 'fullstack',
    color: '#c22a2a',
    icon: '◆◆',
    title: 'Full-Stack Dev',
    stack: 'MERN · NEXT.JS',
    match: 27,
  },
]

const features = [
  {
    color: '#c22a2a',
    icon: '🎯',
    title: 'Personalized Assessment:',
    body: 'Skill & interest questions tailored to BSIT curriculum outcomes.',
  },
  {
    color: '#5f73f8',
    icon: '⇪',
    title: 'Rule-Based Engine:',
    body: 'Transparent logic maps your profile to the best career track.',
  },
  {
    color: '#f3b5b8',
    icon: '📈',
    title: 'Progress Tracking:',
    body: 'Pre & post comparison shows your real measured skill growth.',
  },
]

const paths = [
  {
    id: 'frontend',
    color: '#5f73f8',
    icon: '</>',
    title: 'Front-End Developer',
    body: 'Build beautiful UIs, layouts, and client-side interactions in the browser.',
    tags: ['HTML/CSS', 'JavaScript', 'React.js'],
  },
  {
    id: 'backend',
    color: '#d8f040',
    icon: '{ }',
    title: 'Back-End Developer',
    body: 'Build APIs, manage databases and server-side application logic.',
    tags: ['Node.js', 'PHP', 'SQL'],
  },
  {
    id: 'fullstack',
    color: '#c22a2a',
    icon: '◆◆',
    title: 'Full-Stack Developer',
    body: 'Master both front and back-end development end-to-end.',
    tags: ['MERN', 'Next.js'],
  },
]

const supports = [
  { icon: '🎓', title: 'Tailored for BSIT', body: 'Built for the Philippine BSIT curriculum.' },
  { icon: '🔍', title: 'Self-Discovery', body: 'Find your real strengths and interests.' },
  { icon: '📚', title: 'Curated Modules', body: '12 modules bridging academic to industry skills.' },
  { icon: '📊', title: 'Measurable Growth', body: 'Visual pre vs post skill comparison charts.' },
]

export default function LandingPage({ onNavigateSignUp, onNavigateSignIn }) {
  return (
    <div className="landing">
      <header className="navbar">
        <span className="navbar__logo">WebAcademia</span>
        <nav className="navbar__links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#get-started" onClick={onNavigateSignUp}>
            Get Started
          </a>
        </nav>
        <a href="#signin" className="navbar__signin" onClick={onNavigateSignIn}>
          Sign in
        </a>
      </header>

      <section className="hero">
        <div className="hero__copy">
          <h1>
            Discover Your Ideal
            <br />
            Web Development
            <br />
            Career Path
          </h1>
          <p className="hero__subtitle">
            A rule-based career preference system helping BSIT graduates
            identify their best-fit specialization — Front-End, Back-End, or
            Full-Stack.
          </p>
          <div className="hero__ctas">
            <a href="#get-started" className="btn btn--primary" onClick={onNavigateSignUp}>
              Sign Up Free →
            </a>
            <a href="#about" className="btn btn--secondary">
              Learn more
            </a>
          </div>
          <hr className="hero__divider" />
          <div className="hero__stats">
            <div>
              <strong>3</strong>
              <span>Career Paths</span>
            </div>
            <div>
              <strong>40+</strong>
              <span>Assessment Items</span>
            </div>
            <div>
              <strong>12</strong>
              <span>Learning Modules</span>
            </div>
            <div>
              <strong>100%</strong>
              <span>Free to use</span>
            </div>
          </div>
        </div>

        <div className="hero__cards">
          {trackCards.map((card) => (
            <div
              key={card.id}
              className="match-card"
              style={{ '--accent': card.color }}
            >
              <div className="match-card__top">
                <span className="match-card__icon">{card.icon}</span>
                <div>
                  <h3>{card.title}</h3>
                  <p>{card.stack}</p>
                </div>
              </div>
              <div className="match-card__bar">
                <div
                  className="match-card__bar-fill"
                  style={{ width: `${card.match}%` }}
                />
              </div>
              <span className="match-card__pct">{card.match}% Match</span>
            </div>
          ))}
        </div>
      </section>

      <section className="features">
        <h2>
          A Smarter Way to Choose
          <br />
          Your Career Direction
        </h2>
        <p className="features__intro">
          WebPath uses a structured questionnaire to analyze your skills and
          interests, then maps your profile to the most suitable web
          development career track using a rule-based recommendation engine.
        </p>

        <div className="features__grid">
          {features.map((f) => (
            <div key={f.title} className="feature-card">
              <span
                className="feature-card__icon"
                style={{ borderColor: f.color }}
              >
                {f.icon}
              </span>
              <h4>{f.title}</h4>
              <p>{f.body}</p>
            </div>
          ))}
        </div>

        <hr className="features__divider" />

        <h2 className="features__paths-title">Three Paths. One Perfect Fit.</h2>

        <div className="paths__grid">
          {paths.map((p) => (
            <div key={p.id} className="path-card" style={{ '--accent': p.color }}>
              <span className="path-card__icon">{p.icon}</span>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
              <div className="path-card__tags">
                {p.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="supports">
        <h2>How WebPath Supports BSIT Students</h2>
        <div className="supports__grid">
          {supports.map((s) => (
            <div key={s.title} className="support-card">
              <span className="support-card__icon">{s.icon}</span>
              <h4>{s.title}</h4>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="cta">
        <h2>Ready to Find Your Path?</h2>
        <p>
          Join BSIT graduates who have already discovered their ideal web
          development career. It is completely free.
        </p>
        <a href="#get-started" className="btn btn--primary" onClick={onNavigateSignUp}>
          Sign Up Free →
        </a>
      </section>
    </div>
  )
}
