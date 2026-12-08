const SUPABASE_URL = "https://oawqedjabialbdxlbidc.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_DbPkQ7XgliSxOYyZgyiYkQ_NsUTMLTo";

window.supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);

console.log("Supabase connected:", !!window.supabaseClient);