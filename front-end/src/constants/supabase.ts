import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://rtulwkgjaibqsxtursba.supabase.co"; 
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ0dWx3a2dqYWlicXN4dHVyc2JhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIwMjMxOTIsImV4cCI6MjA3NzU5OTE5Mn0.572ay-k6AkGKn_0eAS7_IXP15a1l5TJnu_rVFGEBXJg";

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
