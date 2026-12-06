import { createContext, useContext, useEffect, useState } from "react";
import DropdownMenu, {
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import Button from "./ui/button";
import { router } from "@inertiajs/react";

export type Theme = "dark" | "light" | "system";
export type ResolvedTheme = "dark" | "light";

export type ThemeState = {
    theme: Theme;
    setTheme: (theme: Theme) => void;
    resolvedTheme: ResolvedTheme;
};

type ThemeProviderProps = {
    children: React.ReactNode;
    initialTheme?: Theme;
    forceLight?: boolean;
};

const ThemeContext = createContext<ThemeState | null>(null);

export function ThemeProvider({
    children,
    initialTheme = "system",
    forceLight = false,
}: ThemeProviderProps) {
    const [theme, setThemeState] = useState<Theme>(initialTheme);
    const [systemTheme, setSystemTheme] = useState<ResolvedTheme>("light");

    function setTheme(newTheme: Theme) {
        setThemeState(newTheme);

        router.patch(
            "/settings/user-preferences",
            {
                theme: newTheme,
            },
            {
                preserveState: true,
                preserveScroll: true,
            },
        );
    }
    useEffect(() => {
        const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

        function updateSystemTheme() {
            setSystemTheme(mediaQuery.matches ? "dark" : "light");
        }

        updateSystemTheme();

        mediaQuery.addEventListener("change", updateSystemTheme);

        return () => {
            mediaQuery.removeEventListener("change", updateSystemTheme);
        };
    }, []);

    const resolvedTheme: ResolvedTheme = forceLight
        ? "light"
        : theme === "system"
          ? systemTheme
          : theme;

    useEffect(() => {
        document.documentElement.classList.toggle(
            "dark",
            resolvedTheme === "dark",
        );
    }, [resolvedTheme]);
    return (
        <ThemeContext.Provider
            value={{
                theme,
                setTheme,
                resolvedTheme,
            }}
        >
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);

    if (!context) {
        throw new Error("has to be inside of a theme provider");
    }
    return context;
}

export function ThemeToggle() {
    const { theme, setTheme } = useTheme();
    return (
        <DropdownMenu>
            <DropdownMenuTrigger
                render={
                    <Button variant="outline">{theme[0].toUpperCase()}</Button>
                }
            />
            <DropdownMenuContent className="w-32">
                <DropdownMenuItem onClick={() => setTheme("system")}>
                    System
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("dark")}>
                    Dark
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("light")}>
                    Light
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
