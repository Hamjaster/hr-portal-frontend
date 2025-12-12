"use client"

import { useState } from "react"
import Sidebar from "./components/Sidebar"
import Header from "./components/Header"
import Dashboard from "./Dashboard"
import TenantManagement from "./TenantManagement"

export default function SuperAdminPortal() {
  const [currentView, setCurrentView] = useState<"dashboard" | "tenants">("dashboard")

  return (
    <div className="flex h-screen bg-background">
      <Sidebar currentView={currentView} onViewChange={setCurrentView} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto">
          {currentView === "dashboard" ? <Dashboard /> : <TenantManagement />}
        </main>
      </div>
    </div>
  )
}
