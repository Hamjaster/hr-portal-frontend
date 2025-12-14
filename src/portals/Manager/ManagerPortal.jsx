import { Routes, Route } from "react-router-dom"
import { useParams } from "react-router-dom"
import { ManagerDashboard } from "../../components/manager-portal/manager-dashboard"
import { EmployeeManagement } from "../../components/manager-portal/employee-management"
import { EmployeeOnboarding } from "../../components/manager-portal/employee-onboarding"
import { EmployeeDetail } from "../../components/manager-portal/employee-detail"
import { OrganizationSettings } from "../../components/manager-portal/organization-settings"

// Wrapper component for EmployeeDetail to extract params
function EmployeeDetailWrapper() {
    const { id } = useParams()
    return <EmployeeDetail employeeId={id} />
}

export default function ManagerPortal() {
    return (
        <Routes>
            <Route path="/" element={<ManagerDashboard />} />
            <Route path="/employees" element={<EmployeeManagement />} />
            <Route path="/employees/onboard" element={<EmployeeOnboarding />} />
            <Route path="/employees/:id" element={<EmployeeDetailWrapper />} />
            <Route path="/org" element={<OrganizationSettings />} />
        </Routes>
    )
}
