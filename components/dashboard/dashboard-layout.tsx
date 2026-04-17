import { SidebarNav } from "./sidebar-nav"
import { TopHeader } from "./top-header"

interface DashboardLayoutProps {
  children: React.ReactNode
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <SidebarNav />
      <div className="pl-56">
        <TopHeader />
        <main className="px-6 py-6">{children}</main>
      </div>
    </div>
  )
}
