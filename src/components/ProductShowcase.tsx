'use client';

import React from 'react';

interface ProductShowcaseProps {
    badgeText: string;
    badgeIcon?: React.ReactNode;
    quoteText: string;
    highlightColor?: string;
}

export function ProductShowcase({
    badgeText,
    badgeIcon,
    quoteText,
    highlightColor = 'var(--blue)'
}: ProductShowcaseProps) {
    // Default cube icon if none provided
    const defaultIcon = (
        <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="badge-icon"
            style={{ color: highlightColor }}
        >
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
            <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
            <line x1="12" y1="22.08" x2="12" y2="12" />
        </svg>
    );

    return (
        <section className="product-showcase">
            <div className="product-showcase-inner">
                {/* Badge Section */}
                <div className="product-badge">
                    <div className="badge-icon-wrapper">
                        {badgeIcon || defaultIcon}
                    </div>
                    <span className="badge-text" style={{ color: highlightColor }}>
                        {badgeText}
                    </span>
                </div>

                {/* Quote Section */}
                <div className="product-quote">
                    <div className="quote-container">
                        <span className="quote-marks quote-start" style={{ color: highlightColor }}>“</span>
                        <p className="quote-text">
                            {quoteText}
                        </p>
                        <span className="quote-marks quote-end" style={{ color: highlightColor }}>”</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
