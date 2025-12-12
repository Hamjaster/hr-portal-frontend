"use client"

import { Building2, LayoutDashboard, Users, Settings } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

interface SidebarProps {
  currentView: "dashboard" | "tenants"
  onViewChange: (view: "dashboard" | "tenants") => void
}

export default function Sidebar({ currentView, onViewChange }: SidebarProps) {
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "tenants", label: "Tenant Management", icon: Building2 },
  ]

  return (
    <aside className="w-64 bg-card border-r border-border flex flex-col">
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
            <Users className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-semibold text-lg text-foreground">HR Portal</span>
        </div>
        <p className="text-xs text-muted-foreground mt-1">Super Admin</p>
      </div>

      <nav className="flex-1 p-4">
        <ul className="space-y-1">
          {menuItems.map((item) => (
            <li key={item.id}>
              <Button
                onClick={() => onViewChange(item.id as "dashboard" | "tenants")}
                variant={currentView === item.id ? "default" : "ghost"}
                className="w-full justify-start gap-3"
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </Button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-4">
        <Separator className="mb-4" />
        <Button variant="ghost" className="w-full justify-start gap-3">
          <Settings className="w-5 h-5" />
          Settings
        </Button>
      </div>
    </aside>
  )
}
