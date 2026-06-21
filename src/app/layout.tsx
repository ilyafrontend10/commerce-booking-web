import type { Metadata } from "next"
import { Inter, JetBrains_Mono, Onest } from "next/font/google"

import { ThemeProvider } from "@/shared/components/theme-provider"
import { siteConfig } from "@/shared/config/site"
import "./globals.css"

const inter = Inter({
    variable: "--font-inter",
    subsets: ["latin", "cyrillic"],
    display: "swap",
})

const onest = Onest({
    variable: "--font-onest",
    subsets: ["latin", "cyrillic"],
    display: "swap",
})

const jetbrainsMono = JetBrains_Mono({
    variable: "--font-jetbrains-mono",
    subsets: ["latin", "cyrillic"],
    display: "swap",
})

export const metadata: Metadata = {
    title: siteConfig.name,
    description: siteConfig.description,
}

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html
            lang="ru"
            className={`${inter.variable} ${onest.variable} ${jetbrainsMono.variable} h-full antialiased`}
            suppressHydrationWarning
        >
            <body className="min-h-full flex flex-col">
                <ThemeProvider
                    attribute="class"
                    defaultTheme="system"
                    enableSystem
                    disableTransitionOnChange
                >
                    {children}
                </ThemeProvider>
            </body>
        </html>
    )
}
