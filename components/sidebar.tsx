"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  CheckSquare,
  FolderKanban,
  Users,
  Settings,
  ChevronDown,
  DollarSign,
  Workflow,
  BookOpen,
  Sparkles,
  Wand2,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useState } from "react"

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Tasks", href: "/tasks", icon: CheckSquare },
  { name: "Projects", href: "/projects", icon: FolderKanban },
  { name: "Sources", href: "/sources", icon: Users },
]

const featuresNavigation = [
  { name: "Prompt Generator", href: "/prompt-generator", icon: Wand2 },
  { name: "Cost Tracker", href: "/cost-tracker", icon: DollarSign },
  { name: "Ops Orchestrator", href: "/ops-orchestrator", icon: Workflow },
  { name: "Knowledge Hub", href: "/knowledge-hub", icon: BookOpen },
  { name: "Task Transformer", href: "/task-transformer", icon: Sparkles },
]

export function Sidebar() {
  const pathname = usePathname()
  const [isSourcesOpen, setIsSourcesOpen] = useState(false)

  return (
    <div className="flex h-screen w-64 flex-col border-r border-border bg-surface">
      {/* Logo */}
      <div className="flex h-16 items-center gap-2 border-b border-border px-6">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
          <div className="h-4 w-4 rounded-sm bg-white" />
        </div>
        <span className="text-lg font-semibold">TaskFlow AI</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 overflow-y-auto p-4">
        <div className="mb-6 space-y-1">
          {navigation.map((item) => {
            const isActive = pathname === item.href || pathname?.startsWith(item.href + "/")
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary text-white"
                    : "text-muted-foreground hover:bg-surface-secondary hover:text-foreground",
                )}
              >
                <item.icon className="h-5 w-5" />
                {item.name}
              </Link>
            )
          })}
        </div>

        <div className="border-t border-border pt-4">
          <div className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Features</div>
          <div className="space-y-1">
            {featuresNavigation.map((item) => {
              const isActive = pathname === item.href || pathname?.startsWith(item.href + "/")
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary text-white"
                      : "text-muted-foreground hover:bg-surface-secondary hover:text-foreground",
                  )}
                >
                  <item.icon className="h-5 w-5" />
                  {item.name}
                </Link>
              )
            })}
          </div>
        </div>

        {/* Organization Section */}
        <div className="border-t border-border pt-4">
          <div className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Organization
          </div>
          <Link
            href="/settings"
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              pathname === "/settings"
                ? "bg-primary text-white"
                : "text-muted-foreground hover:bg-surface-secondary hover:text-foreground",
            )}
          >
            <Settings className="h-5 w-5" />
            Settings
          </Link>
        </div>
      </nav>

      {/* User Profile */}
      <div className="border-t border-border p-4">
        <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm hover:bg-surface-secondary">
          <div className="h-8 w-8 rounded-full bg-primary" />
          <div className="flex-1 text-left">
            <div className="font-medium">John Doe</div>
            <div className="text-xs text-muted-foreground">john@company.com</div>
          </div>
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        </button>
      </div>
    </div>
  )
}
