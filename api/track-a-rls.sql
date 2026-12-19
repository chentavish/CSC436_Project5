-- Track A: each user can only read, add, edit and delete their own applications.
-- Reading is private: visitors who are not logged in get nothing.
-- Run setup.sql first, then this file.

alter table applications add column if not exists user_id uuid references auth.users (id) on delete cascade;

alter table applications alter column user_id set default auth.uid();

grant select, insert, update, delete on applications to authenticated;

drop policy if exists "owners read their applications" on applications;
create policy "owners read their applications"
  on applications for select to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "owners add their applications" on applications;
create policy "owners add their applications"
  on applications for insert to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "owners update their applications" on applications;
create policy "owners update their applications"
  on applications for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "owners delete their applications" on applications;
create policy "owners delete their applications"
  on applications for delete to authenticated
  using ((select auth.uid()) = user_id);