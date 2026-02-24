import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
    title: 'Accelix – Hardware Readiness Before Schematics',
    description:
        'Accelix is the AI-powered platform that validates your hardware readiness before schematics, accelerating electronics product development.',
    keywords: ['hardware', 'electronics', 'EDA', 'AI', 'PCB', 'schematics', 'Accelix'],
    authors: [{ name: 'Accelix' }],
    openGraph: {
        title: 'Accelix – Hardware Readiness Before Schematics',
        description:
            'AI-powered hardware readiness platform that accelerates electronics product development.',
        type: 'website',
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
