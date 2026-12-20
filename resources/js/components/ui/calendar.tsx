import { Popover } from "@base-ui/react";
import { DayPicker, getDefaultClassNames } from "@daypicker/react";
import { useState } from "react";
import { FaCalendar } from "react-icons/fa6";

interface DatePickerProps {
    value?: Date;
    onChange?: (date: Date | undefined) => void;
    placeholder?: string;
    disabled?: boolean;
    className?: string;
}

const defaultClassNames = getDefaultClassNames();

export default function DatePicker({
    value,
    onChange,
    placeholder = "Select date",
    disabled = false,
    className,
}: DatePickerProps) {
    const [open, setOpen] = useState(false);
    return (
        <Popover.Root open={open} onOpenChange={setOpen}>
            <Popover.Trigger
                disabled={disabled}
                className={`flex w-full items-center justify-between gap-2 rounded-md border border-border bg-background px-3 py-2 text-sm ${className ?? ""}`}
            >
                <span className={value ? "" : "text-muted-foreground"}>
                    {value ? value.toLocaleDateString() : placeholder}
                </span>
                <FaCalendar className="text-muted-foreground size-4" />
            </Popover.Trigger>

            <Popover.Portal>
                <Popover.Positioner
                    side="bottom"
                    align="start"
                    sideOffset={5}
                    className="z-50"
                >
                    <Popover.Popup className="bg-background border-border rounded-sm border p-2 shadow-sm">
                        <DayPicker
                            mode="single"
                            selected={value}
                            onSelect={(date) => {
                                onChange?.(date);
                            }}
                            classNames={{
                                ...defaultClassNames,
                                root: "p-2",
                                month: "space-y-4",
                                month_caption:
                                    "flex justify-center items-center relative",
                                caption_label: "text-sm font-semibold",
                                nav: "flex items-center gap-1 justify-between",
                                button_previous:
                                    "absolute left-2 top-2 size-8 flex items-center justify-center rounded-sm hover:bg-muted z-50 text-inherit",
                                chevron: `${defaultClassNames.chevron} fill-muted-foreground`,
                                button_next:
                                    "absolute right-2 top-2 flex items-center justify-center size-8 rounded-sm hover:bg-muted z-50 text-inherit",
                                month_grid: "w-full border-collapse",
                                weekdays: "flex",
                                weekday:
                                    "w-9 text-center text-xs font-medium text-muted-foreground",
                                week: "flex w-full mt-2",
                                day: "size-9 text-center text-sm",
                                day_button:
                                    "size-9 rounded-md hover:bg-accent transition-colors",
                                selected:
                                    "[&>button]:bg-primary [&>button]:text-primary-foreground",
                                today: "font-semibold text-primary",
                                outside: "text-muted-foreground opacity-50",
                                disabled: "text-muted-foreground opacity-30",
                            }}
                        />
                    </Popover.Popup>
                </Popover.Positioner>
            </Popover.Portal>
        </Popover.Root>
    );
}
