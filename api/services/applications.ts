import type { Db, Application, NewApplication, ApplicationChanges } from '../data/supabase.ts';

export type { Application, NewApplication, ApplicationChanges };

export type ApplicationFilters = {
  status?: string;
  company?: string;
};

export async function listApplications(
  db: Db,
  filters: ApplicationFilters = {},
): Promise<Application[]> {
  const { status, company } = filters;
  let query = db.from('applications').select('*').order('applied_on', { ascending: false });
  if (status) query = query.ilike('status', status);
  if (company) query = query.ilike('company', `%${company}%`);

  const { data, error } = await query;
  if (error) throw error;
  return data;
}

export async function getApplication(db: Db, id: number): Promise<Application | null> {
  const { data, error } = await db.from('applications').select('*').eq('id', id).maybeSingle();
  if (error) throw error;
  return data;
}

export async function createApplication(db: Db, application: NewApplication): Promise<Application> {
  const { data, error } = await db.from('applications').insert(application).select().single();
  if (error) throw error;
  return data;
}

export async function updateApplication(
  db: Db,
  id: number,
  changes: ApplicationChanges,
): Promise<Application | null> {
  const { data, error } = await db
    .from('applications')
    .update(changes)
    .eq('id', id)
    .select()
    .maybeSingle();
  if (error) throw error;
  return data;
}

export async function deleteApplication(db: Db, id: number): Promise<boolean> {
  const { data, error } = await db.from('applications').delete().eq('id', id).select();
  if (error) throw error;
  return data.length > 0;
}
