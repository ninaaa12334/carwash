import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl as string, supabaseAnonKey as string)
  : null;

export type BookingPayload = {
  name: string;
  phone: string;
  email: string;
  car_model: string;
  service: string;
  booking_date: string;
  booking_time: string;
  notes?: string;
  status: "pending" | "confirmed" | "cancelled";
  confirmation_email_status: "ready" | "sent" | "failed";
};

export type ContactPayload = {
  name: string;
  email: string;
  phone?: string;
  message: string;
  source: "website_contact";
};
