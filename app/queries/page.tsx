"use client"

import { AdminLayout } from "@/components/layout/admin-layout"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useState } from "react"

// Dummy queries data
const dummyQueries = [
  {
    id: 1,
    name: "Ahmed Hassan",
    email: "ahmed@example.com",
    message: "What are the installment options for the Laptop Pro?",
    productRef: "Laptop Pro",
    submittedAt: new Date("2025-11-08T13:20:00"),
  },
  {
    id: 2,
    name: "Fatima Ali",
    email: "fatima@example.com",
    message: "Can I return an item within 30 days?",
    productRef: "Smart Watch",
    submittedAt: new Date("2025-11-08T11:45:00"),
  },
  {
    id: 3,
    name: "Mohammed Khan",
    email: "mkhan@example.com",
    message: "Do you offer free shipping?",
    productRef: null,
    submittedAt: new Date("2025-11-07T15:30:00"),
  },
  {
    id: 4,
    name: "Layla Rashid",
    email: "layla@example.com",
    message: "When will the new headphone model be in stock?",
    productRef: "Wireless Headphones",
    submittedAt: new Date("2025-11-06T10:00:00"),
  },
]

export default function QueriesPage() {
  const [queries, setQueries] = useState(dummyQueries)

  const formatDate = (date: Date) => {
    return (
      date.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" }) +
      " — " +
      date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true })
    )
  }

  const handleMarkResolved = (id: number) => {
    setQueries(queries.filter((q) => q.id !== id))
  }

  const handleDelete = (id: number) => {
    setQueries(queries.filter((q) => q.id !== id))
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Customer Queries</h1>
          <p className="text-muted-foreground mt-1">Manage customer inquiries and support requests</p>
        </div>

        {/* Queries Table */}
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-secondary/30 border-b border-border">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Name</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Email</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Message</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Product</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Submitted</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {queries.map((query) => (
                  <tr key={query.id} className="hover:bg-secondary/10 transition-colors">
                    <td className="px-6 py-4 font-medium text-foreground">{query.name}</td>
                    <td className="px-6 py-4 text-foreground text-sm">{query.email}</td>
                    <td className="px-6 py-4 text-foreground text-sm max-w-xs truncate">{query.message}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{query.productRef || "—"}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{formatDate(query.submittedAt)}</td>
                    <td className="px-6 py-4 flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-primary hover:bg-primary/10 bg-transparent"
                        onClick={() => handleMarkResolved(query.id)}
                      >
                        ✓ Resolved
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-destructive hover:bg-destructive/10 bg-transparent"
                        onClick={() => handleDelete(query.id)}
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
