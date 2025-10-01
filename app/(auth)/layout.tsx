import type { ReactNode } from "react"
import { Sparkles } from "lucide-react"

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <div className="hidden w-1/2 bg-gradient-to-br from-primary/5 via-background to-accent/5 p-12 lg:flex lg:flex-col lg:justify-center">
        <div className="mx-auto max-w-md space-y-8">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
              <Sparkles className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold">TaskFlow AI</span>
          </div>

          <div className="space-y-4">
            <h2 className="text-3xl font-bold leading-tight text-balance">
              AI-powered task management for modern teams
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Track work distribution, optimize costs, and maximize efficiency with intelligent automation.
            </p>
          </div>

          <div className="space-y-3 pt-4">
            <div className="flex items-start gap-3">
              <div className="mt-1 h-1.5 w-1.5 rounded-full bg-primary" />
              <p className="text-sm text-muted-foreground">Real-time AI vs Human analytics</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="mt-1 h-1.5 w-1.5 rounded-full bg-primary" />
              <p className="text-sm text-muted-foreground">Transparent cost tracking</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="mt-1 h-1.5 w-1.5 rounded-full bg-primary" />
              <p className="text-sm text-muted-foreground">Seamless workflow orchestration</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right side - Auth forms */}
      <div className="flex w-full items-center justify-center bg-background p-8 lg:w-1/2">{children}</div>
    </div>
  )
}
