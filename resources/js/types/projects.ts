export type Project = {
    id: number;
    name: string;
    description: string | null;
    visibility: "public" | "private" | "workspace";
    background_image: string | null;
    created_at: string;
    updated_at: string;
};
