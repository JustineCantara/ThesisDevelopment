import './Sidebar.css'

const navItems = [
  { key: 'dashboard', label: 'Dashboard', icon: '▦' },
  { key: 'pre-assessment', label: 'Pre - Assessment', icon: '📝' },
  { key: 'recommendation', label: 'Recommendation', icon: '⭐' },
  { key: 'modules', label: 'Modules', icon: '📖' },
  { key: 'post-assessment', label: 'Post - Assessment', icon: '📋' },
  { key: 'progress', label: 'Progress', icon: '📈' },
]

export default function Sidebar({ active, onNavigate, onLogout }) {
  return (
    <aside className="sidebar">
      <div className="sidebar__logo">
        <span className="sidebar__logo-mark">{'</>'}</span>
        <span className="sidebar__logo-text">
          <span className="sidebar__logo-web">Web</span>Academia
        </span>
      </div>

      <nav className="sidebar__nav">
        {navItems.map((item) => (
          <a
            key={item.key}
            href={`#${item.key}`}
            className={`sidebar__link ${active === item.key ? 'is-active' : ''}`}
            onClick={(e) => {
              e.preventDefault()
              onNavigate?.(item.key)
            }}
          >
            <span className="sidebar__icon">{item.icon}</span>
            {item.label}
          </a>
        ))}
      </nav>

      <button type="button" className="sidebar__logout" onClick={onLogout}>
        Logout
      </button>
    </aside>
  )
}
