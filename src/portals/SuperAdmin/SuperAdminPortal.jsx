import { Routes, Route, useNavigate, useLocation } from "react-router-dom"
import Sidebar from "./components/Sidebar"
import Header from "./components/Header"
import Dashboard from "./Dashboard"
import TenantManagement from "./TenantManagement"

export default function SuperAdminPortal() {
  const location = useLocation()
  const navigate = useNavigate()
  
  // Get current view from pathname
  const currentView = location.pathname.includes('/tenants') ? 'tenants' : 'dashboard'

  const handleViewChange = (view) => {
    if (view === 'dashboard') {
      navigate('/super-admin')
    } else {
      navigate('/super-admin/tenants')
    }
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar currentView={currentView} onViewChange={handleViewChange} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/tenants" element={<TenantManagement />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}

