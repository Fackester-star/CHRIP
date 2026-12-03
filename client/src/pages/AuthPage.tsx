import { useState, type FormEvent } from 'react'
import { ArrowRight, LockKeyhole, Mail, Sparkles } from 'lucide-react'
import { login, register } from '../services/auth'
import type { AuthUser } from '../services/auth'
import './AuthPage.css'

interface AuthPageProps {
  onSuccess: (user: AuthUser) => void
}

function AuthPage({ onSuccess }: AuthPageProps) {
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const switchMode = (loginMode: boolean) => {
    setIsLogin(loginMode)
    setError('')
    setPassword('')
    setConfirmPassword('')
  }

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>,
    loginMode: boolean
  ) => {
    event.preventDefault()
    setError('')

    if (!loginMode && password !== confirmPassword) {
      setError('Your passwords do not match.')
      return
    }

    setLoading(true)

    try {
      if (loginMode) {
        const response = await login(email, password)
        if (response.user) onSuccess(response.user)
      } else {
        await register(email, password)
        const response = await login(email, password)
        if (response.user) onSuccess(response.user)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  const renderForm = (loginMode: boolean) => (
    <form
      className="auth-form"
      onSubmit={(event) => handleSubmit(event, loginMode)}
    >
      <label className="auth-label" htmlFor={loginMode ? 'login-email' : 'signup-email'}>
        Email address
      </label>
      <div className="auth-input-wrap">
        <Mail size={17} aria-hidden="true" />
        <input
          id={loginMode ? 'login-email' : 'signup-email'}
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          autoComplete="email"
          required
        />
      </div>

      <label className="auth-label" htmlFor={loginMode ? 'login-password' : 'signup-password'}>
        Password
      </label>
      <div className="auth-input-wrap">
        <LockKeyhole size={17} aria-hidden="true" />
        <input
          id={loginMode ? 'login-password' : 'signup-password'}
          type="password"
          placeholder={loginMode ? 'Enter your password' : 'At least 8 characters'}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          autoComplete={loginMode ? 'current-password' : 'new-password'}
          minLength={8}
          required
        />
      </div>

      {!loginMode && (
        <>
          <label className="auth-label" htmlFor="confirm-password">
            Confirm password
          </label>
          <div className="auth-input-wrap">
            <LockKeyhole size={17} aria-hidden="true" />
            <input
              id="confirm-password"
              type="password"
              placeholder="Enter it one more time"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              autoComplete="new-password"
              minLength={8}
              required
            />
          </div>
        </>
      )}

      {error && <p className="auth-error" role="alert">{error}</p>}

      <button className="auth-submit" type="submit" disabled={loading}>
        <span>
          {loading
            ? 'Please wait...'
            : loginMode
              ? 'Sign in to CHRIP'
              : 'Create my account'}
        </span>
        {!loading && <ArrowRight size={18} />}
      </button>
    </form>
  )

  return (
    <main className="auth-page">
      <div className="auth-glow auth-glow-one" />
      <div className="auth-glow auth-glow-two" />

      <div className="auth-layout">
        <div className="auth-brand">
          <span className="auth-brand-mark">c.</span>
          <span>CHRIP</span>
        </div>

        <div className="auth-intro">
          <span className="auth-kicker"><Sparkles size={14} /> A LITTLE SPACE TO CONNECT</span>
          <h1>Good conversations<br />start with a <em>hello.</em></h1>
          <p>Your people, your messages, your own little corner of the internet.</p>
        </div>

        <section className="auth-stage" aria-label="Sign in or create an account">
          <div className={`birdie-wrap ${isLogin ? "" : "is-flipped"}`} aria-hidden="true">
            <img src="/birdie.png" alt="" className="auth-birdie" />
          </div>

          <div className={`auth-flip-card ${isLogin ? '' : 'is-flipped'}`}>
            <div className="auth-card-face auth-card-front">
              <div className="auth-card-heading">
                <span className="auth-card-eyebrow">WELCOME BACK</span>
                <h2>Sign in</h2>
                <p>Pick up right where your conversations left off.</p>
              </div>
              {renderForm(true)}
              <p className="auth-switch">
                New to CHRIP?
                <button type="button" onClick={() => switchMode(false)}>
                  Create an account
                </button>
              </p>
            </div>

            <div className="auth-card-face auth-card-back">
              <div className="auth-card-heading">
                <span className="auth-card-eyebrow">YOUR STORY STARTS HERE</span>
                <h2>Join CHRIP</h2>
                <p>Make a little space for the people who matter.</p>
              </div>
              {renderForm(false)}
              <p className="auth-switch">
                Already have an account?
                <button type="button" onClick={() => switchMode(true)}>
                  Sign in
                </button>
              </p>
            </div>
          </div>
        </section>

        <footer className="auth-footer">
          <span>CHRIP © 2026</span>
          <span>Made for meaningful connections <b>✦</b></span>
        </footer>
      </div>
    </main>
  )
}

export default AuthPage
