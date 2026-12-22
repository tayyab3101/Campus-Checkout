import React, { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

export default function Login({ setToken }) {
  const navigate = useNavigate()
  const from = useLocation().state?.from
  const [error, setError] = useState('')
  async function submit(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(form))
      })
      const data = await response.json()
      if (!response.ok || !data.token) return setError(data.error || 'Login failed.')
      localStorage.setItem('campusToken', data.token)
      setToken(data.token)
      navigate(from || '/', { replace: true })
    } catch {
      setError('Unable to reach login. Try again.')
    }
  }
  return (
    <section>
      <h2>Log in</h2>
      {from && <p>Log in to continue to {from}.</p>}
      <form onSubmit={submit}>
        <label>Email<input name="email" type="email" required /></label>
        <label>Password<input name="password" type="password" required /></label>
        {error && <p role="alert">{error}</p>}
        <button className="primary">Log in</button>
      </form>
      <p>Demo account: student@example.com / Lab123</p>
    </section>
  )
}
