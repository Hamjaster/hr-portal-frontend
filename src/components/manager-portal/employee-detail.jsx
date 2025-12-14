"use client"

import { useState } from "react"
import { Link } from "react-router-dom"
import { ManagerSidebar } from "./manager-sidebar"
import { ManagerHeader } from "./manager-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
    Mail,
    MessageSquare,
    ChevronLeft,
    ChevronRight,
    Umbrella,
    Stethoscope,
    Clock,
    Edit,
    Calendar,
    Download,
    MoreVertical,
} from "lucide-react"

const leaveHistory = [
    {
        id: 1,
        dateRange: "Nov 24 - Nov 26",
        year: "2023",
        type: "Annual Leave",
        duration: "3 days",
        status: "pending",
        approver: "Sarah J.",
    },
    {
        id: 2,
        dateRange: "Oct 12 - Oct 12",
        year: "2023",
        type: "Sick Leave",
        duration: "1 day",
        status: "approved",
        approver: "Sarah J.",
    },
    {
        id: 3,
        dateRange: "Aug 05 - Aug 15",
        year: "2023",
        type: "Annual Leave",
        duration: "10 days",
        status: "approved",
        approver: "Sarah J.",
    },
    {
        id: 4,
        dateRange: "Jun 01 - Jun 02",
        year: "2023",
        type: "Unpaid Leave",
        duration: "2 days",
        status: "rejected",
        approver: "Sarah J.",
    },
]

