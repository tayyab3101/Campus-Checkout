import React from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'

export default function PrivateRoute({ token }) {
  const from = useLocation().pathname
  return token === 'campus-demo'
    ? <Outlet />
    : <Navigate to="/login" state={{ from }} replace />
}
