import { useTheme } from "./theme-toggle";

export default function Logo({
    width,
    height,
}: {
    width?: number;
    height?: number;
}) {
    const { resolvedTheme } = useTheme();
    return (
        <img
            src={resolvedTheme === "dark" ? "/logo-dark.png" : "/logo.png"}
            alt="Flowspace"
            width={width ? width : 150}
            height={height ? height : 80}
        />
    );
}
