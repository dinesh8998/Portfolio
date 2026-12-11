import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { draftEnquiryReply } from "./enquiries.server";

const NOT_ALLOWED = "This account doesn't have access to enquiries.";

export type Enquiry = {
  id: string;
  name: string;
  email: string;
  message: string;
  created_at: string;
  reply_draft: string | null;
  reply_draft_updated_at: string | null;
};

type Ctx = { userId: string; supabase: SupabaseClient<Database> };

async function isAdmin(context: Ctx) {
  const { data, error } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
  return !error && data === true;
}

export const listEnquiries = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<{ ok: true; enquiries: Enquiry[] } | { ok: false; error: string }> => {
    if (!(await isAdmin(context))) return { ok: false, error: NOT_ALLOWED };
    const { data, error } = await context.supabase
      .from("contact_submissions")
      .select("id, name, email, message, created_at, reply_draft, reply_draft_updated_at")
      .order("created_at", { ascending: false })
      .limit(200);
    if (error) {
      console.error("enquiry list failed", error.message);
      return { ok: false, error: "Enquiries couldn't be loaded. Please try again." };
    }
    return { ok: true, enquiries: data };
  });

export const generateEnquiryDraft = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ id: z.string().uuid() }).parse(d))
  .handler(async ({ data, context }): Promise<{ ok: true; draft: string; saved: boolean } | { ok: false; error: string }> => {
    if (!(await isAdmin(context))) return { ok: false, error: NOT_ALLOWED };
    const { data: enquiry, error } = await context.supabase
      .from("contact_submissions")
      .select("name, message")
      .eq("id", data.id)
      .maybeSingle();
    if (error || !enquiry) return { ok: false, error: "That enquiry couldn't be found." };
    const result = await draftEnquiryReply(enquiry);
    if (!result.ok) return result;
    const { error: saveError } = await context.supabase
      .from("contact_submissions")
      .update({ reply_draft: result.draft, reply_draft_updated_at: new Date().toISOString() })
      .eq("id", data.id);
    if (saveError) console.error("enquiry draft save failed", saveError.message);
    return { ok: true, draft: result.draft, saved: !saveError };
  });

export const saveEnquiryDraft = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ id: z.string().uuid(), draft: z.string().max(5000) }).parse(d))
  .handler(async ({ data, context }): Promise<{ ok: true } | { ok: false; error: string }> => {
    if (!(await isAdmin(context))) return { ok: false, error: NOT_ALLOWED };
    const { data: rows, error } = await context.supabase
      .from("contact_submissions")
      .update({ reply_draft: data.draft.trim() || null, reply_draft_updated_at: new Date().toISOString() })
      .eq("id", data.id)
      .select("id");
    if (error || !rows?.length) {
      if (error) console.error("enquiry draft save failed", error.message);
      return { ok: false, error: "The draft couldn't be saved. Please try again." };
    }
    return { ok: true };
  });
