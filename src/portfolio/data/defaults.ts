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

import ceh from '../../assets/certs/ceh.pdf.asset.json';
import forti from '../../assets/certs/fortisiem.jpeg.asset.json';
import wifi from '../../assets/certs/wifi.jpeg.asset.json';
import api from '../../assets/certs/api.jpeg.asset.json';
import ccna from '../../assets/certs/ccna.jpeg.asset.json';

export const DEFAULT_CERTIFICATES = [
    { id: 'ceh', name: 'Certified Ethical Hacker (CEH)', issuer: 'EC-Council · ECC8467013925', issued_date: 'Jan 2024', credential_url: ceh.url },
    { id: 'ccna', name: 'Cisco Certified Network Associate (course)', issuer: 'Suren Network', issued_date: 'Aug 2025', credential_url: ccna.url },
    { id: 'api', name: 'Introduction to API Pentesting & Bug Bounty 101', issuer: 'CappricioSec University', issued_date: 'Jul 2025', credential_url: api.url },
    { id: 'wifi', name: 'Certified WiFi Pentesting 101', issuer: 'CappricioSec University', issued_date: 'Jul 2025', credential_url: wifi.url },
    { id: 'forti', name: 'FCP — FortiSIEM 7.2 Analyst', issuer: 'Fortinet Training Institute', issued_date: 'Mar 2025', credential_url: forti.url },
    { id: 'lahtp', name: 'Learn the Art of Hacking Through Programming (LAHTP)', issuer: 'Selfmade Ninja Academy', issued_date: 'Completed', credential_url: null },
];
