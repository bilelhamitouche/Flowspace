import MainLayout from "@/layouts/main-layout";
import { Head } from "@inertiajs/react";

function MyTasks() {
    return (
        <>
            <Head title="My Tasks" />
            <div className="h-full w-full p-4">
                <h2 className="text-lg font-medium">My Tasks</h2>
            </div>
        </>
    );
}

MyTasks.layout = (page: any) => <MainLayout>{page}</MainLayout>;

export default MyTasks;
