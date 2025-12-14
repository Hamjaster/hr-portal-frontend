import { Routes, Route, Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import './App.css'
import Login from './pages/Login'
import SuperAdminPortal from './portals/SuperAdmin/SuperAdminPortal'
import ManagerPortal from './portals/Manager/ManagerPortal'
import { Toaster } from './components/ui/toaster'

// Protected Route component
function ProtectedRoute({ children, requiredRole = null }) {
  const { isAuthenticated, user } = useSelector((state) => state.auth)

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  // if (requiredRole && user?.role !== requiredRole) {
  //   return <Navigate to="/dashboard" replace />
  // }

  return children
}

function App() {
  return (
    <>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/super-admin/*"
          element={
            <ProtectedRoute requiredRole="SUPER_ADMIN">
              <SuperAdminPortal />
            </ProtectedRoute>
          }
        />
        <Route
          path="/manager/*"
          element={
            <ProtectedRoute requiredRole="MANAGER">
              <ManagerPortal />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <div className="p-6">
                <h1 className="text-2xl font-bold">Dashboard</h1>
                <p className="text-muted-foreground mt-2">Welcome to your dashboard</p>
              </div>
            </ProtectedRoute>
          }
        />
        <Route path="/" element={<Navigate to="/login" replace />} />
      </Routes>
      <Toaster />
    </>
  )
}

export default App

