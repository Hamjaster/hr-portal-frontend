"use client"

import { useState } from "react"
import { Link } from "react-router-dom"
import { ManagerSidebar } from "./manager-sidebar"
import { ManagerHeader } from "./manager-header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Checkbox } from "@/components/ui/checkbox"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Plus, Search, MoreVertical, Mail, Eye } from "lucide-react"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const employees = [
    {
        id: "1",
        name: "John Doe",
        email: "john.doe@company.com",
        department: "Product Design",
        role: "Senior Product Designer",
        status: "active",
        joinDate: "2021-03-12",
    },
    {
        id: "2",
        name: "Jane Smith",
        email: "jane.smith@company.com",
        department: "Engineering",
        role: "Software Engineer",
        status: "active",
        joinDate: "2022-01-15",
    },
    {
        id: "3",
        name: "Mike Johnson",
        email: "mike.j@company.com",
        department: "Marketing",
        role: "Marketing Manager",
        status: "active",
        joinDate: "2020-11-08",
    },
    {
        id: "4",
        name: "Sarah Williams",
        email: "sarah.w@company.com",
        department: "Sales",
        role: "Sales Representative",
        status: "active",
        joinDate: "2023-06-20",
    },
]

export function EmployeeManagement() {
    const [selectedEmployees, setSelectedEmployees] = useState([])
    const [searchQuery, setSearchQuery] = useState("")
    const [assignManagerOpen, setAssignManagerOpen] = useState(false)

    const toggleEmployee = (id) => {
        setSelectedEmployees((prev) => (prev.includes(id) ? prev.filter((e) => e !== id) : [...prev, id]))
    }

    const toggleAll = () => {
        setSelectedEmployees((prev) => (prev.length === employees.length ? [] : employees.map((e) => e.id)))
    }

    return (
        <div className="flex h-screen bg-background">
            <ManagerSidebar />
            <div className="flex-1 ml-64">
                <ManagerHeader />
                <main className="p-6">
                    <div className="mb-6 flex items-center justify-between">
                        <div>
                            <h2 className="text-3xl font-bold tracking-tight text-foreground">Employee Management</h2>
                            <p className="text-muted-foreground mt-1">Manage and enroll employees in your organization</p>
                        </div>
                        <div className="flex gap-2">
                            <Link to="/manager/employees/onboard">
                                <Button>
                                    <Plus className="h-4 w-4 mr-2" />
                                    Enroll Employee
                                </Button>
                            </Link>
                        </div>
                    </div>

                    <div className="rounded-lg border border-border bg-card">
                        <div className="p-4 border-b border-border">
                            <div className="flex items-center justify-between gap-4">
                                <div className="relative flex-1">
                                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                    <Input
                                        placeholder="Search employees..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="pl-9"
                                    />
                                </div>
                                {selectedEmployees.length > 0 && (
                                    <Dialog open={assignManagerOpen} onOpenChange={setAssignManagerOpen}>
                                        <DialogTrigger asChild>
                                            <Button variant="outline">Assign Reporting Manager ({selectedEmployees.length})</Button>
                                        </DialogTrigger>
                                        <DialogContent>
                                            <DialogHeader>
                                                <DialogTitle>Assign Reporting Manager</DialogTitle>
                                                <DialogDescription>Select a manager for the selected employees</DialogDescription>
                                            </DialogHeader>
                                            <div className="space-y-4 py-4">
                                                <div className="space-y-2">
                                                    <Label>Reporting Manager</Label>
                                                    <Select>
                                                        <SelectTrigger>
                                                            <SelectValue placeholder="Select a manager" />
                                                        </SelectTrigger>
                                                        <SelectContent>
                                                            <SelectItem value="sarah">Sarah Jenkins</SelectItem>
                                                            <SelectItem value="mike">Mike Johnson</SelectItem>
                                                            <SelectItem value="emma">Emma Davis</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                </div>
                                                <div className="flex justify-end gap-2">
                                                    <Button variant="outline" onClick={() => setAssignManagerOpen(false)}>
                                                        Cancel
                                                    </Button>
                                                    <Button onClick={() => setAssignManagerOpen(false)}>Assign</Button>
                                                </div>
                                            </div>
                                        </DialogContent>
                                    </Dialog>
                                )}
                            </div>
                        </div>

                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-12">
                                        <Checkbox checked={selectedEmployees.length === employees.length} onCheckedChange={toggleAll} />
                                    </TableHead>
                                    <TableHead>Employee</TableHead>
                                    <TableHead>Department</TableHead>
                                    <TableHead>Role</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Join Date</TableHead>
                                    <TableHead className="w-12"></TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {employees.map((employee) => (
                                    <TableRow key={employee.id}>
                                        <TableCell>
                                            <Checkbox
                                                checked={selectedEmployees.includes(employee.id)}
                                                onCheckedChange={() => toggleEmployee(employee.id)}
                                            />
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex items-center gap-3">
                                                <Avatar className="h-8 w-8">
                                                    <AvatarImage src={`/placeholder-32px.png?height=32&width=32`} />
                                                    <AvatarFallback>
                                                        {employee.name
                                                            .split(" ")
                                                            .map((n) => n[0])
                                                            .join("")}
                                                    </AvatarFallback>
                                                </Avatar>
                                                <div>
                                                    <div className="font-medium text-foreground">{employee.name}</div>
                                                    <div className="text-sm text-muted-foreground">{employee.email}</div>
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <span className="text-sm text-foreground">{employee.department}</span>
                                        </TableCell>
                                        <TableCell>
                                            <span className="text-sm text-muted-foreground">{employee.role}</span>
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant="success">Active</Badge>
                                        </TableCell>
                                        <TableCell>
                                            <span className="text-sm text-muted-foreground">{employee.joinDate}</span>
                                        </TableCell>
                                        <TableCell>
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button variant="ghost" size="icon">
                                                        <MoreVertical className="h-4 w-4" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end">
                                                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                                    <DropdownMenuSeparator />
                                                    <DropdownMenuItem asChild>
                                                        <Link to={`/manager/employees/${employee.id}`}>
                                                            <Eye className="h-4 w-4 mr-2" />
                                                            View Details
                                                        </Link>
                                                    </DropdownMenuItem>
                                                    <DropdownMenuItem>
                                                        <Mail className="h-4 w-4 mr-2" />
                                                        Send Invite
                                                    </DropdownMenuItem>
                                                    <DropdownMenuSeparator />
                                                    <DropdownMenuItem className="text-destructive">Deactivate</DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>

                        <div className="p-4 border-t border-border">
                            <div className="flex items-center justify-between text-sm text-muted-foreground">
                                <span>
                                    Showing 1 to {employees.length} of {employees.length} employees
                                </span>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    )
}
