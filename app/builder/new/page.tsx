"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { createSiteAction } from "@/actions/generate-site"
import { Loader2, Wand2 } from "lucide-react"
import { useRouter } from "next/navigation"

export default function NewBuilderPage() {
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsLoading(true)

    const formData = new FormData(event.currentTarget)
    const result = await createSiteAction(formData)

    if (result?.success && result.projectId) {
      router.push(`/builder/${result.projectId}`)
    } else {
      setIsLoading(false)
      // Show error (can use basic alert for MVP)
      alert("Failed to create site. Please try again.")
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-black text-white p-4">
      <div className="w-full max-w-lg space-y-8 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/20">
          <Wand2 className="h-8 w-8 text-primary" />
        </div>
        <h1 className="text-3xl font-bold tracking-tight">What do you want to build?</h1>
        <p className="text-muted-foreground">
          Describe your site in a sentence. Webrix will build the structure, copy, and style for you.
        </p>

        <form onSubmit={handleSubmit} className="relative">
          <Input
            name="prompt"
            placeholder="e.g. A landing page for a coffee shop..."
            className="h-14 pl-4 pr-32 text-lg bg-background/50 border-white/10 focus-visible:ring-primary/50"
            required
          />
          <Button
            type="submit"
            disabled={isLoading}
            className="absolute right-1.5 top-1.5 h-11 bg-primary hover:bg-primary/90"
          >
            {isLoading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Wand2 className="w-4 h-4 mr-2" />}
            Generate
          </Button>
        </form>

        <div className="flex flex-wrap justify-center gap-2 text-sm">
          <span className="text-muted-foreground">Try:</span>
          <button className="text-primary hover:underline">Portfolio</button>
          <button className="text-primary hover:underline">Restaurant</button>
          <button className="text-primary hover:underline">Tech Startup</button>
        </div>
      </div>
    </div>
  )
}
