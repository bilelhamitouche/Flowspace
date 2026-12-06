import MainLayout from "@/layouts/main-layout";
import { Head, usePage } from "@inertiajs/react";

function Settings() {
    const { currentWorkspace } = usePage().props;
    return (
        <>
            <Head title="Settings" />
            <div className="h-full w-full p-4">
                <h2 className="text-lg font-medium">
                    Workspace {currentWorkspace.name} settings
                </h2>
            </div>
        </>
    );
}

Settings.layout = (page: any) => <MainLayout>{page}</MainLayout>;

export default Settings;
