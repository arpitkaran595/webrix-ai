import { SiteData, SiteSection } from "@/types/site"
import { HeroSection } from "./sections/HeroSection"
import { FeaturesSection } from "./sections/FeaturesSection"
import { FooterSection } from "./sections/FooterSection"
import { cn } from "@/lib/utils"

const SectionMap: Record<string, React.ComponentType<any>> = {
    hero: HeroSection,
    features: FeaturesSection,
    footer: FooterSection,
    // Add others as needed
}

import { ArrowUp, ArrowDown, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"

interface SiteRendererProps {
    site: SiteData
    className?: string
    onMoveUp?: (index: number) => void
    onMoveDown?: (index: number) => void
    onDelete?: (index: number) => void
}

export function SiteRenderer({ site, className, onMoveUp, onMoveDown, onDelete }: SiteRendererProps) {
    // Apply theme styles (fonts, colors) - CSS variables would be best here
    // For now, we assume global styles or mapped via `site.config.theme`

    return (
        <div className={cn("bg-background min-h-screen pb-20", className)}>
            {site.sections.map((section, index) => {
                const Component = SectionMap[section.type]
                if (!Component) return <div key={section.id} className="p-4 bg-red-100 text-red-800">Unknown Section: {section.type}</div>

                return (
                    <div key={section.id} className="relative group border-2 border-transparent hover:border-primary/50 transition-colors">
                        {/* Section Controls */}
                        <div className="absolute right-4 top-4 z-10 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 shadow-sm rounded-md p-1 border">
                            <Button
                                variant="ghost" size="icon" className="h-6 w-6"
                                onClick={() => onMoveUp?.(index)}
                                disabled={index === 0}
                            >
                                <ArrowUp className="h-3 w-3" />
                            </Button>
                            <Button
                                variant="ghost" size="icon" className="h-6 w-6"
                                onClick={() => onMoveDown?.(index)}
                                disabled={index === site.sections.length - 1}
                            >
                                <ArrowDown className="h-3 w-3" />
                            </Button>
                            <div className="w-px h-4 bg-border mx-1" />
                            <Button
                                variant="ghost" size="icon" className="h-6 w-6 text-destructive hover:text-destructive hover:bg-destructive/10"
                                onClick={() => onDelete?.(index)}
                            >
                                <Trash2 className="h-3 w-3" />
                            </Button>
                        </div>

                        <Component content={section.content} styles={section.styles} />
                    </div>
                )
            })}
        </div>
    )
}
