'use client';

import { useEffect, useRef } from 'react';

interface Deliverable {
    icon: React.ReactNode;
    name: string;
    description: string;
}

const deliverables: Deliverable[] = [
    {
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
                <polyline points="10 9 9 9 8 9" />
            </svg>
        ),
        name: 'Design Specifications',
        description: 'Power envelopes, interface maps, performance targets — structured and traceable to every requirement.',
    },
    {
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
        ),
        name: 'Block Architecture',
        description: 'System-level architecture with Class-A component selection, alternates, lead times, and cost tradeoffs.',
    },
    {
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 4h2a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h2" />
                <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
                <path d="M9 14l2 2 4-4" />
            </svg>
        ),
        name: 'Statement of Work',
        description: "Measurable acceptance criteria and structured SOW — so design houses can't move goalposts on you.",
    },
    {
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                <path d="M11 8v6M8 11h6" />
            </svg>
        ),
        name: 'Market Intelligence',
        description: "Competitor landscape, gaps, and positioning to confirm you're building what the market actually needs.",
    },
    {
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="M9 12l2 2 4-4" />
            </svg>
        ),
        name: 'Compliance Mapping',
        description: 'FCC, CE, EMC, safety isolation mapped before freeze — compliance as a constraint, not a late surprise.',
    },
    {
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
                <line x1="4" y1="22" x2="4" y2="15" />
            </svg>
        ),
        name: 'Risk Register',
        description: 'Explicit risk ownership with mitigation. Supply chain, thermal, regulatory exposure — quantified upfront.',
    },
    {
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <circle cx="12" cy="12" r="3" />
            </svg>
        ),
        name: 'Program Approach',
        description: 'EVT/DVT gates, milestone planning, manufacturing readiness — before tooling spend begins.',
    },
    {
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="4" width="18" height="16" rx="2" />
                <line x1="7" y1="8" x2="17" y2="8" />
                <line x1="7" y1="12" x2="17" y2="12" />
                <line x1="7" y1="16" x2="17" y2="16" />
            </svg>
        ),
        name: 'Engineering Calculations',
        description: 'Power budget, battery life, thermal dissipation, timing margins — calculated before schematic freeze.',
    },
];

export function Features() {
    const gridRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const grid = gridRef.current;
        if (!grid) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const cards = grid.querySelectorAll('.feature-card');
                        cards.forEach((card, index) => {
                            setTimeout(() => {
                                card.classList.add('in');
                            }, index * 60);
                        });
                        observer.disconnect();
                    }
                });
            },
            { threshold: 0.1 }
        );

        observer.observe(grid);
        return () => observer.disconnect();
    }, []);

    return (
        <>
            <section className="trust-bar">
                <div className="trust-inner">
                    <div className="trust-stat">
                        <span className="trust-stat-num">
                            <span className="blue">9</span>
                        </span>
                        <span className="trust-stat-label">AI Analysis Engines</span>
                    </div>
                    <div className="trust-stat">
                        <span className="trust-stat-num">
                            <span className="blue">&lt;15</span> <span className="orange">min</span>
                        </span>
                        <span className="trust-stat-label">Full pre-design audit</span>
                    </div>
                    <div className="trust-stat">
                        <span className="trust-stat-num">
                            <span className="blue">$</span><span className="orange">0</span>
                        </span>
                        <span className="trust-stat-label">Wasted on preventable respins</span>
                    </div>
                    <div className="trust-stat">
                        <span className="trust-stat-num">
                            <span className="blue">100</span><span className="orange">%</span>
                        </span>
                        <span className="trust-stat-label">Traceable decisions</span>
                    </div>
                </div>
            </section>

            <section className="features" id="deliverables">
                <div className="features-header">
                    <div>
                        <div className="section-eye">What Accelix Delivers</div>
                        <h2 className="section-title">Everything your senior engineer would demand before signing off.</h2>
                    </div>
                    <p className="features-sub">
                        No schematic without a readiness score. Eight structured deliverables —
                        the same outputs a $300/hr hardware consultant takes weeks to produce, in minutes.
                    </p>
                </div>

                <div className="features-grid" ref={gridRef}>
                    {deliverables.map((feature, idx) => (
                        <div key={idx} className="feature-card" id={`deliverable-card-${idx}`}>
                            <div className="feature-icon">{feature.icon}</div>
                            <h3 className="feature-name">{feature.name}</h3>
                            <p className="feature-desc">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </section>
        </>
    );
}
