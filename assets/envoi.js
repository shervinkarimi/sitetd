/* Envoi d'une ligne de résultat vers Supabase (table public.resultats). Aucune lecture possible côté étudiant. */
(function () {
  const cfg = window.SITE_CONFIG || {};
  window.SUPABASE_ACTIF = !!(cfg.SUPABASE_URL && cfg.SUPABASE_ANON_KEY);
  const txt = v => v === undefined || v === null ? null : String(v).slice(0, 2000);
  const int = v => Number.isFinite(+v) && v !== '' && v !== null && v !== undefined ? Math.round(+v) : null;
  window.envoiSupabase = function (row, matiere) {
    if (!window.SUPABASE_ACTIF) return Promise.resolve(false);
    const ligne = {
      session: txt(row.session), promo: txt(row.promo), matiere: matiere, pseudo: txt(row.pseudo), nom: txt(row.nom), prenom: txt(row.prenom),
      type: row.type === 'fin' ? 'fin' : 'reponse',
      question: txt(row.question), reponse: txt(row.reponse), bonne: txt(row.bonne),
      correct: typeof row.correct === 'boolean' ? row.correct : null,
      temps: int(row.temps), score: Number.isFinite(+row.score) && row.score !== undefined ? +row.score : null, total: int(row.total)
    };
    const poster = l => fetch(cfg.SUPABASE_URL + '/rest/v1/resultats', {
      method: 'POST',
      headers: { apikey: cfg.SUPABASE_ANON_KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify(l), keepalive: true
    });
    /* Si la colonne promo n'existe pas encore dans la table, on renvoie la ligne sans elle. */
    return poster(ligne).then(r => {
      if (r.ok || r.status !== 400) return r.ok;
      const sans = Object.assign({}, ligne); delete sans.promo;
      return poster(sans).then(r2 => r2.ok);
    }).catch(() => false);
  };
})();
