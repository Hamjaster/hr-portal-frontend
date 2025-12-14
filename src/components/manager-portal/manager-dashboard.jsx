"use client"

import { ManagerSidebar } from "./manager-sidebar"
import { ManagerHeader } from "./manager-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, UserCheck, Clock, Calendar } from "lucide-react"

const stats = [
    {
        title: "Total Employees",
        value: "124",
        icon: Users,
        description: "8 new this month",
        color: "text-blue-600",
    },
    {
        title: "Active Employees",
        value: "118",
        icon: UserCheck,
        description: "95% of total",
        color: "text-green-600",
    },
    {
        title: "Pending Leave Requests",
        value: "12",
        icon: Clock,
        description: "Requires approval",
        color: "text-orange-600",
    },
    {
        title: "Upcoming Holidays",
        value: "3",
        icon: Calendar,
        description: "Next 30 days",
        color: "text-purple-600",
    },
]

export function ManagerDashboard() {
    return (
        <div className="flex h-screen bg-background">
            <ManagerSidebar />
            <div className="flex-1 ml-64">
                <ManagerHeader />
                <main className="p-6">
                    <div className="mb-6">
                        <h2 className="text-3xl font-bold tracking-tight text-foreground">Dashboard</h2>
                        <p className="text-muted-foreground mt-1">Overview of your organization's key metrics</p>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                        {stats.map((stat) => (
                            <Card key={stat.title}>
                                <CardHeader className="flex flex-row items-center justify-between pb-2">
                                    <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                                    <stat.icon className={cn("h-5 w-5", stat.color)} />
                                </CardHeader>
                                <CardContent>
                                    <div className="text-3xl font-bold text-foreground">{stat.value}</div>
                                    <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </main>
            </div>
        </div>
    )
}

function cn(...classes) {
    return classes.filter(Boolean).join(" ")
}
