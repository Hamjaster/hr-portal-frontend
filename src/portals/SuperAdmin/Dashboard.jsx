import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Building2, Users, CheckCircle, AlertCircle } from "lucide-react"
import StatCard from "./components/stat-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { fetchDashboardStats } from "@/store/slices/tenantSlice"

export default function Dashboard() {
  const dispatch = useDispatch()
  const { dashboardStats, isLoading } = useSelector((state) => state.tenants)

  useEffect(() => {
    dispatch(fetchDashboardStats())
  }, [dispatch])

  const stats = dashboardStats
    ? [
      {
        title: "Total Tenants",
        value: String(dashboardStats.stats?.totalTenants || 0),
        subtitle: "Active organizations",
        icon: Building2,
        color: "blue",
      },
      {
        title: "Total Users",
        value: String(dashboardStats.stats?.totalUsers || 0).replace(/\B(?=(\d{3})+(?!\d))/g, ","),
        subtitle: "Across all tenants",
        icon: Users,
        color: "green",
      },
      {
        title: "Active Licenses",
        value: String(dashboardStats.stats?.activeLicenses || 0),
        subtitle: `${dashboardStats.stats?.expiringSoon || 0} expiring soon`,
        icon: CheckCircle,
        color: "teal",
      },
      {
        title: "Pending Actions",
        value: String(dashboardStats.stats?.pendingActions || 0),
        subtitle: "Require attention",
        icon: AlertCircle,
        color: "orange",
      },
    ]
    : []

  const formatTimeAgo = (timestamp) => {
    const now = new Date()
    const past = new Date(timestamp)
    const diffMs = now - past
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMs / 3600000)
    const diffDays = Math.floor(diffMs / 86400000)

    if (diffMins < 60) return `${diffMins} minute${diffMins !== 1 ? "s" : ""} ago`
    if (diffHours < 24) return `${diffHours} hour${diffHours !== 1 ? "s" : ""} ago`
    return `${diffDays} day${diffDays !== 1 ? "s" : ""} ago`
  }

  const calculateDaysUntilExpiry = (expiryDate) => {
    const now = new Date()
    const expiry = new Date(expiryDate)
    const diffMs = expiry - now
    return Math.ceil(diffMs / 86400000)
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground text-balance">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Overview of your multi-tenant HR portal</p>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          <span className="ml-3 text-muted-foreground">Loading dashboard...</span>
        </div>
      ) : (
        <>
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
                  {dashboardStats?.recentActivities && dashboardStats.recentActivities.length > 0 ? (
                    dashboardStats.recentActivities.map((activity, index) => (
                      <div key={index} className="flex items-start gap-3 pb-4 border-b last:border-0 last:pb-0">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-foreground">{activity.description}</p>
                          <p className="text-xs text-muted-foreground">
                            {activity.user?.email} • {activity.user?.role}
                          </p>
                        </div>
                        <span className="text-xs text-muted-foreground">{formatTimeAgo(activity.timestamp)}</span>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-muted-foreground text-center py-4">No recent activity</p>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Expiring Licenses</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {dashboardStats?.expiringLicenses && dashboardStats.expiringLicenses.length > 0 ? (
                    dashboardStats.expiringLicenses.map((license, index) => {
                      const daysUntilExpiry = license.daysUntilExpiry || calculateDaysUntilExpiry(license.licenseExpiry)
                      return (
                        <div key={index} className="flex items-center justify-between pb-4 border-b last:border-0 last:pb-0">
                          <div>
                            <p className="text-sm font-medium text-foreground">{license.name}</p>
                            <p className="text-xs text-muted-foreground">
                              Expires: {new Date(license.licenseExpiry).toLocaleDateString()}
                            </p>
                          </div>
                          <Badge variant={daysUntilExpiry <= 15 ? "destructive" : "secondary"} className="shrink-0">
                            {daysUntilExpiry} days
                          </Badge>
                        </div>
                      )
                    })
                  ) : (
                    <p className="text-sm text-muted-foreground text-center py-4">No expiring licenses</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  )
}

