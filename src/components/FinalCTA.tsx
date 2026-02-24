'use client';

interface FinalCTAProps {
    headline?: string;
    description?: string;
    buttonText?: string;
    buttonLink?: string;
}

export function FinalCTA({
    headline = "Don't build it until it passes.",
    description = "Every constraint surfaced, every risk owned — before your schematic editor opens.",
    buttonText = "Get Early Access — Free",
    buttonLink = "#"
}: FinalCTAProps) {
    // Handle line breaks in headline
    const headlineLines = headline.split('\n');

    return (
        <section className="final-cta">
            <div className="final-box">
                <h2>
                    {headlineLines.map((line, index) => (
                        <span key={index}>
                            {line}
                            {index < headlineLines.length - 1 && <br />}
                        </span>
                    ))}
                </h2>
                <p>{description}</p>
                <a href={buttonLink} className="btn-primary">
                    {buttonText}
                    <svg
                        width="14"
                        height="14"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="#0B0F17"
                        strokeWidth="2.5"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M13 7l5 5m0 0l-5 5m5-5H6"
                        />
                    </svg>
                </a>
            </div>
        </section>
    );
}
