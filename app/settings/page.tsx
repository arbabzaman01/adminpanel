"use client"

import { AdminLayout } from "@/components/layout/admin-layout"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useState } from "react"

export default function SettingsPage() {
  const [profile, setProfile] = useState({
    name: "Admin User",
    email: "admin@easyqist.com",
    phone: "+966-1-234-5678",
    role: "System Administrator",
  })

  const handleInputChange = (field: string, value: string) => {
    setProfile((prev) => ({ ...prev, [field]: value }))
  }

  const handleSave = () => {
    // Save logic would go here
  }

  return (
    <AdminLayout>
      <div className="max-w-2xl space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Settings</h1>
          <p className="text-muted-foreground mt-1">Manage your admin profile and preferences</p>
        </div>

        {/* Profile Card */}
        <Card className="p-8">
          <h2 className="text-2xl font-bold text-foreground mb-6">Admin Profile</h2>

          <div className="space-y-6">
            {/* Profile Avatar */}
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center text-3xl font-bold text-primary">
                👤
              </div>
              <div>
                <p className="font-semibold text-foreground">{profile.name}</p>
                <p className="text-sm text-muted-foreground">{profile.role}</p>
              </div>
            </div>

            <hr className="border-border" />

            {/* Profile Fields */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Full Name</label>
                <Input
                  value={profile.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">📧 Email Address</label>
                <Input
                  type="email"
                  value={profile.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">☎️ Phone Number</label>
                <Input
                  value={profile.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Role</label>
                <Input value={profile.role} disabled className="bg-muted border-border" />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-6">
              <Button onClick={handleSave}>Save Changes</Button>
              <Button variant="outline">Cancel</Button>
            </div>
          </div>
        </Card>

        {/* Session Card */}
        <Card className="p-8 bg-destructive/5 border-destructive/20">
          <h2 className="text-xl font-bold text-foreground mb-4">Session & Security</h2>
          <p className="text-muted-foreground mb-6">Sign out from your current session</p>
          <Button className="bg-destructive hover:bg-destructive/90 text-destructive-foreground">🚪 Logout</Button>
        </Card>
      </div>
    </AdminLayout>
  )
}
