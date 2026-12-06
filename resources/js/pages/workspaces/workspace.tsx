import MainLayout from "@/layouts/main-layout";
import { Head, usePage } from "@inertiajs/react";

function Workspace() {
    const { currentWorkspace } = usePage().props;
    return (
        <>
            <Head title={currentWorkspace.name} />
            <div className="p-4">
                <h1 className="text-lg font-medium">
                    Workspace {currentWorkspace.id}
                </h1>
            </div>
        </>
    );
}

Workspace.layout = (page: any) => <MainLayout>{page}</MainLayout>;

export default Workspace;
