import { motion, useScroll, useTransform } from 'framer-motion';

const ParallaxBackground = () => {
    const { scrollY } = useScroll();

    // Create multiple parallax layers with different speeds
    const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
    const y2 = useTransform(scrollY, [0, 1000], [0, -150]);
    const y3 = useTransform(scrollY, [0, 1000], [0, 300]);
    const rotate1 = useTransform(scrollY, [0, 1000], [0, 180]);

    return (
        <div className="parallax-container" style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            overflow: 'hidden',
            zIndex: -1,
            pointerEvents: 'none'
        }}>
            {/* Circle 1 */}
            <motion.div style={{
                position: 'absolute',
                top: '10%',
                left: '5%',
                width: 100,
                height: 100,
                borderRadius: '50%',
                border: '2px solid var(--primary-color)',
                opacity: 0.1,
                y: y1,
                rotate: rotate1
            }} />

            {/* Square 1 */}
            <motion.div style={{
                position: 'absolute',
                top: '40%',
                right: '10%',
                width: 150,
                height: 150,
                border: '1px solid var(--secondary-color)',
                opacity: 0.05,
                y: y2,
                rotate: rotate1
            }} />

            {/* Code Snippet / Text */}
            <motion.div style={{
                position: 'absolute',
                top: '70%',
                left: '15%',
                color: 'var(--primary-dim)',
                fontFamily: 'var(--font-mono)',
                fontSize: '4rem',
                opacity: 0.03,
                y: y3
            }}>
                {"< />"}
            </motion.div>

            {/* Circle 2 */}
            <motion.div style={{
                position: 'absolute',
                top: '20%',
                right: '30%',
                width: 50,
                height: 50,
                borderRadius: '50%',
                background: 'var(--primary-color)',
                opacity: 0.05,
                y: y2
            }} />
        </div>
    );
};

export default ParallaxBackground;
