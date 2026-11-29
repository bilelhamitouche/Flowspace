import Navbar from "@/components/navbar";
import DashboardLayout from "@/layouts/dashboard-layout";
import { Head } from "@inertiajs/react";

function Dashboard() {
    return (
        <>
            <Head title="Dashboard" />
            <div className="main-w-0 flex-1">
                <Navbar />
                <main className="p-4">Hello World</main>
            </div>
        </>
    );
}

Dashboard.layout = (page: any) => <DashboardLayout>{page}</DashboardLayout>;

export default Dashboard;
