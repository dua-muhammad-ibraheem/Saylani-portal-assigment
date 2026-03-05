import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://gixxogjlzaeyjxlasztn.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdpeHhvZ2psemFleWp4bGFzenRuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzIxMTgzNjIsImV4cCI6MjA4NzY5NDM2Mn0.HiC2-C5BEcaqysW28bnEbl5dm3ldMitpRjVxa8VvGWk';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);