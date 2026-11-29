import { Popover } from "@base-ui/react";
import { SidebarMenuButton } from "./ui/sidebar";
import Button from "./ui/button";
import { Workspace } from "@/types/workspaces";

export default function WorkspaceSwitcher({
    workspaces,
    currentWorkspace,
}: {
    currentWorkspace: Workspace;
    workspaces: Workspace[];
}) {
    console.log(currentWorkspace.name);
    return (
        <Popover.Root>
            <Popover.Trigger
                render={
                    <SidebarMenuButton size="xl">
                        {currentWorkspace.name}
                    </SidebarMenuButton>
                }
            />
            <Popover.Portal>
                <Popover.Positioner sideOffset={8}>
                    <Popover.Popup className="p-2">
                        <Popover.Title>Switch workspace</Popover.Title>
                        {workspaces.map((workspace) => (
                            <Button
                                key={workspace.id}
                                className="w-full"
                                onClick={() =>
                                    console.log(
                                        "Switched workspaces to:",
                                        workspace.name,
                                    )
                                }
                            >
                                {workspace.name}
                            </Button>
                        ))}
                    </Popover.Popup>
                </Popover.Positioner>
            </Popover.Portal>
        </Popover.Root>
    );
}
