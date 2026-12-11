import { useCallback, useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import {
  generateEnquiryDraft,
  listEnquiries,
  saveEnquiryDraft,
  type Enquiry,
} from "@/lib/enquiries.functions";

const FAILED = "Something went wrong. Please try again.";

const formatDate = (value: string) =>
  new Date(value).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });

const EnquiryCard = ({ enquiry }: { enquiry: Enquiry }) => {
  const generate = useServerFn(generateEnquiryDraft);
  const save = useServerFn(saveEnquiryDraft);
  const [draft, setDraft] = useState(enquiry.reply_draft ?? "");
  const [savedDraft, setSavedDraft] = useState(enquiry.reply_draft ?? "");
  const [busy, setBusy] = useState<"" | "drafting" | "saving">("");
  const [error, setError] = useState("");
  const [note, setNote] = useState("");

  const dirty = draft !== savedDraft;
  const hasDraft = draft.trim().length > 0;

  const handleGenerate = async () => {
    if (hasDraft && !confirm("Replace the current draft with a new AI draft?")) return;
    setBusy("drafting");
    setError("");
    setNote("");
    try {
      const result = await generate({ data: { id: enquiry.id } });
      if (result.ok) {
        setDraft(result.draft);
        if (result.saved) setSavedDraft(result.draft);
        setNote(result.saved ? "Draft ready — review and edit before sending." : "Draft ready, but not saved yet.");
      } else {
        setError(result.error);
      }
    } catch {
      setError(FAILED);
    }
    setBusy("");
  };

  const handleSave = async () => {
    setBusy("saving");
    setError("");
    setNote("");
    try {
      const result = await save({ data: { id: enquiry.id, draft } });
      if (result.ok) {
        setSavedDraft(draft);
        setNote("Draft saved.");
      } else {
        setError(result.error);
      }
    } catch {
      setError(FAILED);
    }
    setBusy("");
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(draft);
      setNote("Copied.");
    } catch {
      setError("Couldn't copy. Select the text and copy it manually.");
    }
  };

  const mailto = `mailto:${enquiry.email}?subject=${encodeURIComponent("Re: your enquiry")}&body=${encodeURIComponent(draft)}`;

  return (
    <article className="admin-enquiry">
      <div className="admin-enquiry__head">
        <div>
          <strong>{enquiry.name}</strong>
          <a href={`mailto:${enquiry.email}`}>{enquiry.email}</a>
        </div>
        <small>{formatDate(enquiry.created_at)}</small>
      </div>
      <p className="admin-enquiry__message">{enquiry.message}</p>

      <div className="form-field">
        <label htmlFor={`draft-${enquiry.id}`}>Reply draft</label>
        <textarea
          id={`draft-${enquiry.id}`}
          rows={hasDraft ? 9 : 3}
          maxLength={5000}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="No draft yet. Write one, or ask AI for a starting point."
          disabled={busy === "drafting"}
        />
      </div>

      {error && <p className="admin-error" role="alert">{error}</p>}
      {note && !error && <p className="admin-enquiry__note" role="status">{note}</p>}

      <div className="admin-enquiry__actions">
        <button type="button" className="btn-pill btn-pill-primary" onClick={handleGenerate} disabled={busy !== ""}>
          {busy === "drafting" ? "Writing draft…" : hasDraft ? "Redraft with AI" : "Draft reply with AI"}
        </button>
        <button type="button" className="btn-pill btn-pill-secondary" onClick={handleSave} disabled={busy !== "" || !dirty}>
          {busy === "saving" ? "Saving…" : "Save draft"}
        </button>
        {hasDraft && (
          <>
            <button type="button" className="btn-pill btn-pill-secondary" onClick={handleCopy}>Copy</button>
            <a className="btn-pill btn-pill-secondary" href={mailto}>Open in email</a>
          </>
        )}
      </div>
    </article>
  );
};

const EnquiriesAdmin = () => {
  const list = useServerFn(listEnquiries);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const result = await list();
      if (result.ok) setEnquiries(result.enquiries);
      else setError(result.error);
    } catch {
      setError("Enquiries couldn't be loaded. Please try again.");
    }
    setLoading(false);
  }, [list]);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <div className="admin-enquiries">
      <div className="admin-enquiries__bar">
        <p>AI drafts are suggestions only. Nothing is sent from here — you review, edit and send each reply yourself.</p>
        <button type="button" className="btn-pill btn-pill-secondary" onClick={load} disabled={loading}>
          {loading ? "Loading…" : "Refresh"}
        </button>
      </div>
      {error && <p className="admin-error" role="alert">{error}</p>}
      {!loading && !error && enquiries.length === 0 && (
        <p className="portfolio__empty">No enquiries yet. Messages sent through your contact form will appear here.</p>
      )}
      {enquiries.map((enquiry) => (
        <EnquiryCard key={enquiry.id} enquiry={enquiry} />
      ))}
    </div>
  );
};

export default EnquiriesAdmin;
