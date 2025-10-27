import { Navigate, useLocation } from 'react-router-dom'
import { getActor } from '../services/api'

export default function ProtectedRoute({ children, requiredRole }) {
  const token = localStorage.getItem('token')
  const location = useLocation()
  const actor = getActor()

  if (!token) {
    // Redirect to appropriate login based on the route
    if (location.pathname.includes('/company/')) {
      return <Navigate to="/company/login" replace state={{ from: location }} />
    } else if (location.pathname.includes('/employee/')) {
      return <Navigate to="/employee/login" replace state={{ from: location }} />
    }
    return <Navigate to="/company/login" replace state={{ from: location }} />
  }

  // Check role if required
  if (requiredRole && actor?.role !== requiredRole) {
    if (requiredRole === 'company') {
      return <Navigate to="/company/login" replace state={{ from: location }} />
    } else if (requiredRole === 'employee') {
      return <Navigate to="/employee/login" replace state={{ from: location }} />
    }
  }

  return children
}
