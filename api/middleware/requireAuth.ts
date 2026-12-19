/// <reference path="../types/express.d.ts" />

import type { Request, Response, NextFunction } from 'express';
import { supabase, supabaseAs } from '../data/supabase.ts';

export async function requireAuth(req: Request, res: Response, next: NextFunction) {
  const header = req.get('Authorization') ?? '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : '';

  if (!token) {
    return res.status(401).json({ error: 'Log in first' });
  }

  const { data, error } = await supabase.auth.getUser(token);
  if (error || !data.user) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }

  req.user = data.user;
  req.db = supabaseAs(token);
  next();
}
