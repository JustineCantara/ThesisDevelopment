import { useState } from 'react'
import LandingPage from './components/LandingPage.jsx'
import SignupPage from './components/SignupPage.jsx'
import SigninPage from './components/SigninPage.jsx'
import DashboardPage from './components/DashboardPage.jsx'
import ComingSoonPage from './components/ComingSoonPage.jsx'

const SIDEBAR_PAGES = [
  'dashboard',
  'pre-assessment',
  'recommendation',
  'modules',
  'post-assessment',
  'progress',
]

export default function App() {
  const [page, setPage] = useState('landing')

  const goTo = (target) => (e) => {
    e?.preventDefault()
    setPage(target)
    window.scrollTo(0, 0)
  }

  if (page === 'signup') {
    return (
      <SignupPage onNavigateSignIn={goTo('signin')} onNavigateHome={goTo('landing')} />
    )
  }

  if (page === 'signin') {
    return (
      <SigninPage
        onNavigateSignUp={goTo('signup')}
        onNavigateHome={goTo('landing')}
        onSignInSuccess={goTo('dashboard')}
      />
    )
  }

  if (SIDEBAR_PAGES.includes(page)) {
    if (page === 'dashboard') {
      return (
        <DashboardPage
          onNavigate={(target) => setPage(target)}
          onLogout={goTo('landing')}
        />
      )
    }
    return <ComingSoonPage active={page} onNavigate={(target) => setPage(target)} onLogout={goTo('landing')} />
  }

  return (
    <LandingPage onNavigateSignUp={goTo('signup')} onNavigateSignIn={goTo('signin')} />
  )
}
