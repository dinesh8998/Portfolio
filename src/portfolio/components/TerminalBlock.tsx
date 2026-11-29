// @ts-nocheck
import { useState, useEffect } from 'react';

const TerminalBlock = ({ lines = [], className = '', onMouseMove }) => {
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
                next[lineIdx] = currentLine.slice(0, charIdx + 1);
                return next;
            });

            setActiveLine(lineIdx);

            if (charIdx < currentLine.length) {
                charIdx++;
                timeoutId = setTimeout(type, 28);
            } else {
                lineIdx++;
                charIdx = 0;
                timeoutId = setTimeout(type, 280);
            }
        };

        setDisplayedLines(lines.map(() => ""));
        timeoutId = setTimeout(type, 400);

        return () => clearTimeout(timeoutId);
    }, [lines]);

    return (
        <div className={`terminal-block ${className}`} onMouseMove={onMouseMove}>
            {displayedLines.map((line, index) => (
                <div className="terminal-block-line" key={index}>
                    <span className="terminal-block-arrow">&gt;</span>
                    {line}
                    {index === activeLine && <span className="terminal-block-cursor" />}
                </div>
            ))}
        </div>
    );
};

export default TerminalBlock;
