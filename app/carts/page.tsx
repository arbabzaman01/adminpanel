"use client"

import { AdminLayout } from "@/components/layout/admin-layout"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useState } from "react"

// Dummy carts data
const dummyCarts = [
  {
    id: 1,
    user: "Guest #12345",
    products: ["Laptop Pro", "USB-C Cable"],
    total: 1220,
    plan: "6 Months @ 2.5%",
    addedAt: new Date("2025-11-08T14:30:00"),
  },
  {
    id: 2,
    user: "ahmed@example.com",
    products: ["Smart Watch", "Wireless Headphones"],
    total: 450,
    plan: "3 Months @ 0%",
    addedAt: new Date("2025-11-08T10:15:00"),
  },
  {
    id: 3,
    user: "Guest #54321",
    products: ["Laptop Pro"],
    total: 1200,
    plan: "12 Months @ 5%",
    addedAt: new Date("2025-11-07T16:45:00"),
  },
  {
    id: 4,
    user: "sara@example.com",
    products: ["Wireless Headphones", "USB-C Cable"],
    total: 170,
    plan: "3 Months @ 0%",
    addedAt: new Date("2025-11-06T09:20:00"),
  },
]

export default function CartsPage() {
  const [carts, setCarts] = useState(dummyCarts)

  const formatDate = (date: Date) => {
    return (
      date.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" }) +
      " — " +
      date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true })
    )
  }

  const handleMarkProcessed = (id: number) => {
    setCarts(carts.filter((c) => c.id !== id))
  }

  const handleDelete = (id: number) => {
    setCarts(carts.filter((c) => c.id !== id))
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Shopping Carts</h1>
          <p className="text-muted-foreground mt-1">Monitor and manage active shopping carts</p>
        </div>

        {/* Carts Table */}
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-secondary/30 border-b border-border">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">User</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Products</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Total</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Plan</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Added</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {carts.map((cart) => (
                  <tr key={cart.id} className="hover:bg-secondary/10 transition-colors">
                    <td className="px-6 py-4 font-medium text-foreground">{cart.user}</td>
                    <td className="px-6 py-4 text-foreground text-sm">{cart.products.join(", ")}</td>
                    <td className="px-6 py-4 font-semibold text-foreground">${cart.total}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{cart.plan}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{formatDate(cart.addedAt)}</td>
                    <td className="px-6 py-4 flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-primary hover:bg-primary/10 bg-transparent"
                        onClick={() => handleMarkProcessed(cart.id)}
                      >
                        ✓ Processed
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-destructive hover:bg-destructive/10 bg-transparent"
                        onClick={() => handleDelete(cart.id)}
                      >
                        🗑️
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </AdminLayout>
  )
}
