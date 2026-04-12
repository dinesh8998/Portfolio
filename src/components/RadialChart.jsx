import { motion } from 'framer-motion';

const RadialChart = ({ percentage, label, color }) => {
    const radius = 40;
    const strokeWidth = 8;
    const circumference = 2 * Math.PI * radius;

    return (
        <div className="radial-chart-container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', margin: '1rem' }}>
            <div style={{ position: 'relative', width: 120, height: 120, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <svg width="120" height="120" viewBox="0 0 120 120" style={{ transform: 'rotate(-90deg)' }}>
                    {/* Background Circle */}
                    <circle
                        cx="60"
                        cy="60"
                        r={radius}
                        fill="transparent"
                        stroke="rgba(255, 255, 255, 0.1)"
                        strokeWidth={strokeWidth}
                    />
                    {/* Progress Circle */}
                    <motion.circle
                        cx="60"
                        cy="60"
                        r={radius}
                        fill="transparent"
                        stroke={color || 'var(--primary-color)'}
                        strokeWidth={strokeWidth}
                        strokeDasharray={circumference}
                        initial={{ strokeDashoffset: circumference }}
                        whileInView={{ strokeDashoffset: circumference - (percentage / 100) * circumference }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        strokeLinecap="round"
                    />
                </svg>
                <div style={{ position: 'absolute', color: 'var(--text-primary)', fontFamily: 'var(--font-mono)', fontWeight: 'bold' }}>
                    {percentage}%
                </div>
            </div>
            <span style={{ marginTop: '0.5rem', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                {label}
            </span>
        </div>
    );
};

export default RadialChart;
