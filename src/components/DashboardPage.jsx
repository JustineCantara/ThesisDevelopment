import Sidebar from './Sidebar.jsx'
import './DashboardPage.css'

const statCards = [
  {
    label: 'PRE - ASSESSMENT',
    value: '40%',
    valueColor: '#30d158',
    sub: 'In Progress',
  },
  {
    label: 'MODULES DONE',
    value: '2/12',
    valueColor: '#d2ba09',
    sub: 'Keep going!',
  },
  {
    label: 'QUIZ AVE. SCORE',
    value: '78%',
    valueColor: '#5f73f8',
    sub: '↑ +12%',
  },
  {
    label: 'CAREER MATCH',
    value: '🖥️ FE',
    valueColor: '#c22a2a',
    sub: 'Front-End Dev',
  },
]

const trackerSteps = [
  { n: 1, label: 'Register', status: 'done' },
  { n: 2, label: 'Pre - Assessment', status: 'active' },
  { n: 3, label: 'Career Record', status: 'pending' },
  { n: 4, label: 'Modules', status: 'pending' },
  { n: 5, label: 'Post - Assessment', status: 'pending' },
  { n: 6, label: 'Results', status: 'pending' },
]

const activity = [
  {
    dot: '#1cb514',
    title: 'Completed: HTML Fundamentals',
    meta: 'Score: 90% · Quiz passed · 2 days ago',
  },
  {
    dot: '#1cb514',
    title: 'Completed: Intro to Web Dev',
    meta: 'Score: 85% · Quiz passed · 5 days ago',
  },
  {
    dot: '#ffd83a',
    title: 'Started: Pre-Assessment',
    meta: '4 of 10 questions done · 1 week ago',
  },
]

export default function DashboardPage({ userName = 'Juan', onNavigate, onLogout }) {
  return (
    <div className="dash">
      <Sidebar active="dashboard" onNavigate={onNavigate} onLogout={onLogout} />

      <main className="dash__main">
        <div className="dash__preview-banner">
          Preview mode — showing sample data since accounts aren't connected yet.
        </div>
        <header className="dash__header">
          <div>
            <h1>Dashboard</h1>
            <p>Good day, {userName}! Here is your complete learning overview.</p>
          </div>
          <div className="dash__profile">
            <span className="dash__avatar" aria-hidden="true">
              🙂
            </span>
            <span className="dash__profile-name">{userName}</span>
          </div>
        </header>

        <section className="dash__stats">
          {statCards.map((card) => (
            <div key={card.label} className="stat-card">
              <span className="stat-card__label">{card.label}</span>
              <span className="stat-card__value" style={{ color: card.valueColor }}>
                {card.value}
              </span>
              <span className="stat-card__sub" style={{ color: card.valueColor }}>
                {card.sub}
              </span>
            </div>
          ))}
        </section>

        <section className="dash__row">
          <div className="journey-card">
            <div className="journey-card__illustration" aria-hidden="true">
              🏃‍♀️🎯
            </div>
            <div className="journey-card__body">
              <h3>Continue Your Journey</h3>
              <p>
                You are 40% through your pre-assessment. You're making great
                progress—pick up right where you left off and continue
                shaping your path.
              </p>
              <button
                type="button"
                className="journey-card__btn"
                onClick={() => onNavigate?.('pre-assessment')}
              >
                Resume Learning →
              </button>
            </div>
          </div>

          <div className="tracker-card">
            <h3>Progress Tracker</h3>
            <div className="tracker-card__steps">
              {trackerSteps.map((step, i) => (
                <div key={step.n} className="tracker-step">
                  <div className={`tracker-step__circle status-${step.status}`}>
                    {step.status === 'done' ? '✓' : step.n}
                  </div>
                  <span className="tracker-step__label">{step.label}</span>
                  {i < trackerSteps.length - 1 && <span className="tracker-step__line" />}
                </div>
              ))}
            </div>
            <div className="tracker-card__banner">
              <span>🎉🏆</span>
              <div>
                <strong>You're doing great!</strong>
                <p>Keep up the momentum and you'll reach your goal in no time.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="dash__row">
          <div className="next-module-card">
            <span className="next-module-card__eyebrow">Next Module 📖</span>
            <h3>CSS Flexbox &amp; Grid</h3>
            <p>Module 3 · Front-End Track 🎨</p>
            <div className="next-module-card__progress">
              <div className="next-module-card__progress-row">
                <span>Progress</span>
                <span>35%</span>
              </div>
              <div className="next-module-card__bar">
                <div className="next-module-card__bar-fill" style={{ width: '35%' }} />
              </div>
            </div>
            <button
              type="button"
              className="next-module-card__btn"
              onClick={() => onNavigate?.('modules')}
            >
              Continue
            </button>
          </div>

          <div className="activity-card">
            <h3>Recent Activity 🕐</h3>
            <ul>
              {activity.map((item) => (
                <li key={item.title}>
                  <span className="activity-card__dot" style={{ background: item.dot }} />
                  <div>
                    <p className="activity-card__title">{item.title}</p>
                    <p className="activity-card__meta">{item.meta}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </div>
  )
}
