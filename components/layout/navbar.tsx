"use client"

import { Button } from "@/components/ui/button"

export function Navbar() {
  return (
    <header className="bg-card border-b border-border px-8 py-4 flex items-center justify-between">
      <div>
        <h2 className="text-sm text-muted-foreground">Welcome back,</h2>
        <p className="text-lg font-semibold text-foreground">Admin User</p>
      </div>

      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="rounded-lg text-lg">
          🔔
        </Button>
        <Button variant="ghost" size="icon" className="rounded-lg text-lg">
          👤
        </Button>
        <Button variant="outline" size="sm" className="flex items-center gap-2 bg-transparent">
          🚪 Logout
        </Button>
      </div>
    </header>
  )
}
