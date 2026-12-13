/* Côté enseignant : client Supabase (connexion + lecture des résultats). */
window.SB = null;
(function () {
  const cfg = window.SITE_CONFIG || {};
  if (cfg.SUPABASE_URL && cfg.SUPABASE_ANON_KEY && window.supabase) {
    window.SB = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY);
  }
})();
window.sessionDuJour = () => 'Parcours ' + new Date().toLocaleDateString('fr-FR');
