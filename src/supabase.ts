import { createClient } from "@supabase/supabase-js";

// Supabase configuration for DalviCard
const supabaseUrl = "https://supabase.dalvi.cloud";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyb2xlIjoiYW5vbiIsImlzcyI6InN1cGFiYXNlIiwiaWF0IjoxNzAwMDAwMDAwLCJleHAiOjQxMDI0NDQ4MDB9.0WkOW6P5n4cmZxft1WHV-REaQ5C0WqaARxSTXFcq4Cc";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
