// @ts-nocheck
import { useEffect, useRef, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { lovable } from '@/integrations/lovable';
import { isSupabaseConfigured as hasContentStore } from '../lib/supabaseClient';
import EnquiriesAdmin from './EnquiriesAdmin';
import { useProjects } from '../hooks/useProjects';
import { useCertificates } from '../hooks/useCertificates';
import { useSkills } from '../hooks/useSkills';
import { useResumeUrl, RESUME_STORAGE_PATH } from '../hooks/useResumeUrl';
import './Admin.css';

const EMPTY_PROJECT = { title: '', category: 'Red Team', status: 'Active', description: '', tags: '' };
const EMPTY_CERT = { name: '', issuer: '', issued_date: '', credential_url: '' };
const EMPTY_SKILL = { name: '', proficiency: 70 };

const AdminLogin = ({ onLoggedIn }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setError('');
        const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
        setSubmitting(false);
        if (signInError) {
            setError(signInError.message);
        } else {
            onLoggedIn();
        }
    };

    const handleGoogle = async () => {
        setError('');
        const result = await lovable.auth.signInWithOAuth('google', { redirect_uri: `${window.location.origin}/admin` });
        if (result.error) setError('Google sign-in did not complete. Please try again.');
    };

    return (
        <div className="admin-login">
            <h1 className="section-heading">Admin login</h1>
            <button type="button" className="admin-google" onClick={handleGoogle}>
                <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>
                Sign in with Google
            </button>
            <p className="admin-login__divider">or use an email and password</p>
            <form className="contact__form admin-login__form" onSubmit={handleSubmit}>
                <div className="form-field">
                    <label>Email</label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                </div>
                <div className="form-field">
                    <label>Password</label>
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                </div>
                {error && <p className="admin-error">{error}</p>}
                <button type="submit" className="btn-pill btn-pill-primary" disabled={submitting}>
                    {submitting ? 'Signing in…' : 'Sign in'}
                </button>
            </form>
        </div>
    );
};

