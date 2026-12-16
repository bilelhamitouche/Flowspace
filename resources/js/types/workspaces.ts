export type Workspace = {
    id: number;
    name: string;
    logo: string | null;
    type: "public" | "private";
    description: string | null;
    created_at: string;
    updated_at: string;
};
