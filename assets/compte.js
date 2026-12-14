/* Bandeau du haut : lien vers le site de l'auteur + menu de compte (bonhomme). */
(function () {
  const src = (document.currentScript && document.currentScript.src) || '';
  const BASE = src ? src.replace(/assets\/compte\.js.*$/, '') : '';
  const css = document.createElement('style');
  css.textContent = `
.credit-top{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 16px}
.compte{position:relative;font-size:14px}
.compte-btn{display:inline-flex;align-items:center;gap:8px;font:inherit;font-size:14px;font-weight:600;min-height:36px;padding:3px 10px 3px 4px;border-radius:999px;border:1px solid var(--line);background:transparent;color:var(--ink);cursor:pointer}
.compte-btn:hover,.compte-btn[aria-expanded=true]{border-color:var(--ink)}
.compte-btn .bh{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:var(--soft);color:var(--t);flex:none}
.compte.on .compte-btn .bh{background:var(--t);color:#fff}
.compte.prof .compte-btn .bh{background:var(--ink);color:#fff}
.compte-btn .bh svg{width:18px;height:18px}
.compte-btn .chev{width:14px;height:14px;transition:transform .15s}
.compte-btn[aria-expanded=true] .chev{transform:rotate(180deg)}
.compte-menu{position:absolute;right:0;top:calc(100% + 6px);min-width:220px;margin:0;padding:6px;list-style:none;background:var(--card);border:1px solid var(--line);border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,.12);z-index:50}
.compte-menu[hidden]{display:none}
.compte-menu .entete{padding:8px 10px 10px;border-bottom:1px solid var(--line);margin-bottom:4px;line-height:1.3}
.compte-menu .entete small{display:block;color:var(--mut);font-size:12.5px}
.compte-menu a,.compte-menu button{display:flex;align-items:center;gap:10px;width:100%;min-height:40px;padding:8px 10px;border:0;border-radius:8px;background:none;color:var(--ink);font:inherit;font-size:14px;font-weight:500;text-decoration:none;text-align:left;cursor:pointer}
.compte-menu a:hover,.compte-menu button:hover{background:var(--soft)}
.compte-menu svg{width:18px;height:18px;flex:none;color:var(--mut)}
.compte-menu .sortir{color:#a11d23}.compte-menu .sortir svg{color:#a11d23}
.conf-sortie{padding:4px 2px;max-width:260px}
.conf-sortie p{margin:4px 8px 8px;font-size:13.5px;line-height:1.4;color:var(--ink)}
.compte-menu .annuler{justify-content:flex-start;color:var(--mut)}`;
  document.head.appendChild(css);
  const ic = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const PERSO = ic('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>');
  const CHEV = '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
  const I_ETU = ic('<path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>');
  const I_PROF = ic('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>');
  const I_OUT = ic('<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/>');
  const lire = (st, k) => { try { return JSON.parse(st.getItem(k)); } catch (e) { return null; } };
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function maj() {
    const bar = document.querySelector('header.bar') || document.querySelector('.credit-top'); if (!bar) return;
    let z = bar.querySelector('.compte');
    if (!z) { z = document.createElement('div'); bar.appendChild(z); }
    const prof = lire(localStorage, 'prof'), etu = lire(sessionStorage, 'etudiant');
    let lib, menu, cls = 'compte';
    if (prof && prof.email) {
      const mail = prof.email.replace(/ \(démonstration\)$/, '');
      cls += ' on prof'; lib = 'Enseignant';
      menu = `<li class="entete"><b>${esc(mail)}</b><small>Enseignant</small></li>
        <li><a href="${BASE}enseignant.html">${I_PROF}Espace enseignant</a></li>
        <li><button type="button" class="sortir" data-out="prof">${I_OUT}Se déconnecter</button></li>`;
    } else if (etu && etu.pseudo) {
      cls += ' on'; lib = esc(etu.prenom || etu.pseudo);
      menu = `<li class="entete"><b>${esc([etu.prenom, etu.nom].filter(Boolean).join(' '))}</b><small>Pseudo ${esc(etu.pseudo)}${etu.promo ? ' · Formation ' + esc(etu.promo) : ''}</small></li>
        <li><button type="button" class="sortir" data-out="etu">${I_OUT}Se déconnecter</button></li>`;
    } else {
      lib = 'Espace';
      menu = `<li><a href="${BASE}etudiant.html">${I_ETU}Espace étudiant</a></li>
        <li><a href="${BASE}enseignant.html">${I_PROF}Espace enseignant</a></li>`;
    }
    z.className = cls;
    z.innerHTML = `<button type="button" class="compte-btn" aria-haspopup="true" aria-expanded="false"><span class="bh">${PERSO}</span><span>${lib}</span>${CHEV}</button><ul class="compte-menu" hidden>${menu}</ul>`;
    const btn = z.querySelector('.compte-btn'), ul = z.querySelector('.compte-menu');
    const ouvrir = o => { ul.hidden = !o; btn.setAttribute('aria-expanded', o); };
    btn.onclick = e => { e.stopPropagation(); ouvrir(ul.hidden); };
    z.querySelectorAll('[data-out]').forEach(b => b.onclick = async e => {
      if (b.dataset.out === 'etu' && !b.dataset.ok && window.moduleEnCours && window.moduleEnCours()) {
        e.stopPropagation();
        const li = b.closest('li');
        li.innerHTML = `<div class="conf-sortie"><p>Tes réponses sont gardées sur cet appareil, mais <b>pas encore envoyées</b>. Le chrono continue pendant ton absence.</p><button type="button" class="sortir" data-out="etu" data-ok="1">${I_OUT}Me déconnecter quand même</button><button type="button" class="annuler">Rester sur le module</button></div>`;
        li.querySelector('.annuler').onclick = ev => { ev.stopPropagation(); maj(); };
        li.querySelector('[data-ok]').onclick = () => { sessionStorage.removeItem('etudiant'); location.reload(); };
        return;
      }
      if (b.dataset.out === 'prof') { localStorage.removeItem('prof'); if (window.SB) { try { await SB.auth.signOut(); } catch (e) {} } }
      else sessionStorage.removeItem('etudiant');
      location.reload();
    });
  }
  document.addEventListener('click', e => { const ul = document.querySelector('.compte-menu'); if (ul && !ul.hidden && !e.target.closest('.compte')) { ul.hidden = true; document.querySelector('.compte-btn').setAttribute('aria-expanded', 'false'); } });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { const ul = document.querySelector('.compte-menu'); if (ul && !ul.hidden) { ul.hidden = true; const b = document.querySelector('.compte-btn'); b.setAttribute('aria-expanded', 'false'); b.focus(); } } });
  window.Compte = { maj };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', maj); else maj();
})();
