import { InertiaLinkProps, Link } from "@inertiajs/react";
import { ComponentProps } from "react";

export function Breadcrumb({ children, ...props }: ComponentProps<"div">) {
    return <div {...props}>{children}</div>;
}

export function BreadcrumbList({
    children,
    className,
    ...props
}: ComponentProps<"div">) {
    return (
        <div
            className="text-muted-foreground flex items-center gap-2"
            {...props}
        >
            {children}
        </div>
    );
}

export function BreadcrumbItem({
    children,
    className,
    ...props
}: ComponentProps<"div">) {
    return <span {...props}>{children}</span>;
}

export function BreadcrumbLink({ children, ...props }: InertiaLinkProps) {
    return (
        <Link className="text-sm hover:underline" {...props}>
            {children}
        </Link>
    );
}
