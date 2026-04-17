"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  Home,
  Radio,
  Briefcase,
  Sparkles,
  BookOpen,
  TrendingUp,
  Bookmark,
  Search,
  Settings,
  BarChart2,
  Wrench,
  Newspaper,
} from "lucide-react"

const navigation = [
  { name: "Overview", href: "/", icon: Home },
  { name: "Feed", href: "/feed", icon: Newspaper },
  { name: "Signals", href: "/signals", icon: Radio },
  { name: "Cases", href: "/strategy-cases", icon: Briefcase },
  { name: "AI", href: "/ai-use-cases", icon: Sparkles },
  { name: "Stats", href: "/stats", icon: BarChart2 },
  { name: "Solutions", href: "/solutions", icon: Wrench },
  { name: "Playbooks", href: "/playbooks", icon: BookOpen },
  { name: "Future Signals", href: "/thought-leaders", icon: TrendingUp },
  { name: "Saved", href: "/saved", icon: Bookmark },
  { name: "Search", href: "/search", icon: Search },
]

export function SidebarNav() {
  const pathname = usePathname()

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-56 flex-col bg-sidebar">
      {/* Logo */}
      <div className="flex h-14 items-center gap-2.5 border-b border-sidebar-border px-5">
        <div className="flex h-7 w-7 items-center justify-center rounded bg-sidebar-primary/20">
          <span className="text-xs font-semibold tracking-tight text-sidebar-primary">RG</span>
        </div>
        <span className="text-sm font-semibold tracking-tight text-sidebar-foreground">
          Road to Glory
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-0.5 px-3 py-4">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "group flex items-center gap-2.5 rounded-md px-3 py-2 text-[13px] font-medium transition-colors",
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              )}
            >
              <item.icon
                className={cn(
                  "h-4 w-4 shrink-0",
                  isActive ? "text-sidebar-primary" : "text-sidebar-foreground/60 group-hover:text-sidebar-primary"
                )}
              />
              {item.name}
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-sidebar-border p-4">
        <Link
          href="/settings"
          className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-sidebar-foreground/70 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
        >
          <Settings className="h-4 w-4" />
          Settings
        </Link>
      </div>
    </aside>
  )
}
