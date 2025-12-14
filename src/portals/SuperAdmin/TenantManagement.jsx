import { useState, useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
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
import { useToast } from "@/hooks/use-toast"
import {
  fetchTenants,
  createTenant,
  updateTenant,
  deleteTenant,
  clearError,
  clearSuccessMessage,
} from "@/store/slices/tenantSlice"

export default function TenantManagement() {
  const dispatch = useDispatch()
  const { toast } = useToast()
  const { tenants, total, isLoading, isCreating, isUpdating, isDeleting, error, successMessage } = useSelector(
    (state) => state.tenants
  )

  const [searchQuery, setSearchQuery] = useState("")
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalMode, setModalMode] = useState("create")
  const [selectedTenant, setSelectedTenant] = useState(null)
  const [tenantToDelete, setTenantToDelete] = useState(null)

  // Fetch tenants on component mount
  useEffect(() => {
    dispatch(fetchTenants())
  }, [dispatch])

  // Handle success/error messages
  useEffect(() => {
    if (successMessage) {
      toast({
        title: "Success",
        description: successMessage,
      })
      dispatch(clearSuccessMessage())
    }
  }, [successMessage, toast, dispatch])

  useEffect(() => {
    if (error) {
      toast({
        title: "Error",
        description: error,
        variant: "destructive",
      })
      dispatch(clearError())
    }
  }, [error, toast, dispatch])

  const handleCreate = () => {
    setModalMode("create")
    setSelectedTenant(null)
    setIsModalOpen(true)
  }

  const handleView = (tenant) => {
    setModalMode("view")
    setSelectedTenant(tenant)
    setIsModalOpen(true)
  }

  const handleEdit = (tenant) => {
    setModalMode("edit")
    setSelectedTenant(tenant)
    setIsModalOpen(true)
  }

  const handleDeleteConfirm = async () => {
    if (tenantToDelete) {
      await dispatch(deleteTenant(tenantToDelete))
      setTenantToDelete(null)
      // Refresh the list
      dispatch(fetchTenants())
    }
  }

  const handleSave = async (tenant) => {
    if (modalMode === "create") {
      const result = await dispatch(createTenant(tenant))
      if (!result.error) {
        setIsModalOpen(false)
        // Refresh the list
        dispatch(fetchTenants())
      }
    } else if (modalMode === "edit" && selectedTenant) {
      const result = await dispatch(updateTenant({ id: selectedTenant.id, tenantData: tenant }))
      if (!result.error) {
        setIsModalOpen(false)
        // Refresh the list
        dispatch(fetchTenants())
      }
    }
  }

  const filteredTenants = tenants.filter(
    (tenant) =>
      tenant.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tenant.domain?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tenant.managerEmail?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const isExpiringSoon = (date) => {
    if (!date) return false
    const expiry = new Date(date)
    const today = new Date()
    const daysUntilExpiry = Math.ceil((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
    return daysUntilExpiry <= 30 && daysUntilExpiry >= 0
  }

  const isExpired = (date) => {
    if (!date) return false
    const expiry = new Date(date)
    const today = new Date()
    return expiry < today
  }

  const getLicenseStatus = (tenant) => {
    if (!tenant.isActive) return { label: "Inactive", variant: "secondary" }
    if (tenant.isLicenseExpired || isExpired(tenant.licenseExpiry)) return { label: "Expired", variant: "destructive" }
    if (tenant.isLicenseExpiringSoon || isExpiringSoon(tenant.licenseExpiry)) return { label: "Expiring Soon", variant: "secondary" }
    return { label: "Active", variant: "default" }
  }

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground text-balance">Tenant Management</h1>
          <p className="text-muted-foreground mt-1">Manage organizations and their configurations</p>
        </div>
        <Button onClick={handleCreate} disabled={isCreating}>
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
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8">
                    <div className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                      <span className="ml-3 text-muted-foreground">Loading tenants...</span>
                    </div>
                  </TableCell>
                </TableRow>
              ) : filteredTenants.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8">
                    <p className="text-muted-foreground">No tenants found matching your search.</p>
                  </TableCell>
                </TableRow>
              ) : (
                filteredTenants.map((tenant) => {
                  const status = getLicenseStatus(tenant)
                  return (
                    <TableRow key={tenant.id}>
                      <TableCell className="font-medium">{tenant.name}</TableCell>
                      <TableCell className="text-muted-foreground">{tenant.managerEmail}</TableCell>
                      <TableCell className="text-muted-foreground">{tenant.domain}</TableCell>
                      <TableCell>
                        {tenant.licenseExpiry ? new Date(tenant.licenseExpiry).toLocaleDateString() : "N/A"}
                      </TableCell>
                      <TableCell>
                        <Badge variant={status.variant}>{status.label}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center justify-end gap-2">
                          <Button variant="ghost" size="icon" onClick={() => handleView(tenant)} title="View Details">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleEdit(tenant)}
                            title="Edit Tenant"
                            disabled={isUpdating}
                          >
                            <Pencil className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setTenantToDelete(tenant.id)}
                            title="Delete Tenant"
                            disabled={isDeleting}
                          >
                            <Trash2 className="w-4 h-4 text-destructive" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  )
                })
              )}
            </TableBody>
          </Table>
        </div>

        {!isLoading && (
          <div className="p-4 border-t flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Showing <span className="font-medium">{filteredTenants.length}</span> of{" "}
              <span className="font-medium">{total}</span> tenants
            </p>
          </div>
        )}
      </Card>

      {isModalOpen && (
        <TenantModal
          mode={modalMode}
          tenant={selectedTenant}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSave}
          isLoading={isCreating || isUpdating}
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
            <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteConfirm} disabled={isDeleting}>
              {isDeleting ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}

