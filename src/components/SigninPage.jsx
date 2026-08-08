import { useState } from 'react'
import AuthLayout from './AuthLayout.jsx'
import FormField from './FormField.jsx'

function validate(form) {
  const errors = {}

  if (!form.email.trim()) {
    errors.email = 'Email is required.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Enter a valid email address.'
  }

  if (!form.password) {
    errors.password = 'Password is required.'
  }

  return errors
}

export default function SigninPage({ onNavigateSignUp, onNavigateHome, onSignInSuccess }) {
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [showPassword, setShowPassword] = useState(false)
  const [authError, setAuthError] = useState('')

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validate(form)
    setErrors(validationErrors)
    setAuthError('')

    if (Object.keys(validationErrors).length === 0) {
      // No backend yet — treating a valid form as "signed in" so you can
      // preview the Dashboard. Swap this for the real sign-in API call later.
      onSignInSuccess?.()
    }
  }

  return (
    <AuthLayout
      heading="Welcome Back!"
      subheading="Sign in to continue your learning journey."
      onNavigateHome={onNavigateHome}
    >
      {authError && <div className="auth__banner auth__banner--error">{authError}</div>}

      <form onSubmit={handleSubmit} noValidate>
        <FormField
          id="email"
          label="Email"
          type="email"
          value={form.email}
          onChange={handleChange('email')}
          placeholder="Enter your email"
          error={errors.email}
        />

        <FormField
          id="password"
          label="Password"
          value={form.password}
          onChange={handleChange('password')}
          placeholder="Enter your password"
          error={errors.password}
          showToggle
          visible={showPassword}
          onToggleVisible={() => setShowPassword((v) => !v)}
        />

        <div className="auth__forgot">
          <a href="#forgot-password">Forgot Password?</a>
        </div>

        <button type="submit" className="auth__submit">
          Sign In
        </button>

        <p className="auth__footer">
          Don't have an account?{' '}
          <a href="#signup" onClick={onNavigateSignUp}>
            Sign Up
          </a>
        </p>
      </form>
    </AuthLayout>
  )
}
