import { useState } from 'react'
import AuthLayout from './AuthLayout.jsx'
import FormField from './FormField.jsx'

const initialForm = {
  firstName: '',
  lastName: '',
  email: '',
  school: '',
  password: '',
  confirmPassword: '',
}

function validate(form, agreed) {
  const errors = {}

  if (!form.firstName.trim()) errors.firstName = 'First name is required.'
  if (!form.lastName.trim()) errors.lastName = 'Last name is required.'

  if (!form.email.trim()) {
    errors.email = 'Email is required.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Enter a valid email address.'
  }

  if (!form.school.trim()) errors.school = 'School/University is required.'

  if (!form.password) {
    errors.password = 'Password is required.'
  } else if (form.password.length < 8) {
    errors.password = 'Password must be at least 8 characters.'
  }

  if (!form.confirmPassword) {
    errors.confirmPassword = 'Please confirm your password.'
  } else if (form.confirmPassword !== form.password) {
    errors.confirmPassword = 'Passwords do not match.'
  }

  if (!agreed) errors.agree = 'You must agree to the Terms of Service and Privacy Policy.'

  return errors
}

export default function SignupPage({ onNavigateSignIn, onNavigateHome }) {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [agreed, setAgreed] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validate(form, agreed)
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length === 0) {
      // No backend yet — this is where the create-account API call goes.
      setSubmitted(true)
    }
  }

  return (
    <AuthLayout
      heading="Create your account"
      subheading="Free to join. Start learning right away"
      onNavigateHome={onNavigateHome}
    >
      {submitted && (
        <div className="auth__banner auth__banner--success">
          Account details look good. Backend isn't connected yet, so nothing
          was saved — this will submit for real once accounts are wired up.
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="auth__row-2">
          <FormField
            id="firstName"
            label="First name"
            value={form.firstName}
            onChange={handleChange('firstName')}
            placeholder="Enter your firstname"
            error={errors.firstName}
          />
          <FormField
            id="lastName"
            label="Last name"
            value={form.lastName}
            onChange={handleChange('lastName')}
            placeholder="Enter your lastname"
            error={errors.lastName}
          />
        </div>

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
          id="school"
          label="School/University"
          value={form.school}
          onChange={handleChange('school')}
          placeholder="Enter your School/University"
          error={errors.school}
        />

        <FormField
          id="password"
          label="Password"
          value={form.password}
          onChange={handleChange('password')}
          placeholder="Create your password"
          error={errors.password}
          showToggle
          visible={showPassword}
          onToggleVisible={() => setShowPassword((v) => !v)}
        />

        <FormField
          id="confirmPassword"
          label="Confirm Password"
          value={form.confirmPassword}
          onChange={handleChange('confirmPassword')}
          placeholder="Confirm your password"
          error={errors.confirmPassword}
          showToggle
          visible={showConfirm}
          onToggleVisible={() => setShowConfirm((v) => !v)}
        />

        <div className="auth__agree">
          <input
            id="agree"
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
          />
          <label htmlFor="agree">
            I agree to the Terms of Service and Privacy Policy
          </label>
        </div>
        {errors.agree && <span className="auth-field__error">{errors.agree}</span>}

        <button type="submit" className="auth__submit">
          Create Account
        </button>

        <p className="auth__footer">
          Already have an account?{' '}
          <a href="#signin" onClick={onNavigateSignIn}>
            Sign In
          </a>
        </p>
      </form>
    </AuthLayout>
  )
}
