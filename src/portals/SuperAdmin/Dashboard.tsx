"use client"

import { Building2, Users, CheckCircle, AlertCircle } from "lucide-react"
import StatCard from "./components/stat-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function Dashboard() {
  const stats = [
    {
      title: "Total Tenants",
      value: "48",
      subtitle: "Active organizations",
      icon: Building2,
      color: "blue" as const,
    },
    {
      title: "Total Users",
      value: "1,248",
      subtitle: "Across all tenants",
      icon: Users,
      color: "green" as const,
    },
    {
      title: "Active Licenses",
      value: "42",
      subtitle: "6 expiring soon",
      icon: CheckCircle,
      color: "teal" as const,
    },
    {
      title: "Pending Actions",
      value: "12",
      subtitle: "Require attention",
      icon: AlertCircle,
      color: "orange" as const,
    },
  ]

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground text-balance">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Overview of your multi-tenant HR portal</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { action: "New tenant created", tenant: "Acme Corp", time: "2 hours ago" },
                { action: "License renewed", tenant: "Tech Solutions Inc", time: "5 hours ago" },
                { action: "Tenant updated", tenant: "Global Enterprises", time: "1 day ago" },
                { action: "New tenant created", tenant: "StartUp LLC", time: "2 days ago" },
              ].map((activity, index) => (
                <div key={index} className="flex items-start gap-3 pb-4 border-b last:border-0 last:pb-0">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{activity.action}</p>
                    <p className="text-sm text-muted-foreground">{activity.tenant}</p>
                  </div>
                  <span className="text-xs text-muted-foreground">{activity.time}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Expiring Licenses</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { tenant: "Tech Solutions Inc", expires: "Dec 25, 2024", days: 13 },
                { tenant: "Global Enterprises", expires: "Dec 30, 2024", days: 18 },
                { tenant: "Innovation Labs", expires: "Jan 5, 2025", days: 24 },
                { tenant: "Creative Agency", expires: "Jan 12, 2025", days: 31 },
              ].map((license, index) => (
                <div key={index} className="flex items-center justify-between pb-4 border-b last:border-0 last:pb-0">
                  <div>
                    <p className="text-sm font-medium text-foreground">{license.tenant}</p>
                    <p className="text-xs text-muted-foreground">Expires: {license.expires}</p>
                  </div>
                  <Badge variant={license.days <= 15 ? "destructive" : "secondary"} className="shrink-0">
                    {license.days} days
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
