// @ts-nocheck
import { useEffect, useRef } from 'react';

const CursorGlow = () => {
    const ref = useRef(null);

    useEffect(() => {
        const el = ref.current;
        let raf = null;
        let x = window.innerWidth / 2;
        let y = window.innerHeight / 3;

        const paint = () => {
            el.style.setProperty('--cx', `${x}px`);
            el.style.setProperty('--cy', `${y}px`);
            raf = null;
        };
        paint();

        const onMove = (e) => {
            x = e.clientX;
            y = e.clientY;
            if (!raf) raf = requestAnimationFrame(paint);
        };

        window.addEventListener('mousemove', onMove);
        return () => window.removeEventListener('mousemove', onMove);
    }, []);

    return <div ref={ref} className="cursor-glow" />;
};

export default CursorGlow;
