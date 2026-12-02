import { useEffect, useRef } from 'react';

// Canvas starfield. Hold the mouse button anywhere to go to warp speed.
function Starfield() {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        const colors = ['#ffffff', '#00f0ff', '#ff2bd6', '#b6ff3b'];

        let w, h, frame;
        let speed = 0.6;
        let target = 0.6;

        const makeStar = () => ({
            x: (Math.random() - 0.5) * 2,
            y: (Math.random() - 0.5) * 2,
            z: Math.random(),
            color: colors[Math.floor(Math.random() * colors.length)],
        });
        const stars = Array.from({ length: 200 }, makeStar);

        const resize = () => {
            w = canvas.width = window.innerWidth;
            h = canvas.height = window.innerHeight;
        };

        const draw = () => {
            const goal = document.body.classList.contains('party') ? Math.max(target, 2) : target;
            speed += (goal - speed) * 0.05;
            ctx.fillStyle = `rgba(5, 1, 15, ${speed > 3 ? 0.25 : 0.6})`;
            ctx.fillRect(0, 0, w, h);

            for (const s of stars) {
                const prevZ = s.z;
                s.z -= 0.0025 * speed;
                if (s.z <= 0.01) {
                    Object.assign(s, makeStar(), { z: 1 });
                    continue;
                }
                const sx = (s.x / s.z) * w * 0.5 + w / 2;
                const sy = (s.y / s.z) * h * 0.5 + h / 2;
                const px = (s.x / prevZ) * w * 0.5 + w / 2;
                const py = (s.y / prevZ) * h * 0.5 + h / 2;

                ctx.strokeStyle = s.color;
                ctx.globalAlpha = Math.min(1, (1 - s.z) * 1.5);
                ctx.lineWidth = (1 - s.z) * 2.5;
                ctx.beginPath();
                ctx.moveTo(px, py);
                ctx.lineTo(sx, sy);
                ctx.stroke();
            }
            ctx.globalAlpha = 1;
            frame = requestAnimationFrame(draw);
        };

        const warpOn = () => { target = 12; document.body.classList.add('warp'); };
        const warpOff = () => { target = 0.6; document.body.classList.remove('warp'); };

        resize();
        draw();
        window.addEventListener('resize', resize);
        window.addEventListener('pointerdown', warpOn);
        window.addEventListener('pointerup', warpOff);

        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('resize', resize);
            window.removeEventListener('pointerdown', warpOn);
            window.removeEventListener('pointerup', warpOff);
        };
    }, []);

    return <canvas ref={canvasRef} className="starfield" aria-hidden="true" />;
}

export default Starfield;
