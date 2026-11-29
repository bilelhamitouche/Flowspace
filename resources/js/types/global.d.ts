import type { Auth } from "@/types/auth";
import { Workspace } from "./workspaces";

declare module "react" {
    interface InputHTMLAttributes<T> {
        passwordrules?: string;
    }
}

declare module "@inertiajs/core" {
    export interface InertiaConfig {
        sharedPageProps: {
            name: string;
            auth: Auth;
            workspaces: Workspace[];
            currentWorkspace: Workspace;
            sidebarOpen: boolean;
            [key: string]: unknown;
        };
    }
}
