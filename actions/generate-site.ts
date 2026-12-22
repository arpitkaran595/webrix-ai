"use server"

import { generateSite } from "@/lib/ai"
import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"

export async function createSiteAction(formData: FormData) {
    const prompt = formData.get("prompt") as string

    if (!prompt) return

    // 1. Generate Site Data (Mock AI)
    const siteData = await generateSite(prompt)

    // 2. Save to DB (Prisma)
    // For MVP/Demo without login working perfectly, we might need a "demo-user" ID or similar 
    // if actual auth isn't forcing a login. 
    // But we have NextAuth setup. We should get session.

    // For now, let's assume a hardcoded user ID if session fails, or "demo-user" 
    // (We need to ensure User exists though).
    // Let's create a user if not exists or just use a demo ID if we are in "Public Demo" mode.
    // Ideally, use auth().

    const userId = "demo-user-123" // We should create this user in seed if strictly relational

    // Since we use SQLite and didn't seed, this might fail on foreign key.
    // We'll create the user upsert just in case.
    try {
        await prisma.user.upsert({
            where: { id: userId },
            update: {},
            create: { id: userId, email: "demo@webrix.app", name: "Demo User" }
        })

        const project = await prisma.project.create({
            data: {
                name: siteData.config.title,
                description: prompt,
                subdomain: `site-${Date.now()}`, // Temp subdomain
                userId: userId,
                content: JSON.stringify(siteData),
                published: false
            }
        })

        return { success: true, projectId: project.id }
    } catch (e) {
        console.error(e)
        return { success: false, error: "Failed to create project" }
    }
}
