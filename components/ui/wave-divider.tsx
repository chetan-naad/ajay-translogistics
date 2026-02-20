/**
 * WaveDivider – a reusable SVG wave that bridges two sections.
 * `flip` reverses the wave direction.
 * `fromColor` / `toColor` should be Tailwind-compatible fill values.
 */
export function WaveDivider({
    fromColor = "#020617",
    toColor = "white",
    flip = false,
}: {
    fromColor?: string
    toColor?: string
    flip?: boolean
}) {
    return (
        <div
            className="relative w-full overflow-hidden leading-none"
            style={{ background: fromColor }}
            aria-hidden="true"
        >
            <svg
                viewBox="0 0 1440 80"
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="none"
                className={`block w-full h-16 lg:h-20 ${flip ? "scale-y-[-1]" : ""}`}
                style={{ fill: toColor }}
            >
                <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" />
            </svg>
        </div>
    )
}
