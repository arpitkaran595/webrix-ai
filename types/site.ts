export type SiteConfig = {
    id: string
    title: string
    theme: {
        primaryColor: string
        fontHeading: string
        fontBody: string
        radius: 'none' | 'sm' | 'md' | 'lg' | 'full'
    }
}

export type SectionType = 'hero' | 'features' | 'testimonials' | 'pricing' | 'faq' | 'contact' | 'footer'

export interface SiteSection {
    id: string
    type: SectionType
    content: Record<string, any> // Flexible content based on type
    styles?: Record<string, any>
}

export interface SiteData {
    config: SiteConfig
    sections: SiteSection[]
}

// Example Schema for a Hero Section
export interface HeroSectionContent {
    headline: string
    subheadline: string
    ctaText: string
    ctaLink: string
    backgroundImage?: string
}
