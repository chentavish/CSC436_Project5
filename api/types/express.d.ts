import type { User } from '@supabase/supabase-js';
import type { Db } from '../data/supabase.ts';

declare global {
  namespace Express {
    interface Request {
      user?: User;
      db?: Db;
    }
  }
}
