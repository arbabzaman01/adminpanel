"use client"

import { AdminLayout } from "@/components/layout/admin-layout"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useState } from "react"

// Dummy product data
const dummyProducts = [
  {
    id: 1,
    name: "Laptop Pro",
    price: 1200,
    installment: 200,
    category: "Electronics",
    image: "/modern-laptop-workspace.png",
    addedAt: new Date("2025-11-08T10:30:00"),
  },
  {
    id: 2,
    name: "Wireless Headphones",
    price: 150,
    installment: 25,
    category: "Audio",
    image: "/diverse-people-listening-headphones.png",
    addedAt: new Date("2025-11-07T14:15:00"),
  },
  {
    id: 3,
    name: "Smart Watch",
    price: 300,
    installment: 50,
    category: "Wearables",
    image: "/modern-smartwatch.png",
    addedAt: new Date("2025-11-06T09:45:00"),
  },
  {
    id: 4,
    name: "USB-C Cable",
    price: 20,
    installment: 5,
    category: "Accessories",
    image: "/tangled-cables.png",
    addedAt: new Date("2025-11-05T16:20:00"),
  },
]

export default function ProductsPage() {
  const [products, setProducts] = useState(dummyProducts)
  const [search, setSearch] = useState("")

  const formatDate = (date: Date) => {
    return (
      date.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" }) +
      " — " +
      date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true })
    )
  }

  const handleDelete = (id: number) => {
    setProducts(products.filter((p) => p.id !== id))
  }

  const filteredProducts = products.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Products</h1>
            <p className="text-muted-foreground mt-1">Manage all your products</p>
          </div>
          <Button className="flex items-center gap-2">➕ Add Product</Button>
        </div>

        {/* Search Bar */}
        <Card className="p-4">
          <div className="flex items-center gap-2 bg-input rounded-lg px-3 py-2">
            <span className="text-muted-foreground">🔍</span>
            <Input
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border-0 bg-transparent focus-visible:ring-0 text-foreground placeholder:text-muted-foreground"
            />
          </div>
        </Card>

        {/* Products Table */}
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-secondary/30 border-b border-border">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Product</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Price</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Monthly</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Category</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Added</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredProducts.map((product) => (
                  <tr key={product.id} className="hover:bg-secondary/10 transition-colors">
                    <td className="px-6 py-4 flex items-center gap-3">
                      <img
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        className="w-10 h-10 rounded-lg object-cover"
                      />
                      <span className="font-medium text-foreground">{product.name}</span>
                    </td>
                    <td className="px-6 py-4 text-foreground">${product.price}</td>
                    <td className="px-6 py-4 text-foreground">${product.installment}</td>
                    <td className="px-6 py-4">
                      <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">
                        {product.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{formatDate(product.addedAt)}</td>
                    <td className="px-6 py-4 flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        ✏️ Edit
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-destructive hover:bg-destructive/10 bg-transparent"
                        onClick={() => handleDelete(product.id)}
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
