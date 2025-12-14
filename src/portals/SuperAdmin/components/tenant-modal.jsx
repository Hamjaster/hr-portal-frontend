import { useState, useEffect } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export default function TenantModal({ mode, tenant, onClose, onSave, isLoading = false }) {
  const [formData, setFormData] = useState({
    name: "",
    managerEmail: "",
    domain: "",
    address: "",
    licenseExpiry: "",
    logoUrl: "",
  })

  useEffect(() => {
    if (tenant) {
      setFormData({
        name: tenant.name || "",
        managerEmail: tenant.managerEmail || "",
        domain: tenant.domain || "",
        address: tenant.address || "",
        licenseExpiry: tenant.licenseExpiry ? tenant.licenseExpiry.split("T")[0] : "",
        logoUrl: tenant.logoUrl || "",
      })
    }
  }, [tenant])

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave(formData)
  }

  const isReadOnly = mode === "view"

  const modalTitle = {
    create: "Create New Tenant",
    edit: "Edit Tenant",
    view: "Tenant Details",
  }[mode]

  const modalDescription = {
    create: "Add a new organization to the HR portal system.",
    edit: "Update the organization details and configuration.",
    view: "View the complete details of this organization.",
  }[mode]

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{modalTitle}</DialogTitle>
          <DialogDescription>{modalDescription}</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="space-y-5 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">
                Organization Name <span className="text-destructive">*</span>
              </Label>
              <Input
                id="name"
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                disabled={isReadOnly || isLoading}
                required
                placeholder="Enter organization name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="managerEmail">
                Manager Email <span className="text-destructive">*</span>
              </Label>
              <Input
                id="managerEmail"
                type="email"
                value={formData.managerEmail}
                onChange={(e) => setFormData({ ...formData, managerEmail: e.target.value })}
                disabled={isReadOnly || isLoading}
                required
                placeholder="manager@company.com"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="domain">
                Domain <span className="text-destructive">*</span>
              </Label>
              <Input
                id="domain"
                type="text"
                value={formData.domain}
                onChange={(e) => setFormData({ ...formData, domain: e.target.value })}
                disabled={isReadOnly || isLoading}
                required
                placeholder="company.com"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="address">
                Address <span className="text-destructive">*</span>
              </Label>
              <Textarea
                id="address"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                disabled={isReadOnly || isLoading}
                required
                rows={3}
                placeholder="Enter full address"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="logoUrl">Logo URL (Optional)</Label>
              <Input
                id="logoUrl"
                type="url"
                value={formData.logoUrl}
                onChange={(e) => setFormData({ ...formData, logoUrl: e.target.value })}
                disabled={isReadOnly || isLoading}
                placeholder="https://example.com/logo.png"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="licenseExpiry">
                License Expiry Date <span className="text-destructive">*</span>
              </Label>
              <Input
                id="licenseExpiry"
                type="date"
                value={formData.licenseExpiry}
                onChange={(e) => setFormData({ ...formData, licenseExpiry: e.target.value })}
                disabled={isReadOnly || isLoading}
                required
              />
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose} disabled={isLoading}>
              {isReadOnly ? "Close" : "Cancel"}
            </Button>
            {!isReadOnly && (
              <Button type="submit" disabled={isLoading}>
                {isLoading ? "Saving..." : mode === "create" ? "Create Tenant" : "Save Changes"}
              </Button>
            )}
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

