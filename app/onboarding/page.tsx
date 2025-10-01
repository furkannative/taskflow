"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { ArrowRight, ArrowLeft, Check, Users, Sparkles } from "lucide-react"

const steps = [
  { id: 1, title: "Company Information", description: "Tell us about your organization" },
  { id: 2, title: "Team Size", description: "How many people will use TaskFlow AI?" },
  { id: 3, title: "Work Distribution", description: "Current AI vs Human work split" },
  { id: 4, title: "Integration Preferences", description: "Connect your tools" },
]

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    companySize: "",
    industry: "",
    teamSize: "",
    currentAIUsage: "",
    tools: [] as string[],
  })

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1)
    } else {
      window.location.href = "/dashboard"
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleToolToggle = (tool: string) => {
    setFormData((prev) => ({
      ...prev,
      tools: prev.tools.includes(tool) ? prev.tools.filter((t) => t !== tool) : [...prev.tools, tool],
    }))
  }

  return (
    <div className="flex min-h-screen">
      {/* Left Sidebar - Blue Background */}
      <div className="hidden w-2/5 bg-[#0033CC] p-12 text-white lg:flex lg:flex-col">
        <div className="mb-12 flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10">
            <Sparkles className="h-6 w-6" />
          </div>
          <span className="text-xl font-bold">TaskFlow AI</span>
        </div>

        <div className="flex-1">
          <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-white/10">
            <Users className="h-6 w-6" />
          </div>
          <h1 className="mb-4 text-4xl font-bold leading-tight">Manage tasks with AI and human collaboration</h1>
          <p className="mb-8 text-lg leading-relaxed text-white/80">
            Setup is simple, free and fast. One place to track AI vs human work distribution, calculate costs, and
            optimize your workflow.
          </p>

          {/* Preview Card */}
          <div className="rounded-xl bg-white p-6 text-gray-900 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-semibold">Task Distribution</h3>
              <div className="rounded-full bg-purple-100 px-3 py-1 text-xs font-medium text-purple-700">AI: 64%</div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-purple-100" />
                <div className="flex-1">
                  <div className="text-sm font-medium">Design System Update</div>
                  <div className="text-xs text-gray-500">AI Agent • $45/task</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-blue-100" />
                <div className="flex-1">
                  <div className="text-sm font-medium">Code Review</div>
                  <div className="text-xs text-gray-500">Human • $120/task</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Step Indicators */}
        <div className="mt-12 flex gap-2">
          {steps.map((step) => (
            <div
              key={step.id}
              className={`h-1.5 flex-1 rounded-full transition-all ${
                step.id <= currentStep ? "bg-white" : "bg-white/20"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Right Content Area - White Background */}
      <div className="flex flex-1 flex-col">
        <div className="flex-1 overflow-y-auto p-8 lg:p-12">
          <div className="mx-auto max-w-xl">
            {/* Mobile Logo */}
            <div className="mb-8 flex items-center gap-2 lg:hidden">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0033CC]">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold">TaskFlow AI</span>
            </div>

            <div className="mb-8">
              <h2 className="mb-2 text-3xl font-bold text-gray-900">{steps[currentStep - 1].title}</h2>
              <p className="text-gray-600">{steps[currentStep - 1].description}</p>
            </div>

            {/* Step 1: Company Information */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div className="space-y-3">
                  <Label htmlFor="companySize" className="text-base font-medium">
                    Company size
                  </Label>
                  <RadioGroup
                    value={formData.companySize}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, companySize: value }))}
                  >
                    {["1-10 employees", "11-50 employees", "51-200 employees", "201+ employees"].map((size, idx) => (
                      <div
                        key={idx}
                        className="flex items-center space-x-3 rounded-lg border-2 border-gray-200 p-4 transition-colors hover:border-[#0033CC]"
                      >
                        <RadioGroupItem value={size} id={`size-${idx}`} />
                        <Label htmlFor={`size-${idx}`} className="flex-1 cursor-pointer font-normal">
                          {size}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>

                <div className="space-y-3">
                  <Label htmlFor="industry" className="text-base font-medium">
                    Industry
                  </Label>
                  <Input
                    id="industry"
                    placeholder="e.g., Technology, Healthcare, Finance"
                    value={formData.industry}
                    onChange={(e) => setFormData((prev) => ({ ...prev, industry: e.target.value }))}
                    className="h-12 border-2"
                  />
                  <p className="text-sm text-gray-500">This helps us customize your experience</p>
                </div>
              </div>
            )}

            {/* Step 2: Team Size */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div className="space-y-3">
                  <Label className="text-base font-medium">How many people will use TaskFlow AI?</Label>
                  <RadioGroup
                    value={formData.teamSize}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, teamSize: value }))}
                  >
                    {[
                      "Just me (1 person)",
                      "Small team (2-10 people)",
                      "Medium team (11-50 people)",
                      "Large team (51+ people)",
                    ].map((size, idx) => (
                      <div
                        key={idx}
                        className="flex items-center space-x-3 rounded-lg border-2 border-gray-200 p-4 transition-colors hover:border-[#0033CC]"
                      >
                        <RadioGroupItem value={size} id={`team-${idx}`} />
                        <Label htmlFor={`team-${idx}`} className="flex-1 cursor-pointer font-normal">
                          {size}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>
              </div>
            )}

            {/* Step 3: Work Distribution */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div className="space-y-3">
                  <Label className="text-base font-medium">What's your current AI usage in task management?</Label>
                  <RadioGroup
                    value={formData.currentAIUsage}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, currentAIUsage: value }))}
                  >
                    {[
                      { title: "Not using AI yet", desc: "100% human work" },
                      { title: "Minimal AI usage", desc: "~10-25% AI, 75-90% human" },
                      { title: "Moderate AI usage", desc: "~40-60% AI, 40-60% human" },
                      { title: "Heavy AI usage", desc: "~70-90% AI, 10-30% human" },
                    ].map((option, idx) => (
                      <div
                        key={idx}
                        className="flex items-center space-x-3 rounded-lg border-2 border-gray-200 p-4 transition-colors hover:border-[#0033CC]"
                      >
                        <RadioGroupItem value={option.title} id={`ai-${idx}`} />
                        <Label htmlFor={`ai-${idx}`} className="flex-1 cursor-pointer">
                          <div className="font-medium">{option.title}</div>
                          <div className="text-sm text-gray-500">{option.desc}</div>
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>
              </div>
            )}

            {/* Step 4: Integration Preferences */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <div className="space-y-4">
                  <Label className="text-base font-medium">Which tools would you like to integrate? (Optional)</Label>
                  <div className="grid gap-3">
                    {[
                      { id: "slack", name: "Slack", description: "Team communication" },
                      { id: "github", name: "GitHub", description: "Code repository" },
                      { id: "jira", name: "Jira", description: "Project management" },
                      { id: "linear", name: "Linear", description: "Issue tracking" },
                      { id: "notion", name: "Notion", description: "Documentation" },
                      { id: "openai", name: "OpenAI", description: "AI capabilities" },
                    ].map((tool) => (
                      <div
                        key={tool.id}
                        className="flex items-center space-x-3 rounded-lg border-2 border-gray-200 p-4 transition-colors hover:border-[#0033CC]"
                      >
                        <Checkbox
                          id={tool.id}
                          checked={formData.tools.includes(tool.id)}
                          onCheckedChange={() => handleToolToggle(tool.id)}
                        />
                        <Label htmlFor={tool.id} className="flex-1 cursor-pointer">
                          <div className="font-medium">{tool.name}</div>
                          <div className="text-sm text-gray-500">{tool.description}</div>
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="mt-12 flex items-center justify-between">
              <Button
                type="button"
                variant="outline"
                onClick={handleBack}
                disabled={currentStep === 1}
                className="h-12 border-2 bg-transparent"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
              <Button
                type="button"
                onClick={handleNext}
                className="h-12 bg-[#0033CC] px-8 text-white hover:bg-[#0029A3]"
              >
                {currentStep === steps.length ? (
                  <>
                    Complete Setup
                    <Check className="ml-2 h-4 w-4" />
                  </>
                ) : (
                  <>
                    Continue
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
