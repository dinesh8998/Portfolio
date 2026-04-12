const TerminalBlock = ({ lines = [] }) => {
    return (
        <div style={{ color: 'orange', border: '1px solid orange', padding: '1rem' }}>
            DEBUG: Terminal Block Loaded. Lines: {lines.length}
        </div>
    );
};

export default TerminalBlock;
