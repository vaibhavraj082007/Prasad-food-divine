import React, { useEffect, useRef } from 'react';

/**
 * SilkBackground — A canvas-based animated silk wave that reacts to mouse movement.
 * Pure JS/Canvas, no external dependencies needed.
 */
export const SilkBackground = () => {
    const canvasRef = useRef(null);
    const mouse = useRef({ x: 0, y: 0 });
    const animRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        let width = (canvas.width = window.innerWidth);
        let height = (canvas.height = window.innerHeight);

        const handleResize = () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        };

        const handleMouseMove = (e) => {
            mouse.current.x = e.clientX / width;
            mouse.current.y = e.clientY / height;
        };

        window.addEventListener('resize', handleResize);
        window.addEventListener('mousemove', handleMouseMove);

        // Wave parameters
        let t = 0;

        const WAVES = [
            { amp: 120, freq: 0.012, speed: 0.007, phase: 0, color: 'rgba(212,175,55,0.07)' },
            { amp: 90, freq: 0.018, speed: 0.010, phase: 1.5, color: 'rgba(61,30,11,0.12)' },
            { amp: 70, freq: 0.025, speed: 0.006, phase: 3.0, color: 'rgba(212,175,55,0.05)' },
            { amp: 100, freq: 0.015, speed: 0.009, phase: 4.5, color: 'rgba(200,169,126,0.08)' },
            { amp: 55, freq: 0.030, speed: 0.012, phase: 0.8, color: 'rgba(61,30,11,0.06)' },
        ];

        const draw = () => {
            ctx.clearRect(0, 0, width, height);
            t += 0.5;

            const mx = (mouse.current.x - 0.5) * 60;
            const my = (mouse.current.y - 0.5) * 30;

            WAVES.forEach((wave) => {
                ctx.beginPath();
                ctx.moveTo(0, height / 2);

                for (let x = 0; x <= width; x += 4) {
                    const normalizedX = x / width;
                    const y =
                        height / 2 +
                        Math.sin(normalizedX * Math.PI * 4 * wave.freq * width + t * wave.speed + wave.phase) * (wave.amp + my * 0.4) +
                        Math.cos(normalizedX * Math.PI * 2 * wave.freq * width + t * wave.speed * 0.6) * 30 +
                        mx * Math.sin(normalizedX * Math.PI) * 0.4;
                    ctx.lineTo(x, y);
                }

                ctx.lineTo(width, height);
                ctx.lineTo(0, height);
                ctx.closePath();
                ctx.fillStyle = wave.color;
                ctx.fill();
            });

            animRef.current = requestAnimationFrame(draw);
        };

        draw();

        return () => {
            cancelAnimationFrame(animRef.current);
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 w-full h-full pointer-events-none z-0"
            style={{ opacity: 1 }}
        />
    );
};
