import NotificationsDropdown from "./notifications-dropdown";
import SearchBar from "./search-bar";
import { ThemeToggle } from "./theme-toggle";
import { SidebarTrigger } from "./ui/sidebar";

export default function AppHeader() {
    return (
        <header className="border-border flex items-center gap-4 border-b p-4">
            <SidebarTrigger />
            <SearchBar />
            <div className="ml-auto flex items-center gap-4">
                <NotificationsDropdown />
                <ThemeToggle />
            </div>
        </header>
    );
}
