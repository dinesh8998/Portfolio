import { useState, useEffect, useRef } from 'react';
import './CyberPage.css';

const COMMANDS = {
    help: "Available commands: help, about, skills, projects, contact, clear, scan",
    about: "I am a Full Stack Developer with a passion for Cybersecurity. I build secure, resilient systems.",
    skills: "Frontend: React, Vue, CSS3\nBackend: Node.js, Python, Go\nSecurity: Pen Testing, Network Analysis, Cryptography",
    projects: "1. SecureChat - E2E Encrypted Messaging\n2. VulnScanner - A python based port scanner\n3. Portfolio - You are here now.",
    contact: "Email: dinesh@example.com\nGitHub: github.com/dinesh",
    scan: "Initiating network scan...",
};

const CyberPage = () => {
    const [history, setHistory] = useState([
        { type: 'output', content: "Welcome to the DEF_PORTFOLIO Terminal." },
        { type: 'output', content: "Type 'help' to view available commands." }
    ]);
    const [input, setInput] = useState('');
    const [isScanning, setIsScanning] = useState(false);
    const bottomRef = useRef(null);
    const inputRef = useRef(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [history]);

    useEffect(() => {
        inputRef.current?.focus();
    }, []);

    const handleCommand = async (cmd) => {
        const cleanCmd = cmd.trim().toLowerCase();
        let response = COMMANDS[cleanCmd];

        if (cleanCmd === 'clear') {
            setHistory([]);
            return;
        }

        if (!response && cleanCmd !== '') {
            response = `Command not found: ${cleanCmd}. Type 'help' for options.`;
        }

        if (cleanCmd === 'scan') {
            setIsScanning(true);
            setHistory(prev => [...prev, { type: 'input', content: cmd }]);

            // Simulate scanning process
            const steps = [
                "Resolving host...",
                "Ping statistics for 127.0.0.1...",
                "Scanning ports...",
                "WARNING: Intrusion detected (Just kidding, it's you)."
            ];

            for (let i = 0; i < steps.length; i++) {
                await new Promise(r => setTimeout(r, 800));
                setHistory(prev => [...prev, { type: 'output', content: steps[i] }]);
            }
            setIsScanning(false);
            return;
        }

        setHistory(prev => [
            ...prev,
            { type: 'input', content: cmd },
            ...(response ? [{ type: 'output', content: response }] : [])
        ]);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleCommand(input);
            setInput('');
        }
    };

    return (
        <div className="terminal-container" onClick={() => inputRef.current?.focus()}>
            <div className="terminal-header">
                <span className="terminal-dot red"></span>
                <span className="terminal-dot yellow"></span>
                <span className="terminal-dot green"></span>
                <span className="terminal-title">guest@dinesh-portfolio:~</span>
            </div>
            <div className="terminal-body">
                {history.map((line, i) => (
                    <div key={i} className={`line ${line.type}`}>
                        {line.type === 'input' && <span className="prompt">➜ ~ </span>}
                        <pre>{line.content}</pre>
                    </div>
                ))}
                {isScanning && <div className="line output"><span className="blink">Scanning...</span></div>}

                <div className="input-line">
                    <span className="prompt">➜ ~ </span>
                    <input
                        ref={inputRef}
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        className="terminal-input"
                        disabled={isScanning}
                    />
                </div>
            </div>
        </div>
    );
};

export default CyberPage;
