import { SiteData, SiteSection } from "@/types/site"

export async function generateSite(prompt: string): Promise<SiteData> {
    // Simulate AI delay
    await new Promise(resolve => setTimeout(resolve, 2000))

    // In a real app, this would call OpenAI
    // Here we return a deterministic "AI" response based on keywords or random

    const isSaaS = prompt.toLowerCase().includes("saas") || prompt.toLowerCase().includes("software")
    const isPortfolio = prompt.toLowerCase().includes("portfolio") || prompt.toLowerCase().includes("personal")

    const sections: SiteSection[] = [
        {
            id: "hero-1",
            type: "hero",
            content: {
                headline: isPortfolio ? "I Designing Digital Experiences" : "Automate Your Workflow with AI",
                subheadline: isPortfolio
                    ? "Hi, I'm Alex. I build accessible, pixel-perfect user interfaces."
                    : "The only platform you need to scale your business operations.",
                ctaText: isPortfolio ? "View Work" : "Get Started Free",
                ctaLink: "#",
            }
        },
        {
            id: "features-1",
            type: "features",
            content: {
                headline: isPortfolio ? "My Expertise" : "Why Choose Us",
                items: [
                    { title: isPortfolio ? "UI Design" : "Fast Integration", description: "Creating beautiful interfaces." },
                    { title: isPortfolio ? "Frontend Dev" : "Secure Cloud", description: "Robust React applications." },
                    { title: isPortfolio ? "Accessibility" : "24/7 Support", description: "Inclusive for everyone." },
                ]
            }
        },
        {
            id: "footer-1",
            type: "footer",
            content: {
                copyright: "© 2024 Webrix Generated Site."
            }
        }
    ]

    return {
        config: {
            id: "generated-site-1",
            title: isPortfolio ? "Alex Portfolio" : "SaaS Startup",
            theme: {
                primaryColor: "#3b82f6",
                fontHeading: "Inter",
                fontBody: "Inter",
                radius: "md"
            }
        },
        sections
    }
}
