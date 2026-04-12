import { useState, useEffect } from 'react';

const TerminalBlock = ({ lines = [] }) => {
    // Initialize with empty strings for each line
    const [displayedLines, setDisplayedLines] = useState(lines.map(() => ""));
    const [activeLine, setActiveLine] = useState(0);

    useEffect(() => {
        let lineIdx = 0;
        let charIdx = 0;
        let timeoutId;

        const type = () => {
            if (lineIdx >= lines.length) return;

            const currentLine = lines[lineIdx];

            setDisplayedLines(prev => {
                const next = [...prev];
                // Slice safely handles indices
                next[lineIdx] = currentLine.slice(0, charIdx + 1);
                return next;
            });

            setActiveLine(lineIdx);

            if (charIdx < currentLine.length) {
                charIdx++;
                timeoutId = setTimeout(type, 30); // Typing speed
            } else {
                // End of line
                lineIdx++;
                charIdx = 0;
                timeoutId = setTimeout(type, 300); // Pause between lines
            }
        };

        // Reset state on mount/lines change
        setDisplayedLines(lines.map(() => ""));
        timeoutId = setTimeout(type, 500);

        return () => clearTimeout(timeoutId);
    }, [lines]);

    return (
        <div className="glass-panel" style={{
            padding: '0',
            overflow: 'hidden',
            border: '1px solid var(--glass-border)',
            boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
        }}>
            {/* Terminal Header */}
            <div style={{
                background: 'rgba(0,0,0,0.3)',
                padding: '0.75rem 1.5rem',
                display: 'flex',
                alignItems: 'center',
                borderBottom: '1px solid var(--glass-border)'
            }}>
                <div style={{ display: 'flex', gap: '8px' }}>
                    <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ff5f56' }}></div>
                    <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ffbd2e' }}></div>
                    <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#27c93f' }}></div>
                </div>
                <div style={{ margin: '0 auto', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    root@system:~
                </div>
            </div>

            {/* Terminal Content */}
            <div style={{
                fontFamily: 'var(--font-mono)',
                color: 'var(--text-primary)',
                padding: '1.5rem',
                lineHeight: '1.8',
                minHeight: '220px',
                background: 'rgba(5, 5, 5, 0.4)'
            }}>
                {displayedLines.map((line, index) => (
                    <div key={index} style={{ marginBottom: '0.5rem', minHeight: '1.8em', display: 'flex', wordBreak: 'break-word', flexWrap: 'wrap' }}>
                        <span style={{ color: 'var(--primary-color)', marginRight: '1rem', fontWeight: 'bold' }}>&gt;</span>
                        <span style={{ color: index === 0 || index === lines.length - 1 ? 'var(--primary-color)' : 'var(--text-primary)', flex: 1 }}>{line}</span>
                        {/* Only show cursor on the active line */}
                        {index === activeLine && (
                            <span style={{
                                display: 'inline-block',
                                width: '10px',
                                height: '1.2em',
                                background: 'var(--primary-color)',
                                verticalAlign: 'text-bottom',
                                animation: 'blink 1s step-end infinite',
                                marginLeft: '5px'
                            }}></span>
                        )}
                    </div>
                ))}
            </div>

            <style>{`
@keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
            `}</style>
        </div>
    );
};

export default TerminalBlock;
