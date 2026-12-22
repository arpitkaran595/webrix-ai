"use client"

import { Navbar } from "@/components/site/Navbar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { motion } from "framer-motion"
import { ArrowRight, Sparkles, Wand2 } from "lucide-react"

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-primary/30">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 flex flex-col items-center text-center overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-primary/20 rounded-full blur-[120px] -z-10 opacity-50 animate-pulse" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs font-medium text-primary mb-6"
        >
          <Sparkles className="w-3 h-3" />
          <span>AI-Powered Website Builder</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold tracking-tight mb-6 max-w-4xl bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60"
        >
          From <span className="text-primary">prompt</span> to product <br /> in seconds.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl"
        >
          Describe your dream website, and watch Webrix build it, write the copy, and publish it. No coding required.
        </motion.p>

        {/* Prompt Input Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="w-full max-w-2xl relative group"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-primary to-purple-600 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000" />
          <div className="relative flex items-center bg-background border border-white/10 rounded-xl p-2 shadow-2xl">
            <div className="pl-4 text-muted-foreground">
              <Wand2 className="w-5 h-5" />
            </div>
            <Input
              className="border-0 bg-transparent focus-visible:ring-0 text-lg py-6 placeholder:text-muted-foreground/50"
              placeholder="Create a portfolio for a freelance photographer..."
            />
            <Button size="lg" className="h-12 px-8 rounded-lg bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/25 transition-all hover:scale-105">
              Generate <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </motion.div>

        {/* Example Prompts */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 flex flex-wrap justify-center gap-3 text-sm text-muted-foreground"
        >
          <span className="opacity-50">Try:</span>
          {["SaaS Landing Page", "Sushi Restaurant", "Personal Blog", "Architecture Firm"].map((prompt, i) => (
            <button key={i} className="px-3 py-1 rounded-full border border-white/10 hover:bg-white/5 hover:border-primary/50 transition-colors">
              "{prompt}"
            </button>
          ))}
        </motion.div>
      </section>

      {/* Features Grid Mockup */}
      <section className="py-20 px-6 border-t border-white/5 bg-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "AI Generation", desc: "Instantly generate layouts, copy, and images tailored to your brand." },
              { title: "Live Visual Editor", desc: "Tweak every detail with a drag-and-drop editor that feels magical." },
              { title: "Instant Publishing", desc: "Get a live .webrix.app subdomain instantly, or connect your own domain." }
            ].map((feature, i) => (
              <div key={i} className="p-6 rounded-2xl bg-black/50 border border-white/10 hover:border-primary/50 transition-colors group">
                <div className="h-12 w-12 rounded-lg bg-primary/20 flex items-center justify-center mb-4 text-primary group-hover:scale-110 transition-transform">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