export function EmployeeDetail({ employeeId }) {
    const [activeTab, setActiveTab] = useState("leave-management")

    return (
        <div className="flex h-screen bg-background">
            <ManagerSidebar />
            <div className="flex-1 ml-64 flex overflow-hidden">
                <ManagerHeader />

                {/* Left Profile Sidebar */}
                <aside className="w-80 border-r border-border bg-card overflow-y-auto mt-16">
                    <div className="p-6">
                        <div className="flex flex-col items-center text-center">
                            <div className="relative">
                                <Avatar className="h-32 w-32">
                                    <AvatarImage src="/placeholder.svg?height=128&width=128" />
                                    <AvatarFallback className="text-2xl">JD</AvatarFallback>
                                </Avatar>
                                <div className="absolute bottom-1 right-1 h-4 w-4 rounded-full bg-green-500 border-2 border-card" />
                            </div>
                            <h3 className="mt-4 text-xl font-semibold text-foreground">John Doe</h3>
                            <p className="text-sm text-muted-foreground mt-1">Senior Product Designer</p>

                            <div className="flex gap-2 mt-4 w-full">
                                <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                                    <Mail className="h-4 w-4 mr-2" />
                                    Email
                                </Button>
                                <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                                    <MessageSquare className="h-4 w-4 mr-2" />
                                    Slack
                                </Button>
                            </div>
                        </div>

                        <Separator className="my-6" />

                        <div className="space-y-4 text-sm">
                            <div>
                                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">Reports To</p>
                                <div className="flex items-center gap-2">
                                    <Avatar className="h-6 w-6">
                                        <AvatarImage src="/placeholder.svg?height=24&width=24" />
                                        <AvatarFallback className="text-xs">SJ</AvatarFallback>
                                    </Avatar>
                                    <span className="text-foreground font-medium">Sarah Jenkins</span>
                                </div>
                            </div>

                            <div>
                                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">Department</p>
                                <p className="text-foreground font-medium">Product Design</p>
                            </div>

                            <div>
                                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">Employee ID</p>
                                <p className="text-foreground font-medium">#Henrietta-492</p>
                            </div>

                            <div>
                                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">Joined</p>
                                <p className="text-foreground font-medium">March 12, 2021</p>
                            </div>
                        </div>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="flex-1 overflow-y-auto mt-16">
                    <div className="p-6">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                            <Link to="/manager/employees" className="hover:text-foreground">
                                Team
                            </Link>
                            <span>/</span>
                            <span>Design</span>
                            <span>/</span>
                            <span className="text-foreground">John Doe</span>
                        </div>

                        <div className="flex items-center justify-between mb-6">
                            <h1 className="text-3xl font-bold text-foreground">Leave Management</h1>
                            <div className="flex gap-2">
                                <Button variant="outline">
                                    <Edit className="h-4 w-4 mr-2" />
                                    Edit Profile
                                </Button>
                                <Button>
                                    <Plus className="h-4 w-4 mr-2" />
                                    Request Leave
                                </Button>
                            </div>
                        </div>

                        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
                            <TabsList>
                                <TabsTrigger value="overview">Overview</TabsTrigger>
                                <TabsTrigger value="personal-details">Personal Details</TabsTrigger>
                                <TabsTrigger value="documents">Documents</TabsTrigger>
                                <TabsTrigger value="leave-management">Leave Management</TabsTrigger>
                                <TabsTrigger value="payroll">Payroll</TabsTrigger>
                            </TabsList>

                            <TabsContent value="leave-management" className="space-y-6">
                                <div className="grid gap-6 md:grid-cols-3">
                                    <Card>
                                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                                            <CardTitle className="text-sm font-medium text-muted-foreground">Annual Leave</CardTitle>
                                            <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                                                <Umbrella className="h-5 w-5 text-blue-600" />
                                            </div>
                                        </CardHeader>
                                        <CardContent>
                                            <div className="text-3xl font-bold text-foreground">
                                                12<span className="text-lg text-muted-foreground"> / 20 days</span>
                                            </div>
                                            <div className="mt-3 h-2 rounded-full bg-muted">
                                                <div className="h-full w-[60%] rounded-full bg-blue-600" />
                                            </div>
                                            <p className="text-xs text-muted-foreground mt-2">8 days used</p>
                                        </CardContent>
                                    </Card>

                                    <Card>
                                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                                            <CardTitle className="text-sm font-medium text-muted-foreground">Sick Leave</CardTitle>
                                            <div className="h-10 w-10 rounded-full bg-red-100 flex items-center justify-center">
                                                <Stethoscope className="h-5 w-5 text-red-600" />
                                            </div>
                                        </CardHeader>
                                        <CardContent>
                                            <div className="text-3xl font-bold text-foreground">
                                                5<span className="text-lg text-muted-foreground"> days left</span>
                                            </div>
                                            <div className="mt-3 h-2 rounded-full bg-muted">
                                                <div className="h-full w-[85%] rounded-full bg-red-600" />
                                            </div>
                                            <p className="text-xs text-muted-foreground mt-2">High usage warning</p>
                                        </CardContent>
                                    </Card>

                                    <Card>
                                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                                            <CardTitle className="text-sm font-medium text-muted-foreground">Compensatory</CardTitle>
                                            <div className="h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center">
                                                <Clock className="h-5 w-5 text-purple-600" />
                                            </div>
                                        </CardHeader>
                                        <CardContent>
                                            <div className="text-3xl font-bold text-foreground">
                                                2<span className="text-lg text-muted-foreground"> days accrued</span>
                                            </div>
                                            <p className="text-xs text-muted-foreground mt-5">
                                                Accrued from overtime work on weekends. Expires Dec 31st.
                                            </p>
                                        </CardContent>
                                    </Card>
                                </div>

                                <Card>
                                    <CardHeader>
                                        <div className="flex items-center justify-between">
                                            <CardTitle>Leave History</CardTitle>
                                            <div className="flex gap-2">
                                                <Select defaultValue="2023">
                                                    <SelectTrigger className="w-40">
                                                        <Calendar className="h-4 w-4 mr-2" />
                                                        <SelectValue />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        <SelectItem value="2023">This Year (2023)</SelectItem>
                                                        <SelectItem value="2022">2022</SelectItem>
                                                        <SelectItem value="2021">2021</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                                <Select defaultValue="all">
                                                    <SelectTrigger className="w-40">
                                                        <SelectValue />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        <SelectItem value="all">All Types</SelectItem>
                                                        <SelectItem value="annual">Annual Leave</SelectItem>
                                                        <SelectItem value="sick">Sick Leave</SelectItem>
                                                        <SelectItem value="unpaid">Unpaid Leave</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                                <Button variant="outline" size="icon">
                                                    <Download className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <Table>
                                            <TableHeader>
                                                <TableRow>
                                                    <TableHead>Date Range</TableHead>
                                                    <TableHead>Type</TableHead>
                                                    <TableHead>Duration</TableHead>
                                                    <TableHead>Status</TableHead>
                                                    <TableHead>Approver</TableHead>
                                                    <TableHead className="w-12"></TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                {leaveHistory.map((leave) => (
                                                    <TableRow key={leave.id}>
                                                        <TableCell>
                                                            <div className="font-medium text-foreground">{leave.dateRange}</div>
                                                            <div className="text-xs text-muted-foreground">{leave.year}</div>
                                                        </TableCell>
                                                        <TableCell>
                                                            <span className="text-sm text-foreground">{leave.type}</span>
                                                        </TableCell>
                                                        <TableCell>
                                                            <span className="text-sm text-muted-foreground">{leave.duration}</span>
                                                        </TableCell>
                                                        <TableCell>
                                                            <Badge
                                                                variant={
                                                                    leave.status === "approved"
                                                                        ? "success"
                                                                        : leave.status === "pending"
                                                                            ? "warning"
                                                                            : "destructive"
                                                                }
                                                            >
                                                                {leave.status}
                                                            </Badge>
                                                        </TableCell>
                                                        <TableCell>
                                                            <div className="flex items-center gap-2">
                                                                <Avatar className="h-6 w-6">
                                                                    <AvatarImage src="/placeholder.svg?height=24&width=24" />
                                                                    <AvatarFallback className="text-xs">SJ</AvatarFallback>
                                                                </Avatar>
                                                                <span className="text-sm text-foreground">{leave.approver}</span>
                                                            </div>
                                                        </TableCell>
                                                        <TableCell>
                                                            <Button variant="ghost" size="icon">
                                                                <MoreVertical className="h-4 w-4" />
                                                            </Button>
                                                        </TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>

                                        <div className="flex items-center justify-between mt-4 text-sm text-muted-foreground">
                                            <span>Showing 1 to 4 of 24 records</span>
                                            <div className="flex gap-1">
                                                <Button variant="outline" size="icon" className="h-8 w-8 bg-transparent">
                                                    <ChevronLeft className="h-4 w-4" />
                                                </Button>
                                                <Button variant="default" size="icon" className="h-8 w-8">
                                                    1
                                                </Button>
                                                <Button variant="outline" size="icon" className="h-8 w-8 bg-transparent">
                                                    2
                                                </Button>
                                                <Button variant="outline" size="icon" className="h-8 w-8 bg-transparent">
                                                    3
                                                </Button>
                                                <Button variant="outline" size="icon" className="h-8 w-8 bg-transparent">
                                                    <ChevronRight className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </TabsContent>

                            <TabsContent value="overview">
                                <Card>
                                    <CardContent className="pt-6">
                                        <p className="text-muted-foreground">Overview content coming soon...</p>
                                    </CardContent>
                                </Card>
                            </TabsContent>

                            <TabsContent value="personal-details">
                                <Card>
                                    <CardContent className="pt-6">
                                        <p className="text-muted-foreground">Personal details content coming soon...</p>
                                    </CardContent>
                                </Card>
                            </TabsContent>

                            <TabsContent value="documents">
                                <Card>
                                    <CardContent className="pt-6">
                                        <p className="text-muted-foreground">Documents content coming soon...</p>
                                    </CardContent>
                                </Card>
                            </TabsContent>

                            <TabsContent value="payroll">
                                <Card>
                                    <CardContent className="pt-6">
                                        <p className="text-muted-foreground">Payroll content coming soon...</p>
                                    </CardContent>
                                </Card>
                            </TabsContent>
                        </Tabs>
                    </div>
                </main>
            </div>
        </div>
    )
}

function Plus({ className }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            <path d="M5 12h14" />
            <path d="M12 5v14" />
        </svg>
    )
}
