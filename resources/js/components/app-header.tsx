import SearchBar from "./search-bar";
import { ThemeToggle } from "./theme-toggle";
import { SidebarTrigger } from "./ui/sidebar";

export default function AppHeader() {
    return (
        <header className="flex items-center gap-4 p-4 shadow-sm">
            <SidebarTrigger />
            <SearchBar />
            <div className="ml-auto">
                <ThemeToggle />
            </div>
        </header>
    );
}
