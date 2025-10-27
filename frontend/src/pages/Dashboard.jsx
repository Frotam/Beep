import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getUser, logout } from '../services/api.js'

export default function Dashboard() {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)

  useEffect(() => {
    setUser(getUser())
  }, [])

  function doLogout() {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="container">
      <div className="card">
        <h1 className="title">Dashboard</h1>
        <p className="subtitle">
          {user ? `Hello, ${user.name || user.email}` : 'You are logged in.'}
        </p>
        <button className="btn outline" onClick={doLogout}>Log out</button>
      </div>
    </div>
  )
}
