import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2 } from "lucide-react"

export function FeaturesSection({ content }: { content: any }) {
    return (
        <section className="py-20 px-6 bg-muted/30">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold mb-4">{content.headline}</h2>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                    {content.items?.map((item: any, i: number) => (
                        <Card key={i} className="border-none shadow-sm">
                            <CardHeader>
                                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-2 text-primary">
                                    <CheckCircle2 className="w-5 h-5" />
                                </div>
                                <CardTitle className="text-xl">{item.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground">{item.description}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}
