// @ts-nocheck
// Fallback content shown when Supabase isn't configured yet, or a table is empty.
// Once the admin panel is connected, real data from the database takes over.

export const DEFAULT_PROJECTS = [
    { id: 'p1', title: 'Agentic AI Alert Triage', category: 'Blue Team', status: 'Production', description: 'Multi-model agentic AI system where specialised LLM agents triage, classify and enrich alerts, absorbing repetitive L1 work at scale.', tags: ['Agentic AI', 'LLM', 'SOC Automation'] },
    { id: 'p2', title: 'RAG Threat Intel Assistant', category: 'Blue Team', status: 'Production', description: 'Retrieval-augmented pipeline over an internal threat-intel knowledge base so analysts can query past IOCs, TTPs and incidents in plain language.', tags: ['RAG', 'Threat Intel', 'MITRE ATT&CK'] },
    { id: 'p3', title: 'End-to-End SOC Automation Pipeline', category: 'Blue Team', status: 'Deployed', description: 'Alert ingestion, enrichment, scoring and analyst notification with AI-based prioritisation that suppresses false positives and escalates attack chains.', tags: ['SIEM', 'Python', 'Automation'] },
    { id: 'p4', title: 'Detection Engineering Library', category: 'Blue Team', status: 'Active', description: '15+ custom FortiSIEM use cases plus ATT&CK-mapped rules for ransomware precursors, credential harvesting, LotL and privilege escalation.', tags: ['FortiSIEM', 'Wazuh', 'Detection Rules'] },
    { id: 'p5', title: 'Falcon Threat Hunting Campaigns', category: 'Blue Team', status: 'Ongoing', description: 'Targeted hunts with CrowdStrike Falcon Event Search and Threat Graph to uncover stealthy intrusions and lateral movement.', tags: ['CrowdStrike', 'EDR', 'Threat Hunting'] },
    { id: 'p6', title: 'Vulnerability Assessment & Pentesting', category: 'Red Team', status: 'Completed', description: 'Vulnerability assessments and penetration tests with exploitation, countermeasures and responsible disclosure workflows.', tags: ['Nmap', 'Metasploit', 'Burp Suite'] },
];

export const DEFAULT_SKILLS = [
    { id: 's1', name: 'Incident Response & DFIR', proficiency: 90 },
    { id: 's2', name: 'Threat Detection & Hunting', proficiency: 88 },
    { id: 's3', name: 'SIEM & EDR (Wazuh, FortiSIEM, CrowdStrike)', proficiency: 87 },
    { id: 's4', name: 'AI & SOC Automation (Agentic AI, RAG, LLM)', proficiency: 82 },
    { id: 's5', name: 'Threat Intelligence & MITRE ATT&CK', proficiency: 84 },
    { id: 's6', name: 'Network Security (FortiGate, VPN, SD-WAN)', proficiency: 80 },
    { id: 's7', name: 'Vulnerability Assessment & Pentesting', proficiency: 76 },
    { id: 's8', name: 'Python, Bash, SQL & Linux', proficiency: 78 },
];


export const DEFAULT_CERTIFICATES = [
    { id: 'ceh', name: 'Certified Ethical Hacker (CEH)', issuer: 'EC-Council · ECC8467013925', issued_date: 'Jan 2024', credential_url: '/certs/ceh-certificate.pdf' },
    { id: 'ccna', name: 'Cisco Certified Network Associate (course)', issuer: 'Suren Network', issued_date: 'Aug 2025', credential_url: '/certs/ccna-course.jpeg' },
    { id: 'api', name: 'Introduction to API Pentesting & Bug Bounty 101', issuer: 'CappricioSec University', issued_date: 'Jul 2025', credential_url: '/certs/api-pentesting-101.jpeg' },
    { id: 'wifi', name: 'Certified WiFi Pentesting 101', issuer: 'CappricioSec University', issued_date: 'Jul 2025', credential_url: '/certs/wifi-pentesting-101.jpeg' },
    { id: 'forti', name: 'FCP — FortiSIEM 7.2 Analyst', issuer: 'Fortinet Training Institute', issued_date: 'Mar 2025', credential_url: '/certs/fortisiem-analyst.jpeg' },
    { id: 'lahtp', name: 'Learn the Art of Hacking Through Programming (LAHTP)', issuer: 'Selfmade Ninja Academy', issued_date: 'Completed · course page', credential_url: 'https://selfmade.ninja/course/SNA-PRG-00006/LAHTP+-+LEGACY' },
];
