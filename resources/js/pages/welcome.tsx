import BuiltForFocus from "@/components/built-for-focus";
import Features from "@/components/features";
import Footer from "@/components/footer";
import GetStarted from "@/components/get-started";
import Header from "@/components/header";
import Hero from "@/components/hero";
import Pricing from "@/components/pricing";
import { ThemeProvider } from "@/components/theme-toggle";
import { Head, router, usePage } from "@inertiajs/react";

export default function Welcome() {
    const { auth } = usePage().props;
    if (auth.user) {
        return router.visit(`/workspaces/${auth.user.current_workspace_id}`);
    }
    return (
        <ThemeProvider forceLight>
            <Head title="Flowspace" />
            <div className="bg-background text-foreground flex min-h-screen flex-col">
                <Header />
                <Hero />
                <div className="bg-surface w-full">
                    <Features />
                </div>
                <div className="bg-background w-full">
                    <BuiltForFocus />
                </div>
                <Pricing />
                <div className="bg-primary w-full">
                    <GetStarted />
                </div>
                <div className="bg-foreground w-full">
                    <Footer />
                </div>
            </div>
        </ThemeProvider>
    );
}
