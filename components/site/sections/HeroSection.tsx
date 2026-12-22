import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { EditableText } from "../EditableText"

export function HeroSection({ content, styles }: { content: any, styles?: any }) {
    return (
        <section className="py-20 px-6 flex flex-col items-center text-center bg-background text-foreground relative overflow-hidden">
            {/* Background pattern if any */}
            <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="mb-6 max-w-4xl"
            >
                <EditableText
                    as="h1"
                    initialValue={content.headline}
                    className="text-4xl md:text-6xl font-bold tracking-tight inline-block"
                    onChange={(val) => console.log('Headline updated:', val)}
                />
            </motion.div>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="mb-10 max-w-2xl"
            >
                <EditableText
                    as="p"
                    initialValue={content.subheadline}
                    className="text-xl text-muted-foreground inline-block"
                />
            </motion.div>
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
            >
                <Button size="lg" className="rounded-full px-8">{content.ctaText}</Button>
            </motion.div>
        </section>
    )
}
