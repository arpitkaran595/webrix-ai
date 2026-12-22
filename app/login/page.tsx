import { Metadata } from "next"
import Link from "next/link"
import { UserAuthForm } from "@/components/auth/AuthForm"

export const metadata: Metadata = {
    title: "Login - Webrix",
    description: "Login to your account",
}

export default function LoginPage() {
    return (
        <div className="container relative h-screen flex-col items-center justify-center grid lg:max-w-none lg:grid-cols-2 lg:px-0">
            <Link
                href="/signup"
                className="absolute right-4 top-4 md:right-8 md:top-8 text-sm font-medium hover:text-primary"
            >
                Sign up
            </Link>
            <div className="relative hidden h-full flex-col bg-muted p-10 text-white dark:border-r lg:flex">
                <div className="absolute inset-0 bg-primary/20 bg-[url('/grid.svg')] bg-center" />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
                <div className="relative z-20 flex items-center text-lg font-medium">
                    <div className="h-8 w-8 mr-2 bg-primary rounded-lg flex items-center justify-center font-bold text-white">
                        W
                    </div>
                    Webrix
                </div>
                <div className="relative z-20 mt-auto">
                    <blockquote className="space-y-2">
                        <p className="text-lg">
                            &ldquo;Webrix helped me launch my portfolio in 5 minutes. The AI design generation is simply mind-blowing.&rdquo;
                        </p>
                        <footer className="text-sm">Sofia Davis</footer>
                    </blockquote>
                </div>
            </div>
            <div className="p-8">
                <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
                    <div className="flex flex-col space-y-2 text-center">
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Welcome back
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Enter your email to sign in to your account
                        </p>
                    </div>
                    <UserAuthForm mode="login" />
                    <p className="px-8 text-center text-sm text-muted-foreground">
                        <Link href="/" className="hover:text-brand underline underline-offset-4">
                            Back to Home
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    )
}
