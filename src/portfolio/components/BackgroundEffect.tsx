// @ts-nocheck
const BackgroundEffect = () => {
    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            zIndex: -1,
            overflow: 'hidden',
            background: 'var(--bg-color)',
        }}>
            <div style={{
                position: 'absolute',
                top: '-10%',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '900px',
                height: '600px',
                background: 'radial-gradient(circle, rgba(91,157,255,0.14) 0%, rgba(8,9,12,0) 70%)',
                filter: 'blur(20px)',
            }} />
            <div style={{
                position: 'absolute',
                bottom: '-15%',
                right: '-10%',
                width: '700px',
                height: '700px',
                background: 'radial-gradient(circle, rgba(91,157,255,0.06) 0%, rgba(8,9,12,0) 70%)',
                filter: 'blur(30px)',
            }} />
        </div>
    );
};

export default BackgroundEffect;
