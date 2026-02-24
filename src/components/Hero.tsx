'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './Hero.module.css';


export function Hero() {
    const [prompt, setPrompt] = useState('');

    return (
        <section className={styles.hero}>
            <div className={styles.content}>
                {/* Badge Pill */}
                <div className={styles.badgeWrapper}>
                    <div className={styles.badge}>
                        <span className={styles.badgeIcon}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M12 2L21 6.5V17.5L12 22L3 17.5V6.5L12 2Z" />
                                <path d="M12 22V12" />
                                <path d="M3 6.5L12 12" />
                                <path d="M21 6.5L12 12" />
                            </svg>
                        </span>
                        <span>Accelerate Electronics using AI</span>
                    </div>
                </div>

                {/* Example Text (Quote) */}
                <p className={styles.exampleText}>
                    “Wireless EV charger controller, 11 kW, IEC 62196, CE-mark path...”
                </p>


                {/* Headline */}
                <h1 className={styles.headline}>
                    Hardware <span className={styles.blueText}>Readiness.</span>
                </h1>

                {/* Prompt Box */}
                <div className={styles.promptContainer}>
                    <div className={styles.promptBox}>
                        <div className={styles.inputWrapper}>
                            <textarea
                                className={styles.promptInput}
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                                placeholder="Describe your product — e.g. 'IP68 BLE 5.0 wearable, 7-day battery, medical-grade PPG sensor, FDA clearance path'"
                                rows={2}
                            />
                        </div>
                        <div className={styles.promptActions}>
                            <button className={styles.attachBtn} aria-label="Attach file">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48" />
                                </svg>
                            </button>
                            <button className={styles.sendBtn} aria-label="Send">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M5 12h14m-7-7 7 7-7 7" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Tags */}
                <div className={styles.tags}>
                    <span>Specs</span>
                    <span className={styles.tagDot}>·</span>
                    <span>Architecture</span>
                    <span className={styles.tagDot}>·</span>
                    <span>Compliance</span>
                    <span className={styles.tagDot}>·</span>
                    <span>Risk Register</span>
                    <span className={styles.tagDot}>·</span>
                    <span>SOW</span>
                    <span className={styles.tagDot}>·</span>
                    <span>Engineering Calculations</span>
                </div>

                {/* Main Actions */}
                <div className={styles.actions}>
                    <Link href="#get-started" className={styles.btnPrimaryBlue}>
                        Get Started with Accelix
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12h14m-7-7 7 7-7 7" />
                        </svg>
                    </Link>
                    <Link href="#how-it-works" className={styles.btnGhostLink}>
                        See what it produces
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12h14m-7-7 7 7-7 7" />
                        </svg>
                    </Link>
                </div>
            </div>
        </section>
    );
}
