"use client"

import { useState } from "react"
import { SiteData } from "@/types/site"
import { SiteRenderer } from "@/components/site/SiteRenderer"
import { EditorSidebar } from "./Sidebar"
import { Button } from "@/components/ui/button"
import { Eye, Smartphone, Monitor, Check } from "lucide-react"

interface EditorShellProps {
    project: any // Prisma types are generated but for now 'any' or imported Interface
    initialData: SiteData
}

export function EditorShell({ project, initialData }: EditorShellProps) {
    const [siteData, setSiteData] = useState<SiteData>(initialData)
    const [isPreview, setIsPreview] = useState(false)
    const [isMobile, setIsMobile] = useState(false)
    const [isSaving, setIsSaving] = useState(false)

    const handleUpdateConfig = (newConfig: SiteData['config']) => {
        setSiteData(prev => ({ ...prev, config: newConfig }))
    }

    const handleRegenerate = async () => {
        // Check if confirmed
        if (!confirm("This will overwrite your current design. Continue?")) return
        // Call action or API
        // For MVP we just alert
        alert("Regeneration logic would go here. (Calling AI...)")
    }

    const handlePublish = async () => {
        setIsSaving(true)
        // Simulate save
        await new Promise(r => setTimeout(r, 1000))
        setIsSaving(false)
        alert("Project Saved! Publish logic initiated.")
    }

    const moveSection = (index: number, direction: 'up' | 'down') => {
        const newSections = [...siteData.sections]
        if (direction === 'up' && index > 0) {
            [newSections[index], newSections[index - 1]] = [newSections[index - 1], newSections[index]]
        } else if (direction === 'down' && index < newSections.length - 1) {
            [newSections[index], newSections[index + 1]] = [newSections[index + 1], newSections[index]]
        }
        setSiteData(prev => ({ ...prev, sections: newSections }))
    }

    const deleteSection = (index: number) => {
        if (!confirm("Delete this section?")) return
        const newSections = siteData.sections.filter((_, i) => i !== index)
        setSiteData(prev => ({ ...prev, sections: newSections }))
    }

    return (
        <div className="flex h-screen overflow-hidden bg-muted/30">
            {!isPreview && (
                <EditorSidebar
                    siteData={siteData}
                    onUpdateConfig={handleUpdateConfig}
                    onRegenerate={handleRegenerate}
                    onPublish={handlePublish}
                    isSaving={isSaving}
                />
            )}

            <main className={`flex-1 flex flex-col transition-all duration-300 ${!isPreview ? 'ml-80' : ''} relative`}>
                {/* Top Bar (View Controls) */}
                <header className="h-14 border-b bg-background flex items-center justify-between px-4 sticky top-0 z-10">
                    <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm">{project.name}</span>
                        {siteData.config.id === 'generated-site-1' && (
                            <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">Draft</span>
                        )}
                    </div>

                    <div className="flex items-center gap-2 bg-muted p-1 rounded-lg">
                        <Button
                            variant="ghost" size="sm"
                            className={`h-8 w-8 p-0 ${!isMobile ? 'bg-background shadow-sm' : ''}`}
                            onClick={() => setIsMobile(false)}
                        >
                            <Monitor className="h-4 w-4" />
                        </Button>
                        <Button
                            variant="ghost" size="sm"
                            className={`h-8 w-8 p-0 ${isMobile ? 'bg-background shadow-sm' : ''}`}
                            onClick={() => setIsMobile(true)}
                        >
                            <Smartphone className="h-4 w-4" />
                        </Button>
                    </div>

                    <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm" onClick={() => setIsPreview(!isPreview)}>
                            {isPreview ? "Edit Code" : "Preview"} <Eye className="ml-2 h-4 w-4" />
                        </Button>
                        <Button size="sm" onClick={handlePublish}>Publish</Button>
                    </div>
                </header>

                {/* Canvas */}
                <div className="flex-1 overflow-y-auto p-4 md:p-8 flex justify-center bg-gray-100/50 dark:bg-black/50">
                    <div
                        className={`bg-background shadow-2xl transition-all duration-300 origin-top overflow-hidden border ${isMobile ? 'w-[375px] h-[667px] rounded-3xl border-gray-800' : 'w-full max-w-[1400px] rounded-md h-full'}`}
                        style={{
                            fontFamily: siteData.config.theme.fontHeading, // Dynamic font application
                            // Apply primary color as variable
                        }}
                    >
                        {/* We pass the renderer */}
                        <SiteRenderer
                            site={siteData}
                            onMoveUp={!isPreview ? (i) => moveSection(i, 'up') : undefined}
                            onMoveDown={!isPreview ? (i) => moveSection(i, 'down') : undefined}
                            onDelete={!isPreview ? (i) => deleteSection(i) : undefined}
                        />
                    </div>
                </div>
            </main>
        </div>
    )
}
