"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { ManagerSidebar } from "./manager-sidebar"
import { ManagerHeader } from "./manager-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Check, User, Briefcase, Building, FileText, CheckCircle, Save, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

const steps = [
    { id: 1, name: "Personal Details", icon: User, status: "current" },
    { id: 2, name: "Job Information", icon: Briefcase, status: "upcoming" },
    { id: 3, name: "Tax & Banking", icon: Building, status: "upcoming" },
    { id: 4, name: "Document Upload", icon: FileText, status: "upcoming" },
    { id: 5, name: "Review & Sign", icon: CheckCircle, status: "upcoming" },
]

export function EmployeeOnboarding() {
    const navigate = useNavigate()
    const [currentStep, setCurrentStep] = useState(1)
    const [formData, setFormData] = useState({
        firstName: "Alex",
        lastName: "Smith",
        email: "alex.smith@company.com",
        phone: "+1 (555) 000-0000",
        dob: "",
        gender: "",
        maritalStatus: "",
        street: "123 Main St, Apt 4B",
        city: "New York",
        state: "NY",
        zip: "10001",
    })

    const progress = (currentStep / steps.length) * 100

    const handleNext = () => {
        if (currentStep < steps.length) {
            setCurrentStep(currentStep + 1)
        }
    }

    const handlePrevious = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1)
        }
    }

    return (
        <div className="flex h-screen bg-background">
            <ManagerSidebar />
            <div className="flex-1 ml-64">
                <ManagerHeader />
                <div className="flex">
                    
                {/* Left Progress Sidebar */}
                <aside className="w-72 border-r border-border bg-card overflow-y-auto">
                    <div className="p-6">
                        <div className="mb-6">
                            <h3 className="font-semibold text-foreground mb-1">Onboarding Steps</h3>
                            <p className="text-sm text-muted-foreground">Alex Smith - Senior Designer</p>
                        </div>

                        <div className="mb-6">
                            <div className="flex items-center justify-between text-sm mb-2">
                                <span className="font-medium text-foreground">PROGRESS</span>
                                <span className="font-medium text-primary">{Math.round(progress)}%</span>
                            </div>
                            <div className="h-2 rounded-full bg-muted">
                                <div
                                    className="h-full rounded-full bg-primary transition-all duration-300"
                                    style={{ width: `${progress}%` }}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            {steps.map((step, index) => {
                                const isCompleted = index + 1 < currentStep
                                const isCurrent = index + 1 === currentStep
                                const isPending = index + 1 > currentStep

                                return (
                                    <div
                                        key={step.id}
                                        className={cn(
                                            "flex items-start gap-3 p-3 rounded-lg transition-colors",
                                            isCurrent && "bg-primary/10 border border-primary",
                                        )}
                                    >
                                        <div
                                            className={cn(
                                                "flex-shrink-0 h-10 w-10 rounded-full flex items-center justify-center transition-colors",
                                                isCompleted && "bg-primary text-primary-foreground",
                                                isCurrent && "bg-primary text-primary-foreground",
                                                isPending && "bg-muted text-muted-foreground",
                                            )}
                                        >
                                            {isCompleted ? <Check className="h-5 w-5" /> : <step.icon className="h-5 w-5" />}
                                        </div>
                                        <div className="flex-1 pt-1">
                                            <p
                                                className={cn(
                                                    "font-medium text-sm",
                                                    isCurrent && "text-primary",
                                                    isCompleted && "text-foreground",
                                                    isPending && "text-muted-foreground",
                                                )}
                                            >
                                                {step.name}
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                {isCompleted ? "Completed" : isCurrent ? "In Progress" : "Pending"}
                                            </p>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>

                        <div className="mt-6 pt-6 border-t border-border">
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <span className="inline-flex items-center justify-center h-5 w-5 rounded-full bg-muted text-xs">?</span>
                                <span>Need help?</span>
                                <button className="text-primary hover:underline">View Guide</button>
                            </div>
                        </div>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="flex-1 overflow-y-auto">
                    <div className="p-6 max-w-4xl">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h1 className="text-3xl font-bold text-foreground">Employee Onboarding</h1>
                                <p className="text-muted-foreground mt-1">
                                    Please fill in the details below to complete the onboarding process.
                                </p>
                            </div>
                            <Button variant="outline">
                                <Save className="h-4 w-4 mr-2" />
                                Save Draft
                            </Button>
                        </div>

                        {currentStep === 1 && (
                            <Card>
                                <CardHeader>
                                    <div className="flex items-center gap-2">
                                        <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                                            <User className="h-5 w-5 text-primary" />
                                        </div>
                                        <div>
                                            <CardTitle>Let's start with the basics</CardTitle>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <div className="grid gap-4 md:grid-cols-2">
                                        <div className="space-y-2">
                                            <Label htmlFor="firstName">
                                                First Name <span className="text-destructive">*</span>
                                            </Label>
                                            <Input
                                                id="firstName"
                                                value={formData.firstName}
                                                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="lastName">
                                                Last Name <span className="text-destructive">*</span>
                                            </Label>
                                            <Input
                                                id="lastName"
                                                value={formData.lastName}
                                                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    <div className="grid gap-4 md:grid-cols-2">
                                        <div className="space-y-2">
                                            <Label htmlFor="email">
                                                Work Email <span className="text-destructive">*</span>
                                            </Label>
                                            <div className="relative">
                                                <Input
                                                    id="email"
                                                    type="email"
                                                    value={formData.email}
                                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                    className="pl-9"
                                                />
                                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="phone">Phone Number</Label>
                                            <Input
                                                id="phone"
                                                value={formData.phone}
                                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    <div className="grid gap-4 md:grid-cols-3">
                                        <div className="space-y-2">
                                            <Label htmlFor="dob">Date of Birth</Label>
                                            <Input
                                                id="dob"
                                                type="date"
                                                value={formData.dob}
                                                onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="gender">Gender</Label>
                                            <Select
                                                value={formData.gender}
                                                onValueChange={(value) => setFormData({ ...formData, gender: value })}
                                            >
                                                <SelectTrigger id="gender">
                                                    <SelectValue placeholder="Select..." />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="male">Male</SelectItem>
                                                    <SelectItem value="female">Female</SelectItem>
                                                    <SelectItem value="other">Other</SelectItem>
                                                    <SelectItem value="prefer-not">Prefer not to say</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="maritalStatus">Marital Status</Label>
                                            <Select
                                                value={formData.maritalStatus}
                                                onValueChange={(value) => setFormData({ ...formData, maritalStatus: value })}
                                            >
                                                <SelectTrigger id="maritalStatus">
                                                    <SelectValue placeholder="Select..." />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="single">Single</SelectItem>
                                                    <SelectItem value="married">Married</SelectItem>
                                                    <SelectItem value="divorced">Divorced</SelectItem>
                                                    <SelectItem value="widowed">Widowed</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </div>

                                    <Separator />

                                    <div>
                                        <h3 className="font-semibold text-foreground mb-4">Home Address</h3>
                                        <div className="space-y-4">
                                            <div className="space-y-2">
                                                <Label htmlFor="street">Street Address</Label>
                                                <Input
                                                    id="street"
                                                    value={formData.street}
                                                    onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                                                />
                                            </div>
                                            <div className="grid gap-4 md:grid-cols-3">
                                                <div className="space-y-2">
                                                    <Label htmlFor="city">City</Label>
                                                    <Input
                                                        id="city"
                                                        value={formData.city}
                                                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                                                    />
                                                </div>
                                                <div className="space-y-2">
                                                    <Label htmlFor="state">State / Province</Label>
                                                    <Input
                                                        id="state"
                                                        value={formData.state}
                                                        onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                                                    />
                                                </div>
                                                <div className="space-y-2">
                                                    <Label htmlFor="zip">ZIP / Postal Code</Label>
                                                    <Input
                                                        id="zip"
                                                        value={formData.zip}
                                                        onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <Separator />

                                    <div className="flex items-center justify-between">
                                        <div className="text-xs text-muted-foreground">Draft saved 2 mins ago</div>
                                        <div className="flex gap-2">
                                            <Button variant="outline" onClick={() => navigate("/manager/employees")}>
                                                Cancel
                                            </Button>
                                            <Button onClick={handleNext}>
                                                Next Step
                                                <ArrowRight className="h-4 w-4 ml-2" />
                                            </Button>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        )}

                        {currentStep > 1 && (
                            <Card>
                                <CardContent className="py-12">
                                    <div className="text-center">
                                        <p className="text-muted-foreground mb-4">Step {currentStep} content coming soon...</p>
                                        <div className="flex gap-2 justify-center">
                                            <Button variant="outline" onClick={handlePrevious}>
                                                Previous Step
                                            </Button>
                                            {currentStep < steps.length && (
                                                <Button onClick={handleNext}>
                                                    Next Step
                                                    <ArrowRight className="h-4 w-4 ml-2" />
                                                </Button>
                                            )}
                                            {currentStep === steps.length && (
                                                <Button onClick={() => navigate("/manager/employees")}>Complete Onboarding</Button>
                                            )}
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        )}
                    </div>
                </main>
                
                </div>
            </div>
        </div>
    )
}

function Mail({ className }) {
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
            <rect width="20" height="16" x="2" y="4" rx="2" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
    )
}
