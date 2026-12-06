import MainLayout from "@/layouts/main-layout";
import { Head } from "@inertiajs/react";

function Notifications() {
    return (
        <>
            <Head title="Notifications" />
            <div className="h-full w-full p-4">
                <h2 className="text-lg font-medium">Notifications</h2>
            </div>
        </>
    );
}

Notifications.layout = (page: any) => <MainLayout>{page}</MainLayout>;

export default Notifications;
