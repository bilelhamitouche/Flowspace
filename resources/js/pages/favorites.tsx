import MainLayout from "@/layouts/main-layout";
import { Head } from "@inertiajs/react";

function Favorites() {
    return (
        <>
            <Head title="Favorites" />
            <div className="h-full w-full p-4">
                <h2 className="text-lg font-medium">Favorites</h2>
            </div>
        </>
    );
}

Favorites.layout = (page: any) => <MainLayout>{page}</MainLayout>;

export default Favorites;
