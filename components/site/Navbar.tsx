"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

export function Navbar() {
    return (
        <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between px-6 py-4 backdrop-blur-md bg-background/80 fixed w-full z-50 border-b border-white/5"
        >
            <div className="flex items-center gap-2">
                <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center font-bold text-white">
                    W
                </div>
                <span className="text-xl font-bold tracking-tight">Webrix</span>
            </div>

            <div className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
                <Link href="#features" className="hover:text-primary transition-colors">Features</Link>
                <Link href="#pricing" className="hover:text-primary transition-colors">Pricing</Link>
                <Link href="#examples" className="hover:text-primary transition-colors">Examples</Link>
            </div>

            <div className="flex items-center gap-4">
                <Link href="/login">
                    <Button variant="ghost" size="sm">Log in</Button>
                </Link>
                <Link href="/signup">
                    <Button size="sm" className="bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20">
                        Sign up
                    </Button>
                </Link>
            </div>
        </motion.nav>
    )
}
