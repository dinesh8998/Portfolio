// @ts-nocheck
// Fallback content shown when Supabase isn't configured yet, or a table is empty.
// Once the admin panel is connected, real data from the database takes over.

export const DEFAULT_PROJECTS = [
    {
        id: 'default-1',
        title: 'Encrypted C2 Channel',
        category: 'Red Team',
        status: 'Online',
        description: 'Command & control infrastructure using AES-256 encryption over DNS tunneling.',
        tags: ['Python', 'Cryptography', 'DNS'],
    },
    {
        id: 'default-2',
        title: 'Auto-Recon Tool',
        category: 'Red Team',
        status: 'Active',
        description: 'Automated reconnaissance framework integrating Nmap, Gobuster, and Nikto.',
        tags: ['Bash', 'Python', 'Automation'],
    },
    {
        id: 'default-3',
        title: 'Threat Intel Dashboard',
        category: 'Blue Team',
        status: 'Deployed',
        description: 'Real-time aggregator for CVEs, exploit DBs, and dark web monitoring.',
        tags: ['React', 'API', 'OSINT'],
    },
    {
        id: 'default-4',
        title: 'Malware Analysis Lab',
        category: 'Blue Team',
        status: 'Isolated',
        description: 'Isolated sandbox environment for dynamic analysis of suspicious binaries.',
        tags: ['VirtualBox', 'Cuckoo', 'Python'],
    },
];

export const DEFAULT_SKILLS = [
    { id: 'default-skill-1', name: 'Penetration Testing', proficiency: 85 },
    { id: 'default-skill-2', name: 'Network Defense', proficiency: 80 },
    { id: 'default-skill-3', name: 'Python', proficiency: 90 },
    { id: 'default-skill-4', name: 'Secure Code Review', proficiency: 75 },
    { id: 'default-skill-5', name: 'Cloud Security', proficiency: 70 },
    { id: 'default-skill-6', name: 'Incident Response', proficiency: 78 },
];

export const DEFAULT_CERTIFICATES = [
    {
        id: 'default-cert-1',
        name: 'Sample Certificate — edit me',
        issuer: 'Issuing Organization',
        issued_date: '2026',
        credential_url: null,
    },
    {
        id: 'default-cert-2',
        name: 'Sample Certificate — edit me',
        issuer: 'Issuing Organization',
        issued_date: '2026',
        credential_url: null,
    },
];
