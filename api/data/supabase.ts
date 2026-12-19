import { createClient } from '@supabase/supabase-js';
import type { Database, Tables, TablesInsert, TablesUpdate } from './database.types.ts';
import { config } from '../config/env.ts';

export const supabase = createClient<Database>(config.supabaseUrl, config.supabaseSecretKey);

export function supabaseAs(token: string) {
  return createClient<Database>(config.supabaseUrl, config.supabasePublishableKey, {
    global: { headers: { Authorization: `Bearer ${token}` } },
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export type Db = ReturnType<typeof supabaseAs>;

export type Application = Tables<'applications'>;
export type NewApplication = TablesInsert<'applications'>;
export type ApplicationChanges = TablesUpdate<'applications'>;
