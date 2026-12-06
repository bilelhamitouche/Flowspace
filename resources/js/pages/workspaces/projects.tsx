import MainLayout from "@/layouts/main-layout";
import { Head, usePage } from "@inertiajs/react";

function Projects() {
    const { currentWorkspace } = usePage().props;
    return (
        <>
            <Head title="Projects" />
            <div className="h-full w-full p-4">
                <h2 className="text-lg font-medium">
                    Workspace {currentWorkspace.name} projects
                </h2>
            </div>
        </>
    );
}

Projects.layout = (page: any) => <MainLayout>{page}</MainLayout>;

export default Projects;
