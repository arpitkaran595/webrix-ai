import { prisma } from "@/lib/prisma"
import { notFound } from "next/navigation"
import { SiteData } from "@/types/site"
import { EditorShell } from "@/components/editor/EditorShell"

export default async function BuilderPage({ params }: { params: { id: string } }) {
    const project = await prisma.project.findUnique({
        where: { id: params.id },
    })

    if (!project) return notFound()

    const initialSiteData = JSON.parse(project.content) as SiteData

    return (
        <EditorShell project={project} initialData={initialSiteData} />
    )
}
