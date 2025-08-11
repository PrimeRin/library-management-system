// app/dashboard/layout.tsx
"use client"

import { AppSidebar } from '@/components/app-sidebar'
import { SiteHeader } from '@/components/site-header'
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar'
import { useEffect, useState } from 'react'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [authorized, setAuthorized] = useState<boolean>(false)

  useEffect(() => {
    // Minimal client-side gate: check presence of the cookie by calling a tiny API
    // If missing, redirect to login.
    async function checkAuth() {
      const res = await fetch('/api/auth/me', { cache: 'no-store' })
      if (res.ok) {
        setAuthorized(true)
      } else {
        window.location.href = '/login'
      }
    }
    checkAuth()
  }, [])

  if (!authorized) {
    return null
  }
  return (
    <SidebarProvider>
      <AppSidebar variant="inset" />
      <SidebarInset>
        <SiteHeader />
        <div className="flex flex-1 flex-col">
          <div className="@container/main flex flex-1 flex-col gap-2">
            {children}
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
