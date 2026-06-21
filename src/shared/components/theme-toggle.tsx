"use client"

import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { useSyncExternalStore } from "react"

import { Button } from "@/components/ui/button"

function subscribe() {
    return () => {}
}

export function ThemeToggle() {
    const { resolvedTheme, setTheme } = useTheme()
    const mounted = useSyncExternalStore(
        subscribe,
        () => true,
        () => false
    )

    if (!mounted) {
        return (
            <Button
                variant="outline"
                size="icon"
                className="size-9"
                aria-label="Переключить тему"
                disabled
            />
        )
    }

    const isDark = resolvedTheme === "dark"

    return (
        <Button
            variant="outline"
            size="icon"
            className="size-9 border-border/80 bg-card/80 backdrop-blur-sm"
            aria-label={isDark ? "Включить светлую тему" : "Включить тёмную тему"}
            onClick={() => setTheme(isDark ? "light" : "dark")}
        >
            {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
        </Button>
    )
}
