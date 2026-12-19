const SUPABASE_URL = "https://fvyzczlrvlyvchytvgqd.supabase.co";

const SUPABASE_KEY = "sb_publishable_qVBZC_cwXvcysdA-2ppP1A_w4NxgRiW";
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
async function testerConnexionSupabase() {
  const reponse = await fetch(
    `${SUPABASE_URL}/rest/v1/matches?select=*`,
    {
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`
      }
    }
  );

  if (!reponse.ok) {
    console.error("Erreur de connexion :", await reponse.text());
    return;
  }

  const matchs = await reponse.json();
  console.log("DIBALA SPORT : connexion réussie !", matchs);
}

testerConnexionSupabase();
