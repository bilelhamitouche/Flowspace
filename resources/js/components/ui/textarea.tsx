import { cn } from "@/lib/utils";
import { ComponentProps } from "react";

interface TextareaProps extends ComponentProps<"textarea"> {}

export default function Textarea({ className, ...props }: TextareaProps) {
    return (
        <textarea
            className={cn(
                "inline-flex shrink-0 items-center justify-center gap-2",
                "border border-surface-secondary",
                "transition-colors duration-100",
                "bg-inherit text-foreground",
                "focus-visible:focus-ring",
                "focus-visible:outline-2 focus-visible:outline-offset-2",
                "focus-visible:outline-focus-ring",
                "disabled:cursor-not-allowed disabled:opacity-50",
                "pressed:translate-y-px rounded-sm",
                "text-sm px-3 py-2",
                className,
            )}
            {...props}
        />
    );
}
