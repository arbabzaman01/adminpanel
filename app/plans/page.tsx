"use client"

import { AdminLayout } from "@/components/layout/admin-layout"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useState } from "react"

// Dummy plans data
const dummyPlans = [
  { id: 1, duration: 3, months: "3 Months", interestRate: 0, description: "Pay in 3 installments" },
  { id: 2, duration: 6, months: "6 Months", interestRate: 2.5, description: "Pay in 6 equal installments" },
  { id: 3, duration: 12, months: "12 Months", interestRate: 5, description: "Pay in 12 equal installments" },
]

export default function PlansPage() {
  const [plans, setPlans] = useState(dummyPlans)

  const handleDelete = (id: number) => {
    setPlans(plans.filter((p) => p.id !== id))
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Installment Plans</h1>
            <p className="text-muted-foreground mt-1">Manage payment plan templates</p>
          </div>
          <Button className="flex items-center gap-2">➕ Add Plan</Button>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <Card key={plan.id} className="p-6 flex flex-col">
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-foreground">{plan.months}</h3>
                <p className="text-muted-foreground text-sm mt-1">{plan.description}</p>
                <div className="mt-4 space-y-2">
                  <p>
                    <span className="text-muted-foreground">Duration:</span>{" "}
                    <span className="font-semibold text-foreground">{plan.duration} months</span>
                  </p>
                  <p>
                    <span className="text-muted-foreground">Interest Rate:</span>{" "}
                    <span className="font-semibold text-foreground">{plan.interestRate}%</span>
                  </p>
                </div>
              </div>
              <div className="flex gap-2 mt-6">
                <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                  ✏️ Edit
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="text-destructive hover:bg-destructive/10 bg-transparent"
                  onClick={() => handleDelete(plan.id)}
                >
                  🗑️
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </AdminLayout>
  )
}
