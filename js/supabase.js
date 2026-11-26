import { CONFIG } from "./config.js";

let db = null;
try {
  if (window.supabase && CONFIG.SUPABASE_URL.startsWith("http")) {
    db = window.supabase.createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_ANON_KEY);
  }
} catch (err) {
  console.error("Supabase init error:", err);
}

export async function addRegistration(fullName, phoneNumber, addedBy = "self") {
  if (!db) return { error: { message: "Database not connected." } };
  return await db
    .from("registrations")
    .insert([{ full_name: fullName, phone_number: phoneNumber, added_by: addedBy }]);
}

export async function fetchRegistrations() {
  if (!db) return { data: [], error: { message: "Database not connected." } };
  return await db
    .from("registrations")
    .select("*")
    .order("created_at", { ascending: false });
}

export async function removeRegistration(id) {
  if (!db) return { error: { message: "Database not connected." } };
  return await db.from("registrations").delete().eq("id", id);
}