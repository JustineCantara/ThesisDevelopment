import Sidebar from './Sidebar.jsx'
import './ComingSoonPage.css'

const titles = {
  'pre-assessment': 'Pre - Assessment',
  recommendation: 'Career Recommendation',
  modules: 'Learning Modules',
  'post-assessment': 'Post - Assessment',
  progress: 'Progress',
}

export default function ComingSoonPage({ active, onNavigate, onLogout }) {
  return (
    <div className="dash">
      <Sidebar active={active} onNavigate={onNavigate} onLogout={onLogout} />
      <main className="coming-soon">
        <h1>{titles[active] ?? 'Coming Soon'}</h1>
        <p>This page hasn't been built yet — it's next up.</p>
        <button type="button" onClick={() => onNavigate?.('dashboard')}>
          ← Back to Dashboard
        </button>
      </main>
    </div>
  )
}
