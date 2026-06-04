
import { useContext } from 'react'
import { Navigate } from '@tanstack/react-router'
import { AuthContext } from '../Context/AuthContext.jsx'

export default function PrivateRoute({ children, requiredRole }) {
  const { user, token } = useContext(AuthContext)

  if (!token) {
    return <Navigate to="/login" />
  }

  if (requiredRole && user?.role !== requiredRole) {
    return <Navigate to="/" />
  }

  return children
}