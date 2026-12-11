alter policy "Users can read their own roles" on public.user_roles
  using (user_id = (select auth.uid()));
alter policy "Admins can read enquiries" on public.contact_submissions
  using ((select public.has_role((select auth.uid()), 'admin')));
alter policy "Admins can update reply drafts" on public.contact_submissions
  using ((select public.has_role((select auth.uid()), 'admin')))
  with check ((select public.has_role((select auth.uid()), 'admin')));
create index if not exists contact_submissions_created_at_idx on public.contact_submissions (created_at desc);