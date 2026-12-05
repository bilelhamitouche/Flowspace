import AppHeader from "@/components/app-header";
import AppSidebar from "@/components/app-sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";

export default function MainLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <SidebarProvider>
            <div className="flex h-screen w-full">
                <AppSidebar />
                <div className="h-full w-full">
                    <AppHeader />
                    <main className="h-full w-full">{children}</main>
                </div>
            </div>
        </SidebarProvider>
    );
}
