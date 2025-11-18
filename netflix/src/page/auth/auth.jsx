import React, { useState } from 'react'
import './auth.css'

const Auth = ({ onLogin }) => {
  const [isSignup, setIsSignup] = useState(false)
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: ''
  })
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Validation
    if (!formData.email || !formData.password) {
      setError('Please fill in all fields')
      return
    }

    if (isSignup) {
      if (formData.password !== formData.confirmPassword) {
        setError('Passwords do not match')
        return
      }
      if (formData.password.length < 6) {
        setError('Password must be at least 6 characters')
        return
      }
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email')
      return
    }

    // Call onLogin callback with user data
    onLogin({
      email: formData.email,
      name: formData.email.split('@')[0]
    })
  }

  return (
    <div className='auth'>
      <div className='auth__background'>
        <img 
          src="https://assets.nflxext.com/ffe/siteui/vlv3/00103100-5b45-4d4f-af32-342649f0d6ba/7a1b2fc8-0fee-4de4-83bf-0bbc4c6e3a41/US-en-20220905-popsignuptwoweeks-perspective_alpha_website_small.jpg"
          alt="Netflix Background"
          className='auth__bgImage'
        />
      </div>

      <div className='auth__container'>
        <div className='auth__logo'>
          <img 
            src="https://www.pngall.com/wp-content/uploads/13/Netflix-Logo-PNG-Picture.png"
            alt="Netflix Logo"
          />
        </div>

        <form className='auth__form' onSubmit={handleSubmit}>
          <h1 className='auth__title'>
            {isSignup ? 'Sign Up' : 'Sign In'}
          </h1>

          {error && <div className='auth__error'>{error}</div>}

          <div className='auth__formGroup'>
            <input
              type='email'
              name='email'
              placeholder='Email or phone number'
              value={formData.email}
              onChange={handleChange}
              className='auth__input'
            />
          </div>

          <div className='auth__formGroup'>
            <input
              type='password'
              name='password'
              placeholder='Password'
              value={formData.password}
              onChange={handleChange}
              className='auth__input'
            />
          </div>

          {isSignup && (
            <div className='auth__formGroup'>
              <input
                type='password'
                name='confirmPassword'
                placeholder='Confirm Password'
                value={formData.confirmPassword}
                onChange={handleChange}
                className='auth__input'
              />
            </div>
          )}

          <button type='submit' className='auth__button'>
            {isSignup ? 'Create Account' : 'Sign In'}
          </button>

          <div className='auth__remember'>
            <label>
              <input type='checkbox' /> Remember me
            </label>
            <a href='#'>Need help?</a>
          </div>
        </form>

        <div className='auth__toggle'>
          {isSignup ? (
            <p>
              Already have an account?
              <button 
                className='auth__link'
                onClick={() => {
                  setIsSignup(false)
                  setFormData({ email: '', password: '', confirmPassword: '' })
                  setError('')
                }}
              >
                Sign In
              </button>
            </p>
          ) : (
            <p>
              New to Netflix?
              <button 
                className='auth__link'
                onClick={() => {
                  setIsSignup(true)
                  setFormData({ email: '', password: '', confirmPassword: '' })
                  setError('')
                }}
              >
                Sign Up Now
              </button>
            </p>
          )}
        </div>

        <div className='auth__footer'>
          <p>This page is protected by Google reCAPTCHA to ensure you're not a bot.</p>
        </div>
      </div>
    </div>
  )
}

export default Auth
