"use client"

import type React from "react"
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

interface Tenant {
  id: string
  organizationName: string
  managerEmail: string
  domain: string
  address: string
  licenseExpiry: string
  isDeleted: boolean
}

interface TenantModalProps {
  mode: "create" | "edit" | "view"
  tenant: Tenant | null
  onClose: () => void
  onSave: (tenant: Partial<Tenant>) => void
}

export default function TenantModal({ mode, tenant, onClose, onSave }: TenantModalProps) {
  const [formData, setFormData] = useState({
    organizationName: "",
    managerEmail: "",
    domain: "",
    address: "",
    licenseExpiry: "",
  })

  useEffect(() => {
    if (tenant) {
      setFormData({
        organizationName: tenant.organizationName,
        managerEmail: tenant.managerEmail,
        domain: tenant.domain,
        address: tenant.address,
        licenseExpiry: tenant.licenseExpiry,
      })
    }
  }, [tenant])

  const handleSubmit = (e: React.FormEvent) => {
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
              <Label htmlFor="organizationName">
                Organization Name <span className="text-destructive">*</span>
              </Label>
              <Input
                id="organizationName"
                type="text"
                value={formData.organizationName}
                onChange={(e) => setFormData({ ...formData, organizationName: e.target.value })}
                disabled={isReadOnly}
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
                disabled={isReadOnly}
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
                disabled={isReadOnly}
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
                disabled={isReadOnly}
                required
                rows={3}
                placeholder="Enter full address"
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
                disabled={isReadOnly}
                required
              />
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              {isReadOnly ? "Close" : "Cancel"}
            </Button>
            {!isReadOnly && <Button type="submit">{mode === "create" ? "Create Tenant" : "Save Changes"}</Button>}
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
