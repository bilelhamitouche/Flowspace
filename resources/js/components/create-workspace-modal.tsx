import { Dialog, Toast } from "@base-ui/react";
import { FaCirclePlus } from "react-icons/fa6";
import Button from "./ui/button";
import Input from "./ui/input";
import { useForm } from "@inertiajs/react";
import { SubmitEvent, useState } from "react";
import Textarea from "./ui/textarea";

export default function CreateWorkspaceModal({
    loading,
}: {
    loading: boolean;
}) {
    const [open, setOpen] = useState(false);
    const toastManager = Toast.useToastManager();
    const { data, setData, post, processing, errors } = useForm({
        name: "",
        description: "",
    });
    function submit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        post("/workspaces", {
            onSuccess: () => {
                setOpen(false);
                toastManager.add({
                    title: "Success!!",
                    description: "Workspace created successfully",
                    type: "success",
                });
            },
            onError: () => {
                toastManager.add({
                    title: "Error!!",
                    description: "Could not create workspace",
                    type: "error",
                });
            },
        });
    }
    return (
        <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger
                render={
                    <Button size="lg" className="w-full">
                        <FaCirclePlus />
                        <span>Create workspace</span>
                    </Button>
                }
            />
            <Dialog.Portal>
                <Dialog.Backdrop className="fixed inset-0 min-h-dvh bg-black opacity-20 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0 dark:opacity-20 supports-[-webkit-touch-callout:none]:absolute" />
                <Dialog.Popup className="bg-background text-foreground fixed top-1/2 left-1/2 flex min-w-xs -translate-x-1/2 -translate-y-1/2 flex-col gap-3 rounded-sm p-4 shadow-sm md:min-w-md">
                    <div className="flex flex-col gap-1">
                        <Dialog.Title className="text-base font-semibold">
                            Create Workspace
                        </Dialog.Title>
                    </div>
                    <form
                        className="flex w-full flex-col items-start gap-3"
                        onSubmit={submit}
                    >
                        <div className="flex w-full flex-col items-start gap-2">
                            <label
                                htmlFor="name"
                                className="text-sm font-medium"
                            >
                                Name
                            </label>
                            <Input
                                id="name"
                                name="name"
                                value={data.name}
                                onChange={(e) =>
                                    setData("name", e.target.value)
                                }
                                placeholder="Enter workspace name"
                                className="w-full"
                            />
                            {errors.name && (
                                <span className="text-destructive text-sm">
                                    {errors.name}
                                </span>
                            )}
                        </div>
                        <div className="flex w-full flex-col items-start gap-2">
                            <label
                                htmlFor="description"
                                className="text-sm font-medium"
                            >
                                Description
                            </label>
                            <Textarea
                                id="description"
                                name="description"
                                value={data.description}
                                onChange={(e) =>
                                    setData("description", e.target.value)
                                }
                                placeholder="Enter workspace description"
                                className="w-full"
                            />
                            {errors.description && (
                                <span className="text-destructive text-sm">
                                    {errors.description}
                                </span>
                            )}
                        </div>
                        <div className="flex w-full items-center justify-end gap-3">
                            <Dialog.Close
                                disabled={processing || loading}
                                aria-disabled={processing || loading}
                                render={
                                    <Button variant="destructive">
                                        Cancel
                                    </Button>
                                }
                            />
                            <Button
                                disabled={processing || loading}
                                aria-disabled={processing || loading}
                                type="submit"
                            >
                                Create
                            </Button>
                        </div>
                    </form>
                </Dialog.Popup>
            </Dialog.Portal>
        </Dialog.Root>
    );
}
