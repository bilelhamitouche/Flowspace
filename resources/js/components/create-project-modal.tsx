import { Dialog, Toast, useToastManager } from "@base-ui/react";
import Button from "./ui/button";
import Input from "./ui/input";
import { useForm } from "@inertiajs/react";
import { SubmitEvent, useState } from "react";
import Textarea from "./ui/textarea";

export default function CreateProjectModal() {
    const [open, setOpen] = useState(false);
    const toastManager = Toast.useToastManager();
    const { data, setData, post, processing, errors } = useForm({
        name: "",
        description: "",
        workspace: "",
        start_date: "",
        due_date: "",
    });
    function submit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        post("/projects", {
            onSuccess: () => {
                setOpen(false);
                toastManager.add({
                    title: "Success",
                    description: "Project created successfully",
                    type: "success",
                });
            },
            onError: () => {
                console.log(errors);
                toastManager.add({
                    title: "Error!!",
                    description: "Could not create project",
                    type: "error",
                });
            },
        });
    }
    return (
        <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger render={<Button>New project</Button>} />
            <Dialog.Portal>
                <Dialog.Backdrop className="fixed inset-0 min-h-dvh bg-black opacity-20 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0 dark:opacity-20 supports-[-webkit-touch-callout:none]:absolute" />
                <Dialog.Popup className="bg-background text-foreground fixed top-1/2 left-1/2 flex min-w-xs -translate-x-1/2 -translate-y-1/2 flex-col gap-3 rounded-sm p-4 md:w-md md:min-w-sm">
                    <div className="flex flex-col gap-1">
                        <Dialog.Title className="text-lg font-semibold">
                            Create Project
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
                                placeholder="Enter project name"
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
                                placeholder="Enter project description"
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
                                disabled={processing}
                                aria-disabled={processing}
                                render={
                                    <Button variant="destructive">
                                        Cancel
                                    </Button>
                                }
                            />
                            <Button
                                disabled={processing}
                                aria-disabled={processing}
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
