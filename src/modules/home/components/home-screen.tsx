import { CalendarDays } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { ThemeToggle } from "@/shared/components/theme-toggle"
import { siteConfig } from "@/shared/config/site"

export function HomeScreen() {
    return (
        <div className="relative flex flex-1 items-center justify-center overflow-hidden p-6">
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-linear-to-br from-background via-secondary/50 to-accent/40 dark:via-secondary/30 dark:to-primary/10"
            />
            <div
                aria-hidden
                className="pointer-events-none absolute -top-24 left-1/2 size-[520px] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl dark:bg-primary/15"
            />
            <div
                aria-hidden
                className="pointer-events-none absolute -bottom-32 -right-16 size-[400px] rounded-full bg-accent/30 blur-3xl dark:bg-primary/8"
            />

            <div className="absolute top-4 right-4 z-10">
                <ThemeToggle />
            </div>

            <Card className="relative w-full max-w-md border-border/80 bg-card/95 shadow-xl shadow-primary/5 backdrop-blur-sm dark:border-border dark:bg-card/90 dark:shadow-primary/10">
                <CardHeader>
                    <div className="mb-2 flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-md shadow-primary/30">
                        <CalendarDays className="size-5" />
                    </div>
                    <CardTitle className="text-2xl tracking-tight">
                        {siteConfig.name}
                    </CardTitle>
                    <CardDescription className="text-base leading-relaxed">
                        {siteConfig.description}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                        Каркас проекта готов. Дальше — модули: авторизация,
                        компания, сотрудники и запись клиентов.
                    </p>
                </CardContent>
                <CardFooter>
                    <Button className="h-10 w-full text-base" disabled>
                        Начать работу
                    </Button>
                </CardFooter>
            </Card>
        </div>
    )
}
