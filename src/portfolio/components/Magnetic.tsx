// @ts-nocheck
import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const Magnetic = ({ children, strength = 0.35, className = '', fullWidth = false }) => {
    const ref = useRef(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const springX = useSpring(x, { stiffness: 300, damping: 20, mass: 0.4 });
    const springY = useSpring(y, { stiffness: 300, damping: 20, mass: 0.4 });

    const handleMove = (e) => {
        const rect = ref.current.getBoundingClientRect();
        x.set((e.clientX - rect.left - rect.width / 2) * strength);
        y.set((e.clientY - rect.top - rect.height / 2) * strength);
    };

    const reset = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={ref}
            className={className}
            onMouseMove={handleMove}
            onMouseLeave={reset}
            style={{ x: springX, y: springY, display: fullWidth ? 'block' : 'inline-block' }}
        >
            {children}
        </motion.div>
    );
};

export default Magnetic;
