import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || "https://rimyhojntkenujneoxtm.supabase.co";
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || "sb_publishable_AENzo0zVE6ZO5kndDeGRbA_K_7M91sv";

export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
});
export const SUPABASE_URL = supabaseUrl;

export async function adminSignIn(email, password) {
  const response = await fetch(`${supabaseUrl}/functions/v1/admin-login`, {
    method: "POST",
    headers: { "Content-Type": "application/json", apikey: supabaseKey },
    body: JSON.stringify({ email, password })
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error || "Não foi possível entrar.");
  const { error } = await supabase.auth.setSession({
    access_token: result.access_token,
    refresh_token: result.refresh_token
  });
  if (error) throw error;
  return result;
}

export async function uploadServerImage(file, folder = "servers") {
  const safeName = file.name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-zA-Z0-9._-]/g, "-");
  const path = `${folder}/${crypto.randomUUID()}-${safeName}`;
  const { error } = await supabase.storage.from("server-media").upload(path, file, {
    cacheControl: "3600", upsert: false, contentType: file.type || (file.name.toLowerCase().endsWith(".mp4") ? "video/mp4" : undefined)
  });
  if (error) throw error;
  const { data } = supabase.storage.from("server-media").getPublicUrl(path);
  return data.publicUrl;
}