"use client"

import { AdminLayout } from "@/components/layout/admin-layout"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useState } from "react"

// Dummy branches data
const dummyBranches = [
  {
    id: 1,
    name: "Downtown Branch",
    address: "123 Main Street, City Center",
    phone: "+966-1-234-5678",
    mapLink: "https://maps.google.com",
  },
  {
    id: 2,
    name: "Mall Branch",
    address: "456 Shopping Mall, 2nd Floor",
    phone: "+966-1-987-6543",
    mapLink: "https://maps.google.com",
  },
  {
    id: 3,
    name: "Airport Branch",
    address: "Terminal 1, Arrivals Level",
    phone: "+966-1-555-1234",
    mapLink: "https://maps.google.com",
  },
  {
    id: 4,
    name: "Tech Park Branch",
    address: "789 Innovation Drive, Suite 100",
    phone: "+966-1-666-7890",
    mapLink: "https://maps.google.com",
  },
  {
    id: 5,
    name: "University Branch",
    address: "Building A, University Campus",
    phone: "+966-1-777-8901",
    mapLink: "https://maps.google.com",
  },
]

export default function BranchesPage() {
  const [branches, setBranches] = useState(dummyBranches)

  const handleDelete = (id: number) => {
    setBranches(branches.filter((b) => b.id !== id))
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Branches</h1>
            <p className="text-muted-foreground mt-1">Manage all branch locations</p>
          </div>
          <Button className="flex items-center gap-2">➕ Add Branch</Button>
        </div>

        {/* Branches Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {branches.map((branch) => (
            <Card key={branch.id} className="p-6">
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-foreground">{branch.name}</h3>

                <div className="flex items-start gap-3">
                  <span className="text-2xl">📍</span>
                  <div>
                    <p className="text-sm text-muted-foreground">Address</p>
                    <p className="text-foreground">{branch.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-2xl">☎️</span>
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <p className="text-foreground">{branch.phone}</p>
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                    🗺️ View Map
                  </Button>
                  <Button variant="outline" size="sm">
                    ✏️ Edit
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-destructive hover:bg-destructive/10 bg-transparent"
                    onClick={() => handleDelete(branch.id)}
                  >
                    🗑️
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </AdminLayout>
  )
}
