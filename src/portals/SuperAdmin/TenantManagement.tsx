"use client"

import { useState } from "react"
import { Plus, Search, Pencil, Trash2, Eye } from "lucide-react"
import TenantModal from "./components/tenant-modal"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

interface Tenant {
  id: string
  organizationName: string
  managerEmail: string
  domain: string
  address: string
  licenseExpiry: string
  isDeleted: boolean
}

export default function TenantManagement() {
  const [searchQuery, setSearchQuery] = useState("")
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalMode, setModalMode] = useState<"create" | "edit" | "view">("create")
  const [selectedTenant, setSelectedTenant] = useState<Tenant | null>(null)
  const [tenantToDelete, setTenantToDelete] = useState<string | null>(null)
  const [tenants, setTenants] = useState<Tenant[]>([
    {
      id: "1",
      organizationName: "Acme Corporation",
      managerEmail: "john.doe@acmecorp.com",
      domain: "acmecorp.com",
      address: "123 Business St, San Francisco, CA 94105",
      licenseExpiry: "2025-06-30",
      isDeleted: false,
    },
    {
      id: "2",
      organizationName: "Tech Solutions Inc",
      managerEmail: "sarah.smith@techsolutions.com",
      domain: "techsolutions.com",
      address: "456 Innovation Ave, Austin, TX 78701",
      licenseExpiry: "2024-12-25",
      isDeleted: false,
    },
    {
      id: "3",
      organizationName: "Global Enterprises",
      managerEmail: "michael.brown@globalent.com",
      domain: "globalent.com",
      address: "789 Corporate Blvd, New York, NY 10001",
      licenseExpiry: "2024-12-30",
      isDeleted: false,
    },
    {
      id: "4",
      organizationName: "Innovation Labs",
      managerEmail: "emily.davis@innolabs.com",
      domain: "innolabs.com",
      address: "321 Tech Park, Seattle, WA 98101",
      licenseExpiry: "2025-01-05",
      isDeleted: false,
    },
  ])

  const handleCreate = () => {
    setModalMode("create")
    setSelectedTenant(null)
    setIsModalOpen(true)
  }

  const handleView = (tenant: Tenant) => {
    setModalMode("view")
    setSelectedTenant(tenant)
    setIsModalOpen(true)
  }

  const handleEdit = (tenant: Tenant) => {
    setModalMode("edit")
    setSelectedTenant(tenant)
    setIsModalOpen(true)
  }

  const handleDeleteConfirm = () => {
    if (tenantToDelete) {
      setTenants(tenants.map((t) => (t.id === tenantToDelete ? { ...t, isDeleted: true } : t)))
      setTenantToDelete(null)
    }
  }

  const handleSave = (tenant: Partial<Tenant>) => {
    if (modalMode === "create") {
      const newTenant: Tenant = {
        id: String(tenants.length + 1),
        organizationName: tenant.organizationName || "",
        managerEmail: tenant.managerEmail || "",
        domain: tenant.domain || "",
        address: tenant.address || "",
        licenseExpiry: tenant.licenseExpiry || "",
        isDeleted: false,
      }
      setTenants([...tenants, newTenant])
    } else if (modalMode === "edit" && selectedTenant) {
      setTenants(tenants.map((t) => (t.id === selectedTenant.id ? { ...t, ...tenant } : t)))
    }
    setIsModalOpen(false)
  }

  const filteredTenants = tenants.filter(
    (tenant) =>
      !tenant.isDeleted &&
      (tenant.organizationName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tenant.domain.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tenant.managerEmail.toLowerCase().includes(searchQuery.toLowerCase())),
  )

  const isExpiringSoon = (date: string) => {
    const expiry = new Date(date)
    const today = new Date()
    const daysUntilExpiry = Math.ceil((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
    return daysUntilExpiry <= 30
  }

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground text-balance">Tenant Management</h1>
          <p className="text-muted-foreground mt-1">Manage organizations and their configurations</p>
        </div>
        <Button onClick={handleCreate}>
          <Plus className="w-5 h-5 mr-2" />
          Create Tenant
        </Button>
      </div>

      <Card>
        <div className="p-4 border-b">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
            <Input
              type="text"
              placeholder="Search by organization, domain, or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Organization</TableHead>
                <TableHead>Manager Email</TableHead>
                <TableHead>Domain</TableHead>
                <TableHead>License Expiry</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTenants.map((tenant) => (
                <TableRow key={tenant.id}>
                  <TableCell className="font-medium">{tenant.organizationName}</TableCell>
                  <TableCell className="text-muted-foreground">{tenant.managerEmail}</TableCell>
                  <TableCell className="text-muted-foreground">{tenant.domain}</TableCell>
                  <TableCell>{new Date(tenant.licenseExpiry).toLocaleDateString()}</TableCell>
                  <TableCell>
                    <Badge variant={isExpiringSoon(tenant.licenseExpiry) ? "secondary" : "default"}>
                      {isExpiringSoon(tenant.licenseExpiry) ? "Expiring Soon" : "Active"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="icon" onClick={() => handleView(tenant)} title="View Details">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => handleEdit(tenant)} title="Edit Tenant">
                        <Pencil className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setTenantToDelete(tenant.id)}
                        title="Delete Tenant"
                      >
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {filteredTenants.length === 0 && (
          <div className="p-12 text-center">
            <p className="text-muted-foreground">No tenants found matching your search.</p>
          </div>
        )}

        <div className="p-4 border-t flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Showing <span className="font-medium">{filteredTenants.length}</span> of{" "}
            <span className="font-medium">{tenants.filter((t) => !t.isDeleted).length}</span> tenants
          </p>
        </div>
      </Card>

      {isModalOpen && (
        <TenantModal
          mode={modalMode}
          tenant={selectedTenant}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSave}
        />
      )}

      <AlertDialog open={tenantToDelete !== null} onOpenChange={() => setTenantToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will soft delete the tenant. The tenant data will be preserved but marked as deleted.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteConfirm}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
