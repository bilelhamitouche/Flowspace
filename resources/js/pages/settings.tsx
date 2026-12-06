import MainLayout from "@/layouts/main-layout";
import { Head } from "@inertiajs/react";

function Settings() {
    return (
        <>
            <Head title="Settings" />
            <div className="h-full w-full p-4">
                <h2 className="text-lg font-medium">Settings</h2>
            </div>
        </>
    );
}

Settings.layout = (page: any) => <MainLayout>{page}</MainLayout>;

export default Settings;
