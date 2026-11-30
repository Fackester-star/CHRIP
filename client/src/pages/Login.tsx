import { useState } from 'react'

function Login() {
  const [isSignup, setIsSignup] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const switchMode = () => {
    setIsSignup((previous) => !previous)
    setShowPassword(false)
  }

  return (
    <div className="auth-wrapper">
      <div className={`auth-flipper ${isSignup ? 'flipped' : ''}`}>

        {/* LOGIN CARD */}
        <section className="auth-face auth-front">

          <div className="auth-brand">CHRIP</div>

          <h2>Welcome Back!</h2>
          <p className="auth-description">
            Your conversations are waiting.
          </p>

          <form onSubmit={(e) => e.preventDefault()}>

            <input
              type="text"
              placeholder="Email or Username"
              autoComplete="username"
              required
            />

            <div className="flip-password">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Password"
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>

            <button className="auth-submit" type="submit">
              Login →
            </button>

          </form>

          <button className="forgot-password" type="button">
            Forgot Password?
          </button>

          <div className="auth-footer">
            Don't have an account?

            <button type="button" onClick={switchMode}>
              Sign Up
            </button>
          </div>

        </section>

        {/* SIGNUP CARD */}
        <section className="auth-face auth-back">

          <div className="auth-brand">CHRIP</div>

          <h2>Create Account</h2>

          <p className="auth-description">
            Start your conversations with CHRIP.
          </p>

          <form onSubmit={(e) => e.preventDefault()}>

            <input
              type="text"
              placeholder="Display Name"
              autoComplete="name"
              required
            />

            <input
              type="text"
              placeholder="Choose Username"
              autoComplete="username"
              required
            />

            <input
              type="email"
              placeholder="Email Address"
              autoComplete="email"
              required
            />

            <div className="flip-password">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Create Password"
                autoComplete="new-password"
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>

            <button className="auth-submit" type="submit">
              Create Account ✨
            </button>

          </form>

          <div className="auth-footer">
            Already have an account?

            <button type="button" onClick={switchMode}>
              Login
            </button>
          </div>

        </section>

      </div>
    </div>
  )
}

export default Login