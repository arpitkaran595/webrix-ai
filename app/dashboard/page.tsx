import { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Navbar } from "@/components/site/Navbar"
import { Plus, Globe, MoreVertical, Loader2 } from "lucide-react"

export const metadata: Metadata = {
    title: "Dashboard - Webrix",
    description: "Manage your websites",
}

export default function DashboardPage() {
    // Mock data for now - will be replaced with Prisma fetch
    const projects = [
        { id: "1", name: "My Portfolio", subdomain: "alex-portfolio", updatedAt: "2h ago", published: true },
        { id: "2", name: "SaaS Landing", subdomain: "saas-starter", updatedAt: "1d ago", published: false },
    ]

    return (
        <div className="min-h-screen bg-background">
            <Navbar /> {/* We might want a different Navbar for Dashboard, but reusing for now */}

            <main className="container pt-24 px-6 md:px-0 mx-auto max-w-6xl">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                        <p className="text-muted-foreground">Manage your projects and sites.</p>
                    </div>
                    <Link href="/builder/new">
                        <Button>
                            <Plus className="mr-2 h-4 w-4" /> New Website
                        </Button>
                    </Link>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {projects.map((project) => (
                        <Card key={project.id} className="group overflow-hidden border-white/10 bg-card hover:border-primary/50 transition-colors">
                            <CardHeader className="bg-muted/40 p-0 h-40 relative">
                                {/* Placeholder for site preview image */}
                                <div className="absolute inset-0 flex items-center justify-center bg-muted">
                                    <Globe className="h-10 w-10 text-muted-foreground opacity-20" />
                                </div>
                                {project.published && (
                                    <div className="absolute top-2 right-2 bg-green-500/20 text-green-500 text-xs px-2 py-1 rounded-full border border-green-500/20 backdrop-blur-sm">
                                        Published
                                    </div>
                                )}
                            </CardHeader>
                            <CardContent className="p-6">
                                <CardTitle className="mb-2 truncate">{project.name}</CardTitle>
                                <CardDescription className="flex items-center gap-2">
                                    <Globe className="w-3 h-3" />
                                    {project.subdomain}.webrix.app
                                </CardDescription>
                            </CardContent>
                            <CardFooter className="p-6 pt-0 flex justify-between text-sm text-muted-foreground">
                                <span>Edited {project.updatedAt}</span>
                                <Button variant="ghost" size="sm" className="hidden group-hover:flex">
                                    Edit Site
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}

                    {/* Create New Card */}
                    <Link href="/builder/new">
                        <Card className="flex flex-col items-center justify-center h-full min-h-[300px] border-dashed border-2 border-muted hover:border-primary/50 hover:bg-muted/50 transition-colors cursor-pointer bg-transparent">
                            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 text-primary">
                                <Plus className="h-6 w-6" />
                            </div>
                            <h3 className="font-semibold text-lg">Create new site</h3>
                            <p className="text-muted-foreground text-sm">Generate with AI</p>
                        </Card>
                    </Link>
                </div>
            </main>
        </div>
    )
}
