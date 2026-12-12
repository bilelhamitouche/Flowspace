import { Popover } from "@base-ui/react";
import { SidebarMenuButton } from "./ui/sidebar";
import Button from "./ui/button";
import { Workspace } from "@/types/workspaces";
import { FaChevronDown, FaChevronUp } from "react-icons/fa6";
import { router } from "@inertiajs/react";
import { useState } from "react";
import CreateWorkspaceModal from "./create-workspace-modal";

export default function WorkspaceSwitcher({
    workspaces,
    currentWorkspace,
}: {
    currentWorkspace: Workspace;
    workspaces: Workspace[];
}) {
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    return (
        <Popover.Root open={open} onOpenChange={setOpen}>
            <Popover.Trigger
                render={
                    <SidebarMenuButton
                        variant="outline"
                        className="flex w-full items-center justify-between"
                        size="xl"
                    >
                        <span>{currentWorkspace.name}</span>
                        <div className="flex flex-col items-center justify-center">
                            <FaChevronUp size="11" />
                            <FaChevronDown size="11" />
                        </div>
                    </SidebarMenuButton>
                }
            />
            <Popover.Portal>
                <Popover.Positioner sideOffset={8}>
                    <Popover.Popup className="bg-background border-border w-2xs min-w-0 space-y-2 rounded-sm border p-2">
                        <Popover.Title className="text-sm font-semibold">
                            Workspaces
                        </Popover.Title>
                        <div className="flex flex-col gap-1">
                            {workspaces.map((workspace) => (
                                <Button
                                    variant={
                                        currentWorkspace.id === workspace.id
                                            ? "outline"
                                            : "ghost"
                                    }
                                    key={workspace.id}
                                    className="w-full"
                                    onClick={() => {
                                        router.post(
                                            "/workspace/switch",
                                            {
                                                workspace_id: workspace.id,
                                            },
                                            {
                                                onStart: () => setLoading(true),
                                                onFinish: () =>
                                                    setLoading(false),
                                                onSuccess: () =>
                                                    setLoading(false),
                                            },
                                        );
                                        setOpen(false);
                                    }}
                                >
                                    {workspace.name}
                                </Button>
                            ))}
                            <CreateWorkspaceModal loading={loading} />
                        </div>
                    </Popover.Popup>
                </Popover.Positioner>
            </Popover.Portal>
        </Popover.Root>
    );
}
