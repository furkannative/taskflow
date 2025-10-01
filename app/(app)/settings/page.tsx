import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Bot, User, Mail, Shield, CreditCard, Zap } from "lucide-react"

export default function SettingsPage() {
  return (
    <div className="flex flex-col">
      <PageHeader title="Settings" description="Manage your account and application preferences" />

      <div className="flex-1 p-8">
        <Tabs defaultValue="general" className="space-y-6">
          <TabsList className="bg-surface">
            <TabsTrigger value="general">General</TabsTrigger>
            <TabsTrigger value="team">Team</TabsTrigger>
            <TabsTrigger value="billing">Billing</TabsTrigger>
            <TabsTrigger value="integrations">Integrations</TabsTrigger>
          </TabsList>

          <TabsContent value="general" className="space-y-6">
            <div className="rounded-xl border border-border bg-surface p-6">
              <h3 className="mb-6 text-lg font-semibold">Company Information</h3>
              <div className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="company-name">Company Name</Label>
                    <Input id="company-name" defaultValue="Acme Inc." />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="industry">Industry</Label>
                    <Select defaultValue="technology">
                      <SelectTrigger id="industry">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="technology">Technology</SelectItem>
                        <SelectItem value="finance">Finance</SelectItem>
                        <SelectItem value="healthcare">Healthcare</SelectItem>
                        <SelectItem value="retail">Retail</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="company-email">Company Email</Label>
                  <Input id="company-email" type="email" defaultValue="contact@acme.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="timezone">Timezone</Label>
                  <Select defaultValue="utc">
                    <SelectTrigger id="timezone">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="utc">UTC (GMT+0)</SelectItem>
                      <SelectItem value="est">Eastern Time (GMT-5)</SelectItem>
                      <SelectItem value="pst">Pacific Time (GMT-8)</SelectItem>
                      <SelectItem value="cet">Central European Time (GMT+1)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-surface p-6">
              <h3 className="mb-6 text-lg font-semibold">Preferences</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Email Notifications</div>
                    <div className="text-sm text-muted-foreground">Receive email updates about your projects</div>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">AI Recommendations</div>
                    <div className="text-sm text-muted-foreground">Get AI-powered task suggestions</div>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Cost Alerts</div>
                    <div className="text-sm text-muted-foreground">Alert when project costs exceed budget</div>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Weekly Reports</div>
                    <div className="text-sm text-muted-foreground">Receive weekly summary of AI vs Human metrics</div>
                  </div>
                  <Switch />
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <Button className="bg-primary text-white hover:bg-primary-hover">Save Changes</Button>
            </div>
          </TabsContent>

          <TabsContent value="team" className="space-y-6">
            <div className="rounded-xl border border-border bg-surface p-6">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold">Team Members</h3>
                  <p className="text-sm text-muted-foreground">Manage your team and their permissions</p>
                </div>
                <Button className="bg-primary text-white hover:bg-primary-hover">
                  <Mail className="mr-2 h-4 w-4" />
                  Invite Member
                </Button>
              </div>

              <div className="space-y-3">
                {[
                  { name: "Sarah Chen", email: "sarah@acme.com", role: "Admin", type: "human" },
                  { name: "Mike Johnson", email: "mike@acme.com", role: "Member", type: "human" },
                  { name: "Alex Kim", email: "alex@acme.com", role: "Member", type: "human" },
                  { name: "GPT-4 Agent", email: "ai-gpt4@system", role: "AI Agent", type: "ai" },
                  { name: "Claude Agent", email: "ai-claude@system", role: "AI Agent", type: "ai" },
                ].map((member, index) => (
                  <div key={index} className="flex items-center justify-between rounded-lg border border-border p-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className={member.type === "ai" ? "bg-primary/10" : "bg-accent/10"}>
                          {member.type === "ai" ? (
                            <Bot className="h-5 w-5 text-primary" />
                          ) : (
                            <User className="h-5 w-5 text-accent" />
                          )}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{member.name}</div>
                        <div className="text-sm text-muted-foreground">{member.email}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant="secondary" className="bg-surface-secondary">
                        {member.role}
                      </Badge>
                      <Button variant="ghost" size="sm">
                        Edit
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="billing" className="space-y-6">
            <div className="rounded-xl border border-border bg-surface p-6">
              <h3 className="mb-6 text-lg font-semibold">Current Plan</h3>
              <div className="flex items-start justify-between">
                <div>
                  <div className="mb-2 flex items-center gap-2">
                    <h4 className="text-2xl font-bold">Pro Plan</h4>
                    <Badge className="bg-primary/10 text-primary">Active</Badge>
                  </div>
                  <p className="text-muted-foreground">Unlimited AI agents and advanced analytics</p>
                  <div className="mt-4 text-3xl font-bold">
                    $99<span className="text-base font-normal text-muted-foreground">/month</span>
                  </div>
                </div>
                <Button variant="outline">Change Plan</Button>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-surface p-6">
              <h3 className="mb-6 text-lg font-semibold">Payment Method</h3>
              <div className="flex items-center justify-between rounded-lg border border-border p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-secondary">
                    <CreditCard className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-medium">•••• •••• •••• 4242</div>
                    <div className="text-sm text-muted-foreground">Expires 12/2025</div>
                  </div>
                </div>
                <Button variant="ghost" size="sm">
                  Update
                </Button>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-surface p-6">
              <h3 className="mb-6 text-lg font-semibold">Billing History</h3>
              <div className="space-y-3">
                {[
                  { date: "Oct 1, 2025", amount: "$99.00", status: "Paid" },
                  { date: "Sep 1, 2025", amount: "$99.00", status: "Paid" },
                  { date: "Aug 1, 2025", amount: "$99.00", status: "Paid" },
                ].map((invoice, index) => (
                  <div key={index} className="flex items-center justify-between rounded-lg border border-border p-4">
                    <div>
                      <div className="font-medium">{invoice.date}</div>
                      <div className="text-sm text-muted-foreground">{invoice.amount}</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant="secondary" className="bg-success/10 text-success">
                        {invoice.status}
                      </Badge>
                      <Button variant="ghost" size="sm">
                        Download
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="integrations" className="space-y-6">
            <div className="rounded-xl border border-border bg-surface p-6">
              <h3 className="mb-6 text-lg font-semibold">Connected Integrations</h3>
              <div className="grid gap-4 md:grid-cols-2">
                {[
                  { name: "Slack", description: "Team communication", connected: true, icon: "💬" },
                  { name: "GitHub", description: "Code repository", connected: true, icon: "🐙" },
                  { name: "Jira", description: "Project management", connected: false, icon: "📋" },
                  { name: "OpenAI", description: "AI models", connected: true, icon: "🤖" },
                  { name: "Anthropic", description: "Claude AI", connected: true, icon: "🧠" },
                  { name: "Google Drive", description: "File storage", connected: false, icon: "📁" },
                ].map((integration, index) => (
                  <div key={index} className="flex items-center justify-between rounded-lg border border-border p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-secondary text-xl">
                        {integration.icon}
                      </div>
                      <div>
                        <div className="font-medium">{integration.name}</div>
                        <div className="text-sm text-muted-foreground">{integration.description}</div>
                      </div>
                    </div>
                    {integration.connected ? (
                      <Button variant="outline" size="sm" className="text-error hover:text-error bg-transparent">
                        Disconnect
                      </Button>
                    ) : (
                      <Button size="sm" className="bg-primary text-white hover:bg-primary-hover">
                        <Zap className="mr-2 h-4 w-4" />
                        Connect
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-border bg-surface p-6">
              <div className="flex items-start gap-3">
                <Shield className="h-5 w-5 text-primary" />
                <div>
                  <h4 className="font-medium">Security & Permissions</h4>
                  <p className="mt-1 text-sm text-muted-foreground">
                    All integrations use secure OAuth authentication. You can revoke access at any time.
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
