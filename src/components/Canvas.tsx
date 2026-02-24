'use client';

import { useEffect, useRef } from 'react';

export function Canvas() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Canvas dimensions
        let W = 0, H = 0;

        // Mouse tracking
        let mx = -9999, my = -9999, lastMove = 0;
        const handleMouseMove = (e: MouseEvent) => {
            mx = e.clientX;
            my = e.clientY;
            lastMove = performance.now();
        };

        // Perlin noise permutation table
        const perm = new Uint8Array(512);
        (() => {
            const p = new Uint8Array(256);
            for (let i = 0; i < 256; i++) p[i] = i;
            for (let i = 255; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                const t = p[i];
                p[i] = p[j];
                p[j] = t;
            }
            for (let i = 0; i < 512; i++) perm[i] = p[i & 255];
        })();

        // Noise functions
        const fade = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
        const lerp = (a: number, b: number, t: number) => a + t * (b - a);
        const grad = (hash: number, x: number, y: number) => {
            const h = hash & 7;
            const u = h < 4 ? x : y;
            const v = h < 4 ? y : x;
            return ((h & 1) ? -u : u) + ((h & 2) ? -v : v);
        };

        const noise2 = (x: number, y: number) => {
            const X = Math.floor(x) & 255;
            const Y = Math.floor(y) & 255;
            x -= Math.floor(x);
            y -= Math.floor(y);
            const u = fade(x);
            const v = fade(y);
            const a = perm[X] + Y;
            const b = perm[X + 1] + Y;
            return lerp(
                lerp(grad(perm[a], x, y), grad(perm[b], x - 1, y), u),
                lerp(grad(perm[a + 1], x, y - 1), grad(perm[b + 1], x - 1, y - 1), u),
                v
            );
        };

        // Dot grid
        interface Dot {
            bx: number;
            by: number;
            phase: number;
            speed: number;
            alpha: number;
        }

        let dots: Dot[] = [];
        const COLS = 60;
        const ROWS = 35;

        const buildDots = () => {
            dots = [];
            const gx = W / (COLS - 1);
            const gy = H / (ROWS - 1);
            for (let r = 0; r < ROWS; r++) {
                for (let c = 0; c < COLS; c++) {
                    dots.push({
                        bx: c * gx,
                        by: r * gy,
                        phase: Math.random() * Math.PI * 2,
                        speed: 0.4 + Math.random() * 0.3,
                        alpha: 0,
                    });
                }
            }
        };

        // Color palette (purple → cyan → orange)
        const dotColor = (waveVal: number, alpha: number): string => {
            const t = (waveVal + 1) / 2; // 0..1
            let r: number, g: number, b: number;

            if (t < 0.33) {
                // Purple to cyan: #7B2FBE → #00D8EF
                const s = t / 0.33;
                r = Math.round(60 - 60 * s);
                g = Math.round(80 + (175 - 80) * s);
                b = Math.round(200 + (239 - 200) * s);
            } else if (t < 0.66) {
                // Cyan to teal: #00D8EF → #00C896
                const s = (t - 0.33) / 0.33;
                r = Math.round(0 + 30 * s);
                g = Math.round(175 - (175 - 160) * s);
                b = Math.round(239 - (239 - 100) * s);
            } else {
                // Teal to orange: #00C882 → #FD6200
                const s = (t - 0.66) / 0.34;
                r = Math.round(30 + 225 * s);
                g = Math.round(160 - (160 - 115) * s);
                b = Math.round(100 - 100 * s);
            }

            return `rgba(${r},${g},${b},${alpha})`;
        };

        // Render configuration
        const MOUSE_R = 300; // reveal radius
        const MAX_A = 0.75; // max dot opacity
        const FADE_IN = 0.07;
        const FADE_OUT = 0.018;
        const IDLE_MS = 1400;
        let time = 0;

        const render = (now: number) => {
            ctx.clearRect(0, 0, W, H);

            const active = now - lastMove < IDLE_MS;
            const spd = active ? FADE_IN : FADE_OUT;
            time += 0.008;

            for (let i = 0; i < dots.length; i++) {
                const d = dots[i];

                // Wave displacement using layered noise
                const nx = (d.bx / W) * 3.5;
                const ny = (d.by / H) * 3.5;
                const n1 = noise2(nx + time * 0.6, ny + time * 0.4);
                const n2 = noise2(nx * 2 - time * 0.3, ny * 2 + time * 0.5);
                const n = n1 * 0.65 + n2 * 0.35;

                // Actual screen position with wave displacement
                const waveAmp = Math.min(W, H) * 0.055;
                const px = d.bx + n * waveAmp * 0.4;
                const py = d.by + n * waveAmp;

                // Mouse proximity → target alpha
                const dist = Math.hypot(px - mx, py - my);
                let target = 0;
                if (active && dist < MOUSE_R) {
                    const t = 1 - dist / MOUSE_R;
                    target = MAX_A * t * t * t; // cubic for tighter hotspot
                }

                d.alpha += (target - d.alpha) * spd;
                if (d.alpha < 0.004) continue;

                // Dot radius: larger at wave peaks
                const baseR = 1.6 + Math.abs(n) * 2.2;
                const r = baseR * (0.6 + d.alpha * 0.4);

                // Draw glow
                const glowA = d.alpha * 0.35;
                ctx.beginPath();
                ctx.arc(px, py, r * 2.8, 0, Math.PI * 2);
                ctx.fillStyle = dotColor(n, glowA);
                ctx.fill();

                // Draw core
                ctx.beginPath();
                ctx.arc(px, py, r, 0, Math.PI * 2);
                ctx.fillStyle = dotColor(n, d.alpha);
                ctx.fill();
            }

            // Soft radial cursor bloom
            if (active && mx > 0) {
                const grad = ctx.createRadialGradient(mx, my, 0, mx, my, 140);
                grad.addColorStop(0, 'rgba(0,175,239,0.06)');
                grad.addColorStop(0.5, 'rgba(239,116,54,0.03)');
                grad.addColorStop(1, 'rgba(0,0,0,0)');
                ctx.beginPath();
                ctx.arc(mx, my, 140, 0, Math.PI * 2);
                ctx.fillStyle = grad;
                ctx.fill();
            }

            requestAnimationFrame(render);
        };

        const resize = () => {
            W = canvas.width = window.innerWidth;
            H = canvas.height = window.innerHeight;
            buildDots();
        };

        // Setup
        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('resize', resize);
        resize();
        requestAnimationFrame(render);

        // Cleanup
        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('resize', resize);
        };
    }, []);

    return <canvas id="pcb-canvas" ref={canvasRef} />;
}
