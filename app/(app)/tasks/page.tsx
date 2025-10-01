import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { Plus, Filter, Search, LayoutGrid, List } from "lucide-react"
import { Input } from "@/components/ui/input"
import { KanbanBoard } from "@/components/kanban-board"
import { TaskListView } from "@/components/task-list-view"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function TasksPage() {
  return (
    <div className="flex h-full flex-col">
      <PageHeader
        title="Tasks"
        description="Manage and track AI vs Human task distribution"
        actions={
          <div className="flex items-center gap-3">
            <Button variant="outline" className="bg-transparent">
              <Filter className="mr-2 h-4 w-4" />
              Filter
            </Button>
            <Button className="bg-primary text-white hover:bg-primary/90">
              <Plus className="mr-2 h-4 w-4" />
              New Task
            </Button>
          </div>
        }
      />

      <div className="border-b border-border bg-surface px-8 py-4">
        <div className="flex items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search tasks..." className="h-10 pl-10" />
          </div>
        </div>
      </div>

      <Tabs defaultValue="board" className="flex flex-1 flex-col">
        <div className="border-b border-border bg-surface px-8">
          <TabsList className="h-12 bg-transparent">
            <TabsTrigger value="board" className="gap-2">
              <LayoutGrid className="h-4 w-4" />
              Board
            </TabsTrigger>
            <TabsTrigger value="list" className="gap-2">
              <List className="h-4 w-4" />
              List
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="board" className="flex-1 overflow-x-auto p-8">
          <KanbanBoard />
        </TabsContent>

        <TabsContent value="list" className="flex-1 overflow-auto p-8">
          <TaskListView />
        </TabsContent>
      </Tabs>
    </div>
  )
}
