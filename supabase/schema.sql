-- Run this once in your Supabase project's SQL Editor
-- (Dashboard -> SQL Editor -> New query -> paste -> Run)

create extension if not exists "pgcrypto";

create table if not exists projects (
    id uuid primary key default gen_random_uuid(),
    title text not null,
    category text not null,
    status text not null,
    description text not null,
    tags text[] not null default '{}',
    sort_order int not null default 0,
    created_at timestamptz not null default now()
);

create table if not exists certificates (
    id uuid primary key default gen_random_uuid(),
    name text not null,
    issuer text not null,
    issued_date text not null,
    credential_url text,
    sort_order int not null default 0,
    created_at timestamptz not null default now()
);

create table if not exists skills (
    id uuid primary key default gen_random_uuid(),
    name text not null,
    proficiency int not null check (proficiency between 0 and 100),
    sort_order int not null default 0,
    created_at timestamptz not null default now()
);

alter table projects enable row level security;
alter table certificates enable row level security;
alter table skills enable row level security;

-- Anyone (including anonymous visitors) can read
drop policy if exists "Public read projects" on projects;
create policy "Public read projects"
    on projects for select
    using (true);

drop policy if exists "Public read certificates" on certificates;
create policy "Public read certificates"
    on certificates for select
    using (true);

-- Only logged-in users (you, via the /admin panel) can write
drop policy if exists "Authenticated write projects" on projects;
create policy "Authenticated write projects"
    on projects for all
    using (auth.role() = 'authenticated')
    with check (auth.role() = 'authenticated');

drop policy if exists "Authenticated write certificates" on certificates;
create policy "Authenticated write certificates"
    on certificates for all
    using (auth.role() = 'authenticated')
    with check (auth.role() = 'authenticated');

drop policy if exists "Public read skills" on skills;
create policy "Public read skills"
    on skills for select
    using (true);

drop policy if exists "Authenticated write skills" on skills;
create policy "Authenticated write skills"
    on skills for all
    using (auth.role() = 'authenticated')
    with check (auth.role() = 'authenticated');

-- Storage bucket for the résumé PDF (public read, authenticated upload)
insert into storage.buckets (id, name, public)
values ('resume', 'resume', true)
on conflict (id) do nothing;

drop policy if exists "Public read resume" on storage.objects;
create policy "Public read resume"
    on storage.objects for select
    using (bucket_id = 'resume');

drop policy if exists "Authenticated write resume" on storage.objects;
create policy "Authenticated write resume"
    on storage.objects for all
    using (bucket_id = 'resume' and auth.role() = 'authenticated')
    with check (bucket_id = 'resume' and auth.role() = 'authenticated');

-- Seed with the existing placeholder/portfolio data (only if tables are empty; safe to re-run)
insert into projects (title, category, status, description, tags, sort_order)
select * from (values
    ('Encrypted C2 Channel', 'Red Team', 'Online', 'Command & control infrastructure using AES-256 encryption over DNS tunneling.', array['Python','Cryptography','DNS'], 0),
    ('Auto-Recon Tool', 'Red Team', 'Active', 'Automated reconnaissance framework integrating Nmap, Gobuster, and Nikto.', array['Bash','Python','Automation'], 1),
    ('Threat Intel Dashboard', 'Blue Team', 'Deployed', 'Real-time aggregator for CVEs, exploit DBs, and dark web monitoring.', array['React','API','OSINT'], 2),
    ('Malware Analysis Lab', 'Blue Team', 'Isolated', 'Isolated sandbox environment for dynamic analysis of suspicious binaries.', array['VirtualBox','Cuckoo','Python'], 3)
) as seed(title, category, status, description, tags, sort_order)
where not exists (select 1 from projects);

insert into certificates (name, issuer, issued_date, credential_url, sort_order)
select * from (values
    ('Sample Certificate — edit me', 'Issuing Organization', '2026', null::text, 0),
    ('Sample Certificate — edit me', 'Issuing Organization', '2026', null::text, 1)
) as seed(name, issuer, issued_date, credential_url, sort_order)
where not exists (select 1 from certificates);

insert into skills (name, proficiency, sort_order)
select * from (values
    ('Penetration Testing', 85, 0),
    ('Network Defense', 80, 1),
    ('Python', 90, 2),
    ('Secure Code Review', 75, 3),
    ('Cloud Security', 70, 4),
    ('Incident Response', 78, 5)
) as seed(name, proficiency, sort_order)
where not exists (select 1 from skills);
