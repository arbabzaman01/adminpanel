"use client"

import { AdminLayout } from "@/components/layout/admin-layout"
import { Card } from "@/components/ui/card"

const StatCard = ({ icon, label, value, trend }: { icon: string; label: string; value: string; trend: string }) => (
  <Card className="p-6">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="text-3xl font-bold mt-2">{value}</p>
        <p className="text-xs text-green-600 mt-2">{trend}</p>
      </div>
      <div className="bg-primary/10 p-3 rounded-lg text-2xl">{icon}</div>
    </div>
  </Card>
)

const SimpleChart = ({ title, data }: { title: string; data: any[] }) => {
  const maxValue = Math.max(...data.map((d) => d.value))

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-6">{title}</h3>
      <div className="flex items-end justify-around h-64 gap-2">
        {data.map((item, idx) => (
          <div key={idx} className="flex flex-col items-center gap-2 flex-1">
            <div
              className="w-full bg-primary rounded-t-lg transition-all hover:opacity-80"
              style={{ height: `${(item.value / maxValue) * 200}px` }}
            ></div>
            <span className="text-xs text-muted-foreground font-medium">{item.name}</span>
          </div>
        ))}
      </div>
    </Card>
  )
}

export default function DashboardPage() {
  const chartData = [
    { name: "Jan", value: 400 },
    { name: "Feb", value: 300 },
    { name: "Mar", value: 500 },
    { name: "Apr", value: 450 },
    { name: "May", value: 600 },
    { name: "Jun", value: 550 },
  ]

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Welcome to your Easy Qist admin dashboard</p>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard icon="📦" label="Total Products" value="156" trend="↑ 12% from last month" />
          <StatCard icon="🛒" label="Active Carts" value="24" trend="↑ 3% from last month" />
          <StatCard icon="💬" label="Open Queries" value="8" trend="↓ 2% from last month" />
          <StatCard icon="📍" label="Active Branches" value="5" trend="No change" />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <SimpleChart title="Sales Trend" data={chartData} />
          <SimpleChart title="Category Distribution" data={chartData} />
        </div>
      </div>
    </AdminLayout>
  )
}
