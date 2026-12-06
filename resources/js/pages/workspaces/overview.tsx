import MainLayout from "@/layouts/main-layout";
import { Head, usePage } from "@inertiajs/react";

function Overview() {
    const { currentWorkspace } = usePage().props;
    return (
        <>
            <Head title="Overview" />
            <div className="h-full w-full p-4">
                <h2 className="text-lg font-medium">
                    Workspace {currentWorkspace.name} overview
                </h2>
            </div>
        </>
    );
}

Overview.layout = (page: any) => <MainLayout>{page}</MainLayout>;

export default Overview;
