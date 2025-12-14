"use client"

import { useState } from "react"
import { ManagerSidebar } from "./manager-sidebar"
import { ManagerHeader } from "./manager-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Upload, Plus, Trash2, Save } from "lucide-react"

export function OrganizationSettings() {
    const [holidays, setHolidays] = useState([
        { id: 1, name: "New Year", date: "2024-01-01" },
        { id: 2, name: "Independence Day", date: "2024-07-04" },
        { id: 3, name: "Christmas", date: "2024-12-25" },
    ])

    const removeHoliday = (id) => {
        setHolidays(holidays.filter((h) => h.id !== id))
    }

    const addHoliday = () => {
        setHolidays([...holidays, { id: Date.now(), name: "", date: "" }])
    }

    return (
        <div className="flex h-screen bg-background">
            <ManagerSidebar />
            <div className="flex-1 ml-64">
                <ManagerHeader />
                <main className="p-6">
                    <div className="mb-6">
                        <h2 className="text-3xl font-bold tracking-tight text-foreground">Organization Settings</h2>
                        <p className="text-muted-foreground mt-1">Manage your organization's configuration and preferences</p>
                    </div>

                    <Tabs defaultValue="general" className="space-y-6">
                        <TabsList>
                            <TabsTrigger value="general">General</TabsTrigger>
                            <TabsTrigger value="smtp">SMTP Configuration</TabsTrigger>
                            <TabsTrigger value="holidays">Holidays</TabsTrigger>
                        </TabsList>

                        <TabsContent value="general">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Organization Details</CardTitle>
                                    <CardDescription>Update your organization's basic information</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <div className="space-y-2">
                                        <Label htmlFor="org-logo">Organization Logo</Label>
                                        <div className="flex items-center gap-4">
                                            <div className="h-20 w-20 rounded-lg border-2 border-dashed border-border flex items-center justify-center bg-muted">
                                                <Upload className="h-6 w-6 text-muted-foreground" />
                                            </div>
                                            <Button variant="outline" size="sm">
                                                <Upload className="h-4 w-4 mr-2" />
                                                Upload Logo
                                            </Button>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="org-name">Organization Name</Label>
                                        <Input id="org-name" placeholder="Enter organization name" defaultValue="Acme Corporation" />
                                    </div>

                                    <Separator />

                                    <div className="flex justify-end">
                                        <Button>
                                            <Save className="h-4 w-4 mr-2" />
                                            Save Changes
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        <TabsContent value="smtp">
                            <Card>
                                <CardHeader>
                                    <CardTitle>SMTP Configuration</CardTitle>
                                    <CardDescription>Configure email settings for sending notifications</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="grid gap-4 md:grid-cols-2">
                                        <div className="space-y-2">
                                            <Label htmlFor="smtp-host">SMTP Host</Label>
                                            <Input id="smtp-host" placeholder="smtp.example.com" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="smtp-port">SMTP Port</Label>
                                            <Input id="smtp-port" placeholder="587" type="number" />
                                        </div>
                                    </div>

                                    <div className="grid gap-4 md:grid-cols-2">
                                        <div className="space-y-2">
                                            <Label htmlFor="smtp-username">Username</Label>
                                            <Input id="smtp-username" placeholder="user@example.com" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="smtp-password">Password</Label>
                                            <Input id="smtp-password" type="password" placeholder="••••••••" />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="smtp-from">From Email Address</Label>
                                        <Input id="smtp-from" placeholder="noreply@example.com" />
                                    </div>

                                    <Separator />

                                    <div className="flex gap-2">
                                        <Button variant="outline">Test Connection</Button>
                                        <Button>
                                            <Save className="h-4 w-4 mr-2" />
                                            Save Configuration
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        <TabsContent value="holidays">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Holiday Management</CardTitle>
                                    <CardDescription>
                                        Define holidays for the year. These apply to all employees and don't deduct from leave quota.
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="space-y-3">
                                        {holidays.map((holiday) => (
                                            <div key={holiday.id} className="flex items-center gap-3">
                                                <Input placeholder="Holiday name" defaultValue={holiday.name} className="flex-1" />
                                                <Input type="date" defaultValue={holiday.date} className="w-48" />
                                                <Button variant="ghost" size="icon" onClick={() => removeHoliday(holiday.id)}>
                                                    <Trash2 className="h-4 w-4 text-destructive" />
                                                </Button>
                                            </div>
                                        ))}
                                    </div>

                                    <Button variant="outline" onClick={addHoliday} className="w-full bg-transparent">
                                        <Plus className="h-4 w-4 mr-2" />
                                        Add Holiday
                                    </Button>

                                    <Separator />

                                    <div className="flex justify-end">
                                        <Button>
                                            <Save className="h-4 w-4 mr-2" />
                                            Save Holidays
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>
                    </Tabs>
                </main>
            </div>
        </div>
    )
}
