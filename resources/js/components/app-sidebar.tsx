import {
    FaBell,
    FaCalendarDays,
    FaChartGantt,
    FaFolderTree,
    FaGears,
    FaInbox,
    FaStar,
    FaUsers,
} from "react-icons/fa6";
import Logo from "./logo";
import Sidebar, {
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuItem,
    SidebarMenuLink,
} from "./ui/sidebar";
import UserDropdown from "./user-dropdown";
import WorkspaceSwitcher from "./workspace-switcher";
import { usePage } from "@inertiajs/react";

export default function AppSidebar() {
    const { workspaces, currentWorkspace } = usePage().props;
    return (
        <Sidebar className="p-2">
            <SidebarHeader className="flex w-full flex-col items-center justify-center">
                <Logo />
                <WorkspaceSwitcher
                    workspaces={workspaces}
                    currentWorkspace={currentWorkspace}
                />
            </SidebarHeader>
            <SidebarContent>
                <div className="flex flex-col gap-2 py-4">
                    <span className="text-sm font-semibold">Personal</span>
                    <SidebarMenu>
                        <SidebarMenuItem>
                            <SidebarMenuLink href="/my-tasks">
                                <FaInbox />
                                <span>My tasks</span>
                            </SidebarMenuLink>
                        </SidebarMenuItem>
                        <SidebarMenuItem>
                            <SidebarMenuLink href="/my-calendar">
                                <FaCalendarDays />
                                <span>My calendar</span>
                            </SidebarMenuLink>
                        </SidebarMenuItem>
                        <SidebarMenuItem>
                            <SidebarMenuLink href="/favorites">
                                <FaStar />
                                <span>Favorites</span>
                            </SidebarMenuLink>
                        </SidebarMenuItem>
                        <SidebarMenuItem>
                            <SidebarMenuLink href="/notifications">
                                <FaBell />
                                <span>Notifications</span>
                            </SidebarMenuLink>
                        </SidebarMenuItem>
                    </SidebarMenu>
                </div>
                <div className="flex flex-col gap-2 py-4">
                    <span className="text-sm font-semibold">Workspace</span>
                    <SidebarMenu>
                        <SidebarMenuItem>
                            <SidebarMenuLink
                                href={`/workspaces/${currentWorkspace.id}/overview`}
                            >
                                <FaChartGantt />
                                <span>Overview</span>
                            </SidebarMenuLink>
                        </SidebarMenuItem>
                        <SidebarMenuItem>
                            <SidebarMenuLink
                                href={`/workspaces/${currentWorkspace.id}/projects`}
                            >
                                <FaFolderTree />
                                <span>Projects</span>
                            </SidebarMenuLink>
                        </SidebarMenuItem>
                        <SidebarMenuItem>
                            <SidebarMenuLink
                                href={`/workspaces/${currentWorkspace.id}/members`}
                            >
                                <FaUsers />
                                <span>Members</span>
                            </SidebarMenuLink>
                        </SidebarMenuItem>
                        <SidebarMenuItem>
                            <SidebarMenuLink
                                href={`/workspaces/${currentWorkspace.id}/settings`}
                            >
                                <FaGears />
                                <span>Settings</span>
                            </SidebarMenuLink>
                        </SidebarMenuItem>
                    </SidebarMenu>
                </div>
            </SidebarContent>
            <SidebarFooter className="border-t border-t-muted/50 pt-2">
                <UserDropdown />
            </SidebarFooter>
        </Sidebar>
    );
}
