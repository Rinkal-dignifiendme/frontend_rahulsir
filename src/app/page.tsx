import { Canvas } from '@/components/Canvas';
import { Navigation } from '@/components/Navigation';
import { Hero } from '@/components/Hero';
import { Features } from '@/components/Features';
import { FinalCTA } from '@/components/FinalCTA';
import { Footer } from '@/components/Footer';

export default function Home() {
    return (
        <>
            <Canvas />
            <Navigation />
            <Hero />
            <Features />
            <FinalCTA />
            <Footer />
        </>
    );
}

