"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

import { Loader2, Monitor, Phone, RefreshCcw, Save, Share, Type, Palette } from "lucide-react"
import type { SiteData } from "@/types/site"
import { useState } from "react"

interface SidebarProps {
    siteData: SiteData
    onUpdateConfig: (config: SiteData['config']) => void
    onRegenerate: () => void
    onPublish: () => void
    isSaving: boolean
}

export function EditorSidebar({ siteData, onUpdateConfig, onRegenerate, onPublish, isSaving }: SidebarProps) {
    const [activeTab, setActiveTab] = useState("design")

    return (
        <aside className="w-80 border-r bg-background flex flex-col h-screen fixed left-0 top-0 overflow-y-auto z-20">
            <div className="p-4 border-b flex items-center gap-2">
                <div className="h-6 w-6 bg-primary rounded flex items-center justify-center font-bold text-xs text-white">W</div>
                <span className="font-semibold">Webrix Editor</span>
            </div>

            <div className="flex border-b">
                <button
                    onClick={() => setActiveTab("design")}
                    className={`flex-1 py-3 text-sm font-medium border-b-2 ${activeTab === 'design' ? 'border-primary text-primary' : 'border-transparent text-muted-foreground'}`}
                >
                    Design
                </button>
                <button
                    onClick={() => setActiveTab("theme")}
                    className={`flex-1 py-3 text-sm font-medium border-b-2 ${activeTab === 'theme' ? 'border-primary text-primary' : 'border-transparent text-muted-foreground'}`}
                >
                    Theme
                </button>
            </div>

            <div className="p-4 space-y-6 flex-1">
                {activeTab === 'design' && (
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <Label>Current Style</Label>
                            <div className="p-3 rounded-md bg-muted text-sm text-muted-foreground">
                                {siteData.sections[0]?.content.headline || "Custom Design"}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label>Actions</Label>
                            <Button onClick={onRegenerate} variant="outline" className="w-full justify-start">
                                <RefreshCcw className="mr-2 h-4 w-4" /> Regenerate Layout
                            </Button>
                        </div>
                    </div>
                )}

                {activeTab === 'theme' && (
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <Label>Primary Color</Label>
                            <div className="flex gap-2 flex-wrap">
                                {['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6'].map(color => (
                                    <button
                                        key={color}
                                        className={`w-8 h-8 rounded-full border-2 ${siteData.config.theme.primaryColor === color ? 'border-foreground' : 'border-transparent'}`}
                                        style={{ backgroundColor: color }}
                                        onClick={() => onUpdateConfig({ ...siteData.config, theme: { ...siteData.config.theme, primaryColor: color } })}
                                    />
                                ))}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label>Fonts</Label>
                            <div className="grid gap-2">
                                {['Inter', 'Playfair Display', 'Space Grotesk'].map(font => (
                                    <Button
                                        key={font} variant="outline" size="sm"
                                        className={`justify-start ${siteData.config.theme.fontHeading === font ? 'border-primary bg-primary/5' : ''}`}
                                        onClick={() => onUpdateConfig({ ...siteData.config, theme: { ...siteData.config.theme, fontHeading: font, fontBody: font } })}
                                    >
                                        <Type className="mr-2 h-4 w-4" /> {font}
                                    </Button>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>

            <div className="p-4 border-t space-y-2">
                <Button onClick={onPublish} disabled={isSaving} className="w-full">
                    {isSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                    Publish Changes
                </Button>
            </div>
        </aside>
    )
}
