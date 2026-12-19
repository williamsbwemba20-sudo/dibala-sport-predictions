const URL_SUPABASE = "https://fvyzczlrvlyvchytvgqd.supabase.co";

// Remplace cette valeur par ta clé publique Supabase
const SUPABASE_KEY = "sb_publishable_qVBZC_cwXvcysdA-2ppP1A_w4NxgRiW";

// Connexion à Supabase
window.supabaseClient = window.supabase.createClient(
  URL_SUPABASE,
  SUPABASE_KEY
);

// Vérification de la connexion
async function testerConnexionSupabase() {
  try {
    const reponse = await fetch(
      `${URL_SUPABASE}/rest/v1/matches?select=id&limit=1`,
      {
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`
        }
      }
    );

    if (!reponse.ok) {
      throw new Error(await reponse.text());
    }

    const matchs = await reponse.json();

    console.log("DIBALA SPORT : connexion réussie !");
    console.log("Matchs récupérés :", matchs);

  } catch (erreur) {
    console.error("Erreur Supabase :", erreur.message);
  }
}

testerConnexionSupabase();
