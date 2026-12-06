import MainLayout from "@/layouts/main-layout";
import { Head } from "@inertiajs/react";

function MyCalendar() {
    return (
        <>
            <Head title="My Calendar" />
            <div className="h-full w-full p-4">
                <h2 className="text-lg font-medium">My Calendar</h2>
            </div>
        </>
    );
}

MyCalendar.layout = (page: any) => <MainLayout>{page}</MainLayout>;

export default MyCalendar;
