import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient } from "@supabase/supabase-js";
import "react-native-url-polyfill/auto";

// Supabase config
// These are safe to expose in the app - RLS protects the data
const SUPABASE_URL = "https://dxwzwknutkfhszlhfocg.supabase.co";
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR4d3p3a251dGtmaHN6bGhmb2NnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQyMjMzMzIsImV4cCI6MjA4OTc5OTMzMn0.jBmNgP6RJfI7WTSzY_3sLxxuD8KPhKgSIfvYmP_NrKM";

// Supabase Client
// AsyncStorage persists the user session across app restarts
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
