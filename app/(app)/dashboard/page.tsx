import { PageHeader } from "@/components/page-header"
import { StatCard } from "@/components/stat-card"
import { Bot, Users, DollarSign, Clock } from "lucide-react"
import { AIvsHumanChart } from "@/components/ai-vs-human-chart"
import { CostBreakdownChart } from "@/components/cost-breakdown-chart"
import { HourlyDistributionChart } from "@/components/hourly-distribution-chart"
import { RecentTasks } from "@/components/recent-tasks"
import { NewTaskModal } from "@/components/new-task-modal"

export default function DashboardPage() {
  return (
    <div className="flex flex-col">
      <PageHeader
        title="Dashboard"
        description="Overview of your AI vs Human work distribution"
        actions={<NewTaskModal />}
      />

      <div className="flex-1 space-y-6 p-8">
        {/* Stats Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <StatCard title="AI Tasks" value="156" icon={Bot} trend={{ value: "12%", isPositive: true }} />
          <StatCard title="Human Tasks" value="89" icon={Users} trend={{ value: "5%", isPositive: true }} />
          <StatCard title="Total Cost" value="$12,450" icon={DollarSign} trend={{ value: "8%", isPositive: false }} />
          <StatCard title="Avg. Completion" value="4.2h" icon={Clock} trend={{ value: "15%", isPositive: true }} />
        </div>

        {/* AI vs Human Distribution */}
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-border bg-surface p-6">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold">AI vs Human Distribution</h3>
                <p className="text-sm text-muted-foreground">Current month breakdown</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-primary" />
                  <span className="text-sm text-muted-foreground">AI (64%)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-accent" />
                  <span className="text-sm text-muted-foreground">Human (36%)</span>
                </div>
              </div>
            </div>
            <AIvsHumanChart />
          </div>

          <div className="rounded-xl border border-border bg-surface p-6">
            <div className="mb-6">
              <h3 className="text-lg font-semibold">Cost Breakdown</h3>
              <p className="text-sm text-muted-foreground">Monthly expenses by resource type</p>
            </div>
            <CostBreakdownChart />
          </div>
        </div>

        {/* Hourly Distribution */}
        <div className="rounded-xl border border-border bg-surface p-6">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold">Hourly Task Distribution</h3>
              <p className="text-sm text-muted-foreground">Tasks completed throughout the day</p>
            </div>
            <button variant="outline" size="sm" className="bg-transparent">
              Last 7 days
            </button>
          </div>
          <HourlyDistributionChart />
        </div>

        {/* Recent Tasks */}
        <div className="rounded-xl border border-border bg-surface p-6">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold">Recent Tasks</h3>
              <p className="text-sm text-muted-foreground">Latest activity across all projects</p>
            </div>
            <button variant="ghost" size="sm">
              View all
            </button>
          </div>
          <RecentTasks />
        </div>
      </div>
    </div>
  )
}
