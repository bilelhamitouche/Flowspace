import { Popover } from "@base-ui/react";
import { SidebarMenuButton } from "./ui/sidebar";
import Button from "./ui/button";
import { Workspace } from "@/types/workspaces";
import { FaCirclePlus } from "react-icons/fa6";
import { router } from "@inertiajs/react";
import { useState } from "react";

export default function WorkspaceSwitcher({
    workspaces,
    currentWorkspace,
}: {
    currentWorkspace: Workspace;
    workspaces: Workspace[];
}) {
    const [open, setOpen] = useState(false);
    function toggleSwitcher() {
        setOpen((open) => !open);
    }
    return (
        <Popover.Root open={open}>
            <Popover.Trigger
                onClick={toggleSwitcher}
                render={
                    <SidebarMenuButton size="xl">
                        {currentWorkspace.name}
                    </SidebarMenuButton>
                }
            />
            <Popover.Portal>
                <Popover.Positioner sideOffset={8}>
                    <Popover.Popup className="bg-background w-2xs min-w-0 space-y-2 rounded-sm p-2 shadow-sm">
                        <Popover.Title className="text-sm font-semibold">
                            Workspaces
                        </Popover.Title>
                        <div className="flex flex-col gap-1">
                            {workspaces.map((workspace) => (
                                <Button
                                    variant="ghost"
                                    key={workspace.id}
                                    className="w-full"
                                    onClick={() => {
                                        router.post("/workspace/switch");
                                        toggleSwitcher();
                                    }}
                                >
                                    {workspace.name}
                                </Button>
                            ))}
                        </div>
                        <Button className="w-full">
                            <FaCirclePlus />
                            <span>Create workspace</span>
                        </Button>
                    </Popover.Popup>
                </Popover.Positioner>
            </Popover.Portal>
        </Popover.Root>
    );
}