const ProjectsAdmin = () => {
    const { projects, loading, refetch } = useProjects();
    const [form, setForm] = useState(EMPTY_PROJECT);
    const [editingId, setEditingId] = useState(null);
    const [saving, setSaving] = useState(false);

    const startEdit = (project) => {
        setEditingId(project.id);
        setForm({
            title: project.title,
            category: project.category,
            status: project.status,
            description: project.description || '',
            tags: (project.tags || []).join(', '),
        });
    };

    const resetForm = () => {
        setEditingId(null);
        setForm(EMPTY_PROJECT);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        const payload = {
            title: form.title,
            category: form.category,
            status: form.status,
            description: form.description,
            tags: form.tags.split(',').map(t => t.trim()).filter(Boolean),
        };

        if (editingId) {
            await supabase.from('projects').update(payload).eq('id', editingId);
        } else {
            await supabase.from('projects').insert({ ...payload, sort_order: projects.length });
        }

        setSaving(false);
        resetForm();
        refetch();
    };

    const handleDelete = async (id) => {
        if (!confirm('Delete this project?')) return;
        await supabase.from('projects').delete().eq('id', id);
        refetch();
    };

    return (
        <div className="admin-panel">
            <form className="contact__form admin-form" onSubmit={handleSubmit}>
                <h3>{editingId ? 'Edit project' : 'Add project'}</h3>
                <div className="form-field">
                    <label>Title</label>
                    <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
                </div>
                <div className="admin-form__row">
                    <div className="form-field">
                        <label>Category</label>
                        <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                            <option>Red Team</option>
                            <option>Blue Team</option>
                        </select>
                    </div>
                    <div className="form-field">
                        <label>Status</label>
                        <input value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} required />
                    </div>
                </div>
                <div className="form-field">
                    <label>Description</label>
                    <textarea rows="3" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
                </div>
                <div className="form-field">
                    <label>Tags (comma-separated)</label>
                    <input value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} placeholder="Python, Cryptography, DNS" />
                </div>
                <div className="admin-form__actions">
                    <button type="submit" className="btn-pill btn-pill-primary" disabled={saving}>
                        {saving ? 'Saving…' : editingId ? 'Save changes' : 'Add project'}
                    </button>
                    {editingId && (
                        <button type="button" className="btn-pill btn-pill-secondary" onClick={resetForm}>
                            Cancel
                        </button>
                    )}
                </div>
            </form>

            <div className="admin-list">
                {loading ? <p className="portfolio__empty">Loading…</p> : projects.map((project) => (
                    <div className="admin-list__row" key={project.id}>
                        <div>
                            <strong>{project.title}</strong>
                            <small>{project.category} · {project.status}</small>
                        </div>
                        <div className="admin-list__actions">
                            <button onClick={() => startEdit(project)}>Edit</button>
                            <button onClick={() => handleDelete(project.id)} className="is-danger">Delete</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const CertificatesAdmin = () => {
    const { certificates, loading, refetch } = useCertificates();
    const [form, setForm] = useState(EMPTY_CERT);
    const [editingId, setEditingId] = useState(null);
    const [saving, setSaving] = useState(false);

    const startEdit = (cert) => {
        setEditingId(cert.id);
        setForm({
            name: cert.name,
            issuer: cert.issuer,
            issued_date: cert.issued_date,
            credential_url: cert.credential_url || '',
        });
    };

    const resetForm = () => {
        setEditingId(null);
        setForm(EMPTY_CERT);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        const payload = {
            name: form.name,
            issuer: form.issuer,
            issued_date: form.issued_date,
            credential_url: form.credential_url || null,
        };

        if (editingId) {
            await supabase.from('certificates').update(payload).eq('id', editingId);
        } else {
            await supabase.from('certificates').insert({ ...payload, sort_order: certificates.length });
        }

        setSaving(false);
        resetForm();
        refetch();
    };

    const handleDelete = async (id) => {
        if (!confirm('Delete this certificate?')) return;
        await supabase.from('certificates').delete().eq('id', id);
        refetch();
    };

    return (
        <div className="admin-panel">
            <form className="contact__form admin-form" onSubmit={handleSubmit}>
                <h3>{editingId ? 'Edit certificate' : 'Add certificate'}</h3>
                <div className="form-field">
                    <label>Name</label>
                    <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                </div>
                <div className="admin-form__row">
                    <div className="form-field">
                        <label>Issuer</label>
                        <input value={form.issuer} onChange={(e) => setForm({ ...form, issuer: e.target.value })} required />
                    </div>
                    <div className="form-field">
                        <label>Date</label>
                        <input value={form.issued_date} onChange={(e) => setForm({ ...form, issued_date: e.target.value })} required />
                    </div>
                </div>
                <div className="form-field">
                    <label>Credential URL (optional)</label>
                    <input value={form.credential_url} onChange={(e) => setForm({ ...form, credential_url: e.target.value })} placeholder="https://..." />
                </div>
                <div className="admin-form__actions">
                    <button type="submit" className="btn-pill btn-pill-primary" disabled={saving}>
                        {saving ? 'Saving…' : editingId ? 'Save changes' : 'Add certificate'}
                    </button>
                    {editingId && (
                        <button type="button" className="btn-pill btn-pill-secondary" onClick={resetForm}>
                            Cancel
                        </button>
                    )}
                </div>
            </form>

            <div className="admin-list">
                {loading ? <p className="portfolio__empty">Loading…</p> : certificates.map((cert) => (
                    <div className="admin-list__row" key={cert.id}>
                        <div>
                            <strong>{cert.name}</strong>
                            <small>{cert.issuer} · {cert.issued_date}</small>
                        </div>
                        <div className="admin-list__actions">
                            <button onClick={() => startEdit(cert)}>Edit</button>
                            <button onClick={() => handleDelete(cert.id)} className="is-danger">Delete</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const SkillsAdmin = () => {
    const { skills, loading, refetch } = useSkills();
    const [form, setForm] = useState(EMPTY_SKILL);
    const [editingId, setEditingId] = useState(null);
    const [saving, setSaving] = useState(false);

    const startEdit = (skill) => {
        setEditingId(skill.id);
        setForm({ name: skill.name, proficiency: skill.proficiency });
    };

    const resetForm = () => {
        setEditingId(null);
        setForm(EMPTY_SKILL);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        const payload = { name: form.name, proficiency: Number(form.proficiency) };

        if (editingId) {
            await supabase.from('skills').update(payload).eq('id', editingId);
        } else {
            await supabase.from('skills').insert({ ...payload, sort_order: skills.length });
        }

        setSaving(false);
        resetForm();
        refetch();
    };

    const handleDelete = async (id) => {
        if (!confirm('Delete this skill?')) return;
        await supabase.from('skills').delete().eq('id', id);
        refetch();
    };

    return (
        <div className="admin-panel">
            <form className="contact__form admin-form" onSubmit={handleSubmit}>
                <h3>{editingId ? 'Edit skill' : 'Add skill'}</h3>
                <div className="form-field">
                    <label>Name</label>
                    <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                </div>
                <div className="form-field">
                    <label>Proficiency: {form.proficiency}%</label>
                    <input
                        type="range"
                        min="0"
                        max="100"
                        value={form.proficiency}
                        onChange={(e) => setForm({ ...form, proficiency: e.target.value })}
                    />
                </div>
                <div className="admin-form__actions">
                    <button type="submit" className="btn-pill btn-pill-primary" disabled={saving}>
                        {saving ? 'Saving…' : editingId ? 'Save changes' : 'Add skill'}
                    </button>
                    {editingId && (
                        <button type="button" className="btn-pill btn-pill-secondary" onClick={resetForm}>
                            Cancel
                        </button>
                    )}
                </div>
            </form>

            <div className="admin-list">
                {loading ? <p className="portfolio__empty">Loading…</p> : skills.map((skill) => (
                    <div className="admin-list__row" key={skill.id}>
                        <div>
                            <strong>{skill.name}</strong>
                            <small>{skill.proficiency}%</small>
                        </div>
                        <div className="admin-list__actions">
                            <button onClick={() => startEdit(skill)}>Edit</button>
                            <button onClick={() => handleDelete(skill.id)} className="is-danger">Delete</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const ResumeAdmin = () => {
    const { url, loading, refetch } = useResumeUrl();
    const fileInputRef = useRef(null);
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState('');

    const handleFileChange = async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setUploading(true);
        setError('');
        const { error: uploadError } = await supabase.storage
            .from('resume')
            .upload(RESUME_STORAGE_PATH, file, { upsert: true, contentType: 'application/pdf' });

        setUploading(false);
        if (uploadError) {
            setError(uploadError.message);
        } else {
            refetch();
        }
        e.target.value = '';
    };

    return (
        <div className="admin-resume">
            <h3>Résumé (PDF)</h3>
            {loading ? (
                <p className="portfolio__empty">Checking…</p>
            ) : url ? (
                <p className="admin-resume__status">
                    A résumé is live — <a href={url} target="_blank" rel="noreferrer">view current file</a>. Upload a new PDF to replace it.
                </p>
            ) : (
                <p className="admin-resume__status">No résumé uploaded yet.</p>
            )}

            <input
                ref={fileInputRef}
                type="file"
                accept="application/pdf"
                onChange={handleFileChange}
                style={{ display: 'none' }}
            />
            {error && <p className="admin-error">{error}</p>}
            <button
                type="button"
                className="btn-pill btn-pill-primary"
                disabled={uploading}
                onClick={() => fileInputRef.current?.click()}
            >
                {uploading ? 'Uploading…' : url ? 'Replace résumé' : 'Upload résumé'}
            </button>
        </div>
    );
};

const Admin = () => {
    const [session, setSession] = useState(null);
    const [checkingSession, setCheckingSession] = useState(true);
    const [tab, setTab] = useState('enquiries');
    const [isAdmin, setIsAdmin] = useState(null);

    useEffect(() => {
        supabase.auth.getSession().then(({ data }) => {
            setSession(data.session);
            setCheckingSession(false);
        });

        const { data: listener } = supabase.auth.onAuthStateChange((_event, newSession) => {
            setSession(newSession);
        });

        return () => listener.subscription.unsubscribe();
    }, []);

    const userId = session?.user?.id;
    useEffect(() => {
        if (!userId) {
            setIsAdmin(null);
            return;
        }
        let active = true;
        supabase.rpc('has_role', { _user_id: userId, _role: 'admin' }).then(({ data, error }) => {
            if (active) setIsAdmin(!error && data === true);
        });
        return () => { active = false; };
    }, [userId]);

    if (checkingSession) {
        return (
            <section className="section admin-page">
                <div className="container"><p className="portfolio__empty">Loading…</p></div>
            </section>
        );
    }

    if (!session) {
        return (
            <section className="section admin-page">
                <div className="container">
                    <AdminLogin onLoggedIn={() => { }} />
                </div>
            </section>
        );
    }

    if (isAdmin === null) {
        return (
            <section className="section admin-page">
                <div className="container"><p className="portfolio__empty">Loading…</p></div>
            </section>
        );
    }

    if (!isAdmin) {
        return (
            <section className="section admin-page">
                <div className="container">
                    <h1 className="section-heading">Admin</h1>
                    <p className="admin-notice">
                        {session.user?.email || 'This account'} doesn't have access to this page.
                    </p>
                    <p className="admin-notice">
                        <button className="btn-pill btn-pill-secondary" onClick={() => supabase.auth.signOut()}>
                            Log out
                        </button>
                    </p>
                </div>
            </section>
        );
    }

    return (
        <section className="section admin-page">
            <div className="container">
                <div className="admin-header">
                    <h1 className="section-heading">Admin</h1>
                    <button className="btn-pill btn-pill-secondary" onClick={() => supabase.auth.signOut()}>
                        Log out
                    </button>
                </div>

                <div className="admin-tabs">
                    <button className={tab === 'enquiries' ? 'is-active' : ''} onClick={() => setTab('enquiries')}>Enquiries</button>
                    {hasContentStore && (
                        <>
                            <button className={tab === 'projects' ? 'is-active' : ''} onClick={() => setTab('projects')}>Projects</button>
                            <button className={tab === 'certificates' ? 'is-active' : ''} onClick={() => setTab('certificates')}>Certificates</button>
                            <button className={tab === 'skills' ? 'is-active' : ''} onClick={() => setTab('skills')}>Skills</button>
                            <button className={tab === 'resume' ? 'is-active' : ''} onClick={() => setTab('resume')}>Résumé</button>
                        </>
                    )}
                </div>

                {tab === 'enquiries' && <EnquiriesAdmin />}
                {hasContentStore && tab === 'projects' && <ProjectsAdmin />}
                {hasContentStore && tab === 'certificates' && <CertificatesAdmin />}
                {hasContentStore && tab === 'skills' && <SkillsAdmin />}
                {hasContentStore && tab === 'resume' && <ResumeAdmin />}
            </div>
        </section>
    );
};

export default Admin;
