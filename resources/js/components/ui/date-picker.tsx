import { cn } from "@/lib/utils";
import {
    DatePicker as ReactDatePicker,
    DatePickerProps,
} from "react-datepicker";

export default function DatePicker({
    children,
    className,
    ...props
}: DatePickerProps) {
    return <ReactDatePicker className={cn("", className)} {...props} />;
}
