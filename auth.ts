import NextAuth from "next-auth"
import { PrismaAdapter } from "@auth/prisma-adapter"
import { prisma } from "@/lib/prisma"
import Credentials from "next-auth/providers/credentials"
import Google from "next-auth/providers/google"

export const { handlers, auth, signIn, signOut } = NextAuth({
    adapter: PrismaAdapter(prisma),
    providers: [
        Google,
        Credentials({
            // Mock credentials for development/demo ease
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" }
            },
            authorize: async (credentials) => {
                // This is a demo/mock logic. In production, use real hashing.
                // For now, allow any login for testing flow smoothly.
                const user = { id: "1", name: "Demo User", email: "demo@webrix.app" }
                return user
            }
        })
    ],
    callbacks: {
        session: async ({ session, user }) => {
            if (session?.user && user?.id) {
                session.user.id = user.id
            }
            return session
        },
    },
})
