"use client"

import { useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { LayoutDashboard, Users, Settings, ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

const navigation = [
    { name: "Dashboard", href: "/manager", icon: LayoutDashboard },
    { name: "Employees", href: "/manager/employees", icon: Users },
    { name: "Organization Settings", href: "/manager/org", icon: Settings },
]

export function ManagerSidebar() {
    const [collapsed, setCollapsed] = useState(false)
    const location = useLocation()
    const pathname = location.pathname

    return (
        <aside
            className={cn(
                "fixed left-0 top-0 z-40 h-screen border-r border-border bg-card transition-all duration-300",
                collapsed ? "w-16" : "w-64",
            )}
        >
            <div className="flex h-16 items-center justify-between px-4 border-b border-border">
                {!collapsed && (
                    <div className="flex items-center gap-2">
                        <div className="h-8 w-8 rounded-lg bg-primary" />
                        <span className="font-semibold text-lg text-foreground">Henrietta</span>
                    </div>
                )}
                <Button variant="ghost" size="icon" onClick={() => setCollapsed(!collapsed)} className="h-8 w-8">
                    {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
                </Button>
            </div>

            <div className="flex flex-col gap-1 p-4">
                <p className={cn("text-xs font-medium text-muted-foreground mb-2", collapsed && "hidden")}>Manager Portal</p>
                {navigation.map((item) => {
                    const isActive =
                        item.name === "Dashboard"
                            ? pathname === item.href // Active only when exactly "/manager"
                            : pathname.startsWith(item.href + "/") || pathname === item.href
                    return (
                        <Link
                            key={item.name}
                            to={item.href}
                            className={cn(
                                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                                isActive
                                    ? "bg-primary text-primary-foreground"
                                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                            )}
                        >
                            <item.icon className="h-5 w-5 flex-shrink-0" />
                            {!collapsed && <span>{item.name}</span>}
                        </Link>
                    )
                })}
            </div>
        </aside>
    )
}
