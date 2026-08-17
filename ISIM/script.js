/* =========================================================
   ISIM — Mini assistance personnelle
   Application de gestion de dossiers (prototype fonctionnel)
   ========================================================= */

const LOGO = "data:image/jpeg;base64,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";

const uid = () => Math.random().toString(36).slice(2,9);
const todayISO = () => new Date().toISOString().slice(0,10);
const fmtDate = (iso) => { if(!iso) return "—"; const d=new Date(iso+"T00:00:00"); return d.toLocaleDateString('fr-FR',{day:'2-digit',month:'short',year:'numeric'}); };
const daysBetween = (iso) => Math.floor((new Date(todayISO()) - new Date(iso)) / 86400000);

let state = null;
let currentView = "dashboard";
let currentRole = "Responsable Marketing";
let selectedStudentId = null;
let gedFolder = null;
let saveTimer = null;

const DEFAULT_STATE = () => ({
  students: [],
  stages: [],
  documents: [],
  mails: [],
  tasks: [],
  users: [
    {id:uid(), nom:"Mr Junior Mbena", role:"Responsable Marketing", actif:true}
  ],
  replyTemplates: [
    {id:uid(), nom:"Accusé de réception", texte:"Bonjour,\n\nNous accusons réception de votre courrier et vous en remercions. Notre équipe reviendra vers vous dans les meilleurs délais.\n\nCordialement,\nISIM — Institut Supérieur de l'Innovation et des Métiers"},
    {id:uid(), nom:"Demande de stage — relance entreprise", texte:"Bonjour,\n\nNous nous permettons de revenir vers vous concernant notre précédente demande de stage adressée pour le compte d'un(e) de nos étudiant(e)s. Nous restons à votre disposition pour tout complément d'information.\n\nCordialement,\nISIM"},
    {id:uid(), nom:"Transmission de document", texte:"Bonjour,\n\nVeuillez trouver ci-joint le document demandé. N'hésitez pas à nous contacter pour toute question complémentaire.\n\nCordialement,\nISIM"}
  ]
});

/* ---------------- persistence ---------------- */
async function loadState(){
  try{
    const res = await window.storage.get('isim-app-data', false);
    if(res && res.value){
      state = JSON.parse(res.value);
      state.students ||= []; state.stages ||= []; state.documents ||= [];
      state.mails ||= []; state.tasks ||= []; state.users ||= [];
      state.replyTemplates ||= DEFAULT_STATE().replyTemplates;
    } else {
      state = DEFAULT_STATE();
    }
  }catch(e){
    state = DEFAULT_STATE();
  }
  try{
    const r = await window.storage.get('isim-role', false);
    if(r && r.value) currentRole = r.value;
  }catch(e){}
}

function persist(){
  clearTimeout(saveTimer);
  saveTimer = setTimeout(async ()=>{
    try{ await window.storage.set('isim-app-data', JSON.stringify(state), false); }
    catch(e){ toast("Échec de la sauvegarde locale."); }
  }, 250);
}
function persistRole(){
  window.storage.set('isim-role', currentRole, false).catch(()=>{});
}

/* ---------------- toast ---------------- */
function toast(msg){
  const wrap = document.getElementById('toastWrap');
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  wrap.appendChild(el);
  setTimeout(()=>{ el.style.transition='opacity .4s'; el.style.opacity='0'; setTimeout(()=>el.remove(),400); }, 3200);
}

/* ---------------- derived helpers ---------------- */
function studentName(id){
  const s = state.students.find(x=>x.id===id);
  return s ? `${s.prenom} ${s.nom}` : "Étudiant supprimé";
}
function studentById(id){ return state.students.find(x=>x.id===id); }

function stagesEnAttenteAnciennes(){
  return state.stages.filter(s=> s.statut==='en_attente' && daysBetween(s.dateDepot) >= 5);
}
function documentsCeMois(){
  const m = todayISO().slice(0,7);
  return state.documents.filter(d=> d.dateEmission.slice(0,7)===m);
}
function courriersEnAttente(){
  return state.mails.filter(m=> m.statut==='en_attente');
}
function tachesDuJour(){
  return state.tasks.filter(t=> t.date===todayISO() && !t.fait);
}
function tachesAVenir(){
  return state.tasks.filter(t=> t.date > todayISO() && !t.fait).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,6);
}

function duplicateDemandeExists(studentId, entreprise, excludeId){
  return state.stages.some(s=> s.id!==excludeId && s.studentId===studentId &&
    s.entreprise.trim().toLowerCase()===entreprise.trim().toLowerCase() &&
    (s.statut==='en_attente' || s.statut==='acceptee'));
}

/* ---------------- icons (minimal inline glyphs via unicode/simple shapes) ---------------- */
const ICON = {
  dashboard:"&#9737;", students:"&#128101;", stages:"&#128188;", documents:"&#128196;",
  ged:"&#128193;", mails:"&#9993;", planning:"&#128197;", admin:"&#9881;"
};

/* ================= RENDER SHELL ================= */
function renderApp(){
  const app = document.getElementById('app');
  const soleUser = (state.users||[]).find(u=>u.actif) || (state.users||[])[0] || null;
  app.innerHTML = `
    <aside class="sidebar">
      <div class="sidebar-head">
        <img src="${LOGO}" alt="Logo ISIM">
        <div>
          <div class="name">ISIM Portail</div>
          <div class="sub">Assistance administrative</div>
        </div>
      </div>
      <div class="role-badge">
        <label>Session ouverte en tant que</label>
        <div style="font-size:12.5px;font-weight:600;padding:2px 0;">${soleUser ? soleUser.nom : 'Responsable Marketing'} — Responsable Marketing</div>
      </div>
      <nav class="mainnav">
        <div class="navgroup-label">Vue d'ensemble</div>
        ${navItem('dashboard','&#9673;','Tableau de bord')}
        <div class="navgroup-label">Dossiers</div>
        ${navItem('students','&#128100;','Étudiants', state.students.length)}
        ${navItem('stages','&#128188;','Suivi des stages', stagesEnAttenteAnciennes().length, true)}
        ${navItem('documents','&#128196;','Documents officiels')}
        ${navItem('ged','&#128193;','Gestion électronique')}
        <div class="navgroup-label">Communication</div>
        ${navItem('mails','&#9993;','Courriers & e-mails', courriersEnAttente().length, true)}
        ${navItem('planning','&#128197;','Planning & alertes', tachesDuJour().length)}
        <div class="navgroup-label">Système</div>
        ${navItem('admin','&#9881;','Sauvegarde & sécurité')}
      </nav>
      <div class="sidebar-foot">ISIM · Institut Supérieur de l'Innovation et des Métiers<br>Prototype v1.0</div>
    </aside>
    <main id="main"></main>
  `;
  document.querySelectorAll('.navitem').forEach(el=>{
    el.addEventListener('click', ()=>{ currentView = el.dataset.view; selectedStudentId=null; renderApp(); });
  });
  renderMain();
}

function navItem(view, ic, label, count, warn){
  const active = currentView===view ? 'active' : '';
  const countHtml = (count!==undefined && count!==null && count>0) ? `<span class="count" style="${warn?'background:var(--danger);color:#fff;':''}">${count}</span>` : '';
  return `<div class="navitem ${active}" data-view="${view}"><span class="ic">${ic}</span><span>${label}</span>${countHtml}</div>`;
}

function renderMain(){
  const main = document.getElementById('main');
  const views = {
    dashboard: viewDashboard,
    students: viewStudents,
    stages: viewStages,
    documents: viewDocuments,
    ged: viewGed,
    mails: viewMails,
    planning: viewPlanning,
    admin: viewAdmin
  };
  main.innerHTML = (views[currentView] || viewDashboard)();
  bindViewEvents();
}

/* ================= DASHBOARD ================= */
function viewDashboard(){
  const anciennes = stagesEnAttenteAnciennes();
  const enAttenteMails = courriersEnAttente();
  const dujour = tachesDuJour();
  const avenir = tachesAVenir();
  return `
    <div class="topbar">
      <div>
        <h1>Tableau de bord</h1>
        <p class="lede">Vue d'ensemble de l'activité administrative de l'ISIM — dossiers, stages, documents et communications.</p>
      </div>
      <div class="date">${new Date().toLocaleDateString('fr-FR',{weekday:'long',day:'2-digit',month:'long',year:'numeric'})}</div>
    </div>

    <div class="grid grid-4">
      <div class="stat"><div class="label">Étudiants enregistrés</div><div class="value">${state.students.length}</div><div class="hint">${state.students.filter(s=>s.inscrit).length} inscrit(s) actif(s)</div></div>
      <div class="stat"><div class="label">Stages en attente</div><div class="value">${state.stages.filter(s=>s.statut==='en_attente').length}</div><div class="hint ${anciennes.length?'warn':''}">${anciennes.length} demande(s) à relancer</div></div>
      <div class="stat"><div class="label">Documents émis ce mois</div><div class="value">${documentsCeMois().length}</div><div class="hint">${state.documents.length} au total depuis le début</div></div>
      <div class="stat"><div class="label">Courriers en attente</div><div class="value">${enAttenteMails.length}</div><div class="hint ${enAttenteMails.length?'warn':''}">sur ${state.mails.length} courrier(s)/mail(s)</div></div>
    </div>

    ${anciennes.length ? `
    <div class="section-title"><h2>Relances de stages recommandées</h2><span class="meta">${anciennes.length} demande(s) sans réponse depuis 5 jours ou plus</span></div>
    <div class="card">
      ${anciennes.slice(0,5).map(s=>`
        <div class="mini-alert">
          <span>&#9888;</span>
          <div><strong>${studentName(s.studentId)}</strong> — demande envoyée à <strong>${s.entreprise}</strong> le ${fmtDate(s.dateDepot)} (${daysBetween(s.dateDepot)} jours sans réponse).</div>
        </div>`).join('')}
      <div class="link-row"><button class="btn ghost small" data-goto="stages">Voir tous les stages</button></div>
    </div>` : ''}

    <div class="grid grid-2" style="margin-top:26px;">
      <div>
        <div class="section-title"><h2>Tâches du jour</h2></div>
        <div class="card">
          ${dujour.length ? dujour.map(t=>`
            <div class="timeline-item">
              <div class="dot"></div>
              <div style="flex:1;"><div class="t-text">${t.titre}</div><div class="t-date">${t.type}</div></div>
              <button class="btn ghost small" data-done="${t.id}">Terminé</button>
            </div>`).join('') : `<div class="empty" style="border:none;padding:20px 0;"><p>Aucune tâche prévue aujourd'hui.</p></div>`}
        </div>
      </div>
      <div>
        <div class="section-title"><h2>À venir</h2></div>
        <div class="card">
          ${avenir.length ? avenir.map(t=>`
            <div class="timeline-item">
              <div class="dot" style="background:var(--navy-700);"></div>
              <div><div class="t-date">${fmtDate(t.date)}</div><div class="t-text">${t.titre}</div></div>
            </div>`).join('') : `<div class="empty" style="border:none;padding:20px 0;"><p>Aucun événement planifié.</p></div>`}
          <div class="link-row"><button class="btn ghost small" data-goto="planning">Ouvrir le planning</button></div>
        </div>
      </div>
    </div>
  `;
}

/* ================= ETUDIANTS ================= */
function viewStudents(){
  if(selectedStudentId) return viewStudentDetail(selectedStudentId);
  const q = (viewStudents._q||"").toLowerCase();
  const list = state.students.filter(s=> !q || (`${s.nom} ${s.prenom} ${s.filiere}`).toLowerCase().includes(q));
  return `
    <div class="topbar">
      <div><h1>Étudiants</h1><p class="lede">Fiches étudiants et accès rapide aux dossiers scolaires.</p></div>
      <button class="btn gold" data-open-modal="student">+ Nouvel étudiant</button>
    </div>
    <div class="searchbar">
      <input id="studentSearch" placeholder="Rechercher un étudiant, une filière…" value="${viewStudents._q||''}">
    </div>
    ${list.length ? `
    <div class="card" style="padding:0;">
      <table>
        <thead><tr><th>Étudiant</th><th>Filière</th><th>Niveau</th><th>Statut</th><th>Contact parent</th><th></th></tr></thead>
        <tbody>
          ${list.map(s=>`
            <tr class="row-click" data-student="${s.id}">
              <td><strong>${s.prenom} ${s.nom}</strong></td>
              <td>${s.filiere}</td>
              <td>${s.niveau}</td>
              <td><span class="pill ${s.inscrit?'actif':'inactif'}">${s.inscrit?'Inscrit':'Non inscrit'}</span></td>
              <td class="mono" style="font-size:12px;">${s.telParent||'—'}</td>
              <td style="text-align:right;"><button class="btn ghost small" data-student="${s.id}">Ouvrir</button></td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>` : `
    <div class="empty">
      <div class="ic">&#128100;</div>
      <h3>Aucun étudiant pour l'instant</h3>
      <p>Créez la première fiche pour commencer à suivre les dossiers.</p>
      <button class="btn gold" data-open-modal="student">+ Nouvel étudiant</button>
    </div>`}
  `;
}

function viewStudentDetail(id){
  const s = studentById(id);
  if(!s){ selectedStudentId=null; return viewStudents(); }
  const stages = state.stages.filter(x=>x.studentId===id).sort((a,b)=>b.dateDepot.localeCompare(a.dateDepot));
  const docs = state.documents.filter(x=>x.studentId===id).sort((a,b)=>b.dateEmission.localeCompare(a.dateEmission));
  return `
    <div class="topbar">
      <div>
        <button class="btn ghost small" data-goto="students" style="margin-bottom:10px;">&larr; Retour aux étudiants</button>
        <h1>${s.prenom} ${s.nom}</h1>
        <p class="lede">${s.filiere} — ${s.niveau} · <span class="pill ${s.inscrit?'actif':'inactif'}">${s.inscrit?'Inscrit':'Non inscrit'}</span></p>
      </div>
      <div style="display:flex;gap:8px;">
        <button class="btn ghost" data-edit-student="${s.id}">Modifier</button>
        <button class="btn danger" data-delete-student="${s.id}">Supprimer</button>
      </div>
    </div>

    <div class="grid grid-3">
      <div class="card"><div class="label" style="font-size:11px;color:var(--muted);text-transform:uppercase;margin-bottom:6px;">Contact parent</div><div style="font-size:14px;">${s.telParent||'Non renseigné'}</div></div>
      <div class="card"><div class="label" style="font-size:11px;color:var(--muted);text-transform:uppercase;margin-bottom:6px;">Demandes de stage</div><div style="font-size:14px;">${stages.length} au total</div></div>
      <div class="card"><div class="label" style="font-size:11px;color:var(--muted);text-transform:uppercase;margin-bottom:6px;">Documents délivrés</div><div style="font-size:14px;">${docs.length} document(s)</div></div>
    </div>

    <div class="section-title"><h2>Historique des demandes de stage</h2>
      <button class="btn ghost small" data-open-modal="stage" data-prefill-student="${s.id}">+ Nouvelle demande</button>
    </div>
    <div class="card" style="padding:0;">
      ${stages.length ? `<table><thead><tr><th>Entreprise</th><th>Déposée le</th><th>Statut</th><th></th></tr></thead><tbody>
        ${stages.map(st=>`<tr><td>${st.entreprise}</td><td>${fmtDate(st.dateDepot)}</td><td>${statutPill(st.statut)}</td>
        <td style="text-align:right;">${stageActions(st)}</td></tr>`).join('')}
      </tbody></table>` : `<div class="empty" style="border:none;"><p>Aucune demande de stage enregistrée pour cet étudiant.</p></div>`}
    </div>

    <div class="section-title"><h2>Journal des documents délivrés</h2>
      <button class="btn ghost small" data-open-modal="document" data-prefill-student="${s.id}">+ Générer un document</button>
    </div>
    <div class="card" style="padding:0;">
      ${docs.length ? `<table><thead><tr><th>Type</th><th>Émis le</th><th>Émetteur</th><th></th></tr></thead><tbody>
        ${docs.map(d=>`<tr><td>${docTypeLabel(d.type)}</td><td>${fmtDate(d.dateEmission)}</td><td>${d.emetteur}</td>
        <td style="text-align:right;"><button class="btn ghost small" data-view-doc="${d.id}">Aperçu</button></td></tr>`).join('')}
      </tbody></table>` : `<div class="empty" style="border:none;"><p>Aucun document délivré à ce jour.</p></div>`}
    </div>
  `;
}

function statutPill(st){
  const map = {en_attente:['attente','En attente'], acceptee:['acceptee','Acceptée'], refusee:['refusee','Refusée']};
  const [cls,label] = map[st] || ['attente',st];
  return `<span class="pill ${cls}">${label}</span>`;
}
function stageActions(st){
  if(st.statut!=='en_attente') return `<span class="mono" style="font-size:11px;color:var(--muted);">clôturé</span>`;
  return `<button class="btn ghost small" data-stage-status="${st.id}" data-status="acceptee">Accepter</button>
          <button class="btn ghost small" data-stage-status="${st.id}" data-status="refusee">Refuser</button>`;
}
function docTypeLabel(t){ return t==='recommandation' ? 'Lettre de recommandation' : 'Certificat de scolarité'; }

/* ================= STAGES ================= */
function viewStages(){
  const filter = viewStages._filter || 'tous';
  let list = [...state.stages].sort((a,b)=>b.dateDepot.localeCompare(a.dateDepot));
  if(filter!=='tous') list = list.filter(s=>s.statut===filter);
  const anciennes = stagesEnAttenteAnciennes();
  return `
    <div class="topbar">
      <div><h1>Suivi des stages</h1><p class="lede">Traçabilité des demandes de stage envoyées aux entreprises — dates, relances et statut.</p></div>
      <button class="btn gold" data-open-modal="stage">+ Nouvelle demande</button>
    </div>

    ${anciennes.length ? `<div class="mini-alert danger"><span>&#9888;</span><div><strong>${anciennes.length} demande(s)</strong> sont en attente depuis 5 jours ou plus et méritent une relance auprès de l'entreprise.</div></div>` : ''}

    <div class="tabs">
      ${['tous','en_attente','acceptee','refusee'].map(f=>`<div class="tab ${filter===f?'active':''}" data-stage-filter="${f}">${f==='tous'?'Toutes':({en_attente:'En attente',acceptee:'Acceptées',refusee:'Refusées'})[f]}</div>`).join('')}
    </div>

    ${list.length ? `
    <div class="card" style="padding:0;">
      <table>
        <thead><tr><th>Étudiant</th><th>Entreprise</th><th>Déposée le</th><th>Statut</th><th>Ancienneté</th><th></th></tr></thead>
        <tbody>
          ${list.map(s=>`
            <tr>
              <td><a data-student="${s.studentId}" style="cursor:pointer;color:var(--navy-800);font-weight:600;">${studentName(s.studentId)}</a></td>
              <td>${s.entreprise}</td>
              <td>${fmtDate(s.dateDepot)}</td>
              <td>${statutPill(s.statut)}</td>
              <td class="mono" style="font-size:12px;">${s.statut==='en_attente' ? daysBetween(s.dateDepot)+' j' : '—'}</td>
              <td style="text-align:right;">${stageActions(s)}</td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>` : `<div class="empty"><div class="ic">&#128188;</div><h3>Aucune demande de stage</h3><p>Enregistrez la première demande de stage envoyée à une entreprise.</p><button class="btn gold" data-open-modal="stage">+ Nouvelle demande</button></div>`}
  `;
}

/* ================= DOCUMENTS ================= */
function viewDocuments(){
  const docs = [...state.documents].sort((a,b)=>b.dateEmission.localeCompare(a.dateEmission));
  return `
    <div class="topbar">
      <div><h1>Documents officiels</h1><p class="lede">Génération de lettres de recommandation et certificats de scolarité, avec journal des attributions.</p></div>
      <button class="btn gold" data-open-modal="document">+ Générer un document</button>
    </div>

    <div class="grid grid-2" style="margin-bottom:24px;">
      <div class="card" style="cursor:pointer;" data-open-modal="document" data-doctype="recommandation">
        <div class="label" style="font-size:11px;text-transform:uppercase;color:var(--muted);margin-bottom:6px;">Modèle</div>
        <h3 style="margin:0 0 6px;font-size:15px;">Lettre de recommandation</h3>
        <p style="font-size:12.5px;color:var(--muted);margin:0;">Générée à partir des informations de l'étudiant et de l'entreprise d'accueil.</p>
      </div>
      <div class="card" style="cursor:pointer;" data-open-modal="document" data-doctype="certificat">
        <div class="label" style="font-size:11px;text-transform:uppercase;color:var(--muted);margin-bottom:6px;">Modèle</div>
        <h3 style="margin:0 0 6px;font-size:15px;">Certificat de scolarité</h3>
        <p style="font-size:12.5px;color:var(--muted);margin:0;">Vérifie automatiquement le statut d'inscription avant émission.</p>
      </div>
    </div>

    <div class="section-title"><h2>Journal des attributions</h2><span class="meta">${docs.length} document(s) émis</span></div>
    ${docs.length ? `
    <div class="card" style="padding:0;">
      <table>
        <thead><tr><th>Étudiant</th><th>Type</th><th>Émis le</th><th>Émetteur</th><th></th></tr></thead>
        <tbody>
          ${docs.map(d=>`
            <tr>
              <td><a data-student="${d.studentId}" style="cursor:pointer;color:var(--navy-800);font-weight:600;">${studentName(d.studentId)}</a></td>
              <td>${docTypeLabel(d.type)}</td>
              <td>${fmtDate(d.dateEmission)}</td>
              <td>${d.emetteur}</td>
              <td style="text-align:right;"><button class="btn ghost small" data-view-doc="${d.id}">Aperçu / Imprimer</button></td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>` : `<div class="empty"><div class="ic">&#128196;</div><h3>Aucun document émis</h3><p>Le journal des attributions se remplira automatiquement à chaque génération.</p></div>`}
  `;
}

/* ================= GED ================= */
const GED_CATEGORIES = [
  {key:'courrier_entrant', label:'Courriers entrants', ic:'&#128229;'},
  {key:'courrier_sortant', label:'Courriers sortants', ic:'&#128228;'},
  {key:'rapport', label:'Rapports administratifs', ic:'&#128203;'},
  {key:'mail_important', label:'E-mails importants', ic:'&#11088;'}
];
function gedItems(){
  const mailItems = state.mails.map(m=>({
    id:m.id, kind:'mail', titre:m.objet, contact:m.contact, date:m.date,
    cat: m.sens==='entrant' ? 'courrier_entrant' : 'courrier_sortant',
    important: m.categorie==='important'
  }));
  const importantMails = mailItems.filter(m=>m.important).map(m=>({...m, cat:'mail_important'}));
  const docItems = state.documents.map(d=>({
    id:d.id, kind:'doc', titre:docTypeLabel(d.type)+' — '+studentName(d.studentId), contact:studentName(d.studentId), date:d.dateEmission, cat:'rapport'
  }));
  return [...mailItems, ...importantMails, ...docItems];
}
function viewGed(){
  const items = gedItems();
  const q = (viewGed._q||"").toLowerCase();
  if(gedFolder){
    const filtered = items.filter(i=>i.cat===gedFolder && (!q || (i.titre+i.contact).toLowerCase().includes(q)));
    const cat = GED_CATEGORIES.find(c=>c.key===gedFolder);
    return `
      <div class="topbar">
        <div>
          <button class="btn ghost small" data-ged-back="1" style="margin-bottom:10px;">&larr; Tous les dossiers</button>
          <h1>${cat.label}</h1><p class="lede">Classement automatique et recherche multicritère.</p>
        </div>
      </div>
      <div class="searchbar"><input id="gedSearch" placeholder="Rechercher par mot-clé, étudiant, entreprise, date…" value="${viewGed._q||''}"></div>
      ${filtered.length ? `<div class="card" style="padding:0;"><table><thead><tr><th>Élément</th><th>Contact / Entreprise</th><th>Date</th></tr></thead><tbody>
        ${filtered.sort((a,b)=>b.date.localeCompare(a.date)).map(i=>`<tr><td>${i.titre}</td><td>${i.contact||'—'}</td><td>${fmtDate(i.date)}</td></tr>`).join('')}
      </tbody></table></div>` : `<div class="empty"><div class="ic">${cat.ic}</div><h3>Aucun élément</h3><p>Ce dossier ne contient aucun document pour le moment.</p></div>`}
    `;
  }
  return `
    <div class="topbar"><div><h1>Gestion électronique des documents</h1><p class="lede">Organisation par catégories et moteur de recherche multicritère.</p></div></div>
    <div class="searchbar"><input id="gedSearchGlobal" placeholder="Recherche globale : mot-clé, étudiant, entreprise, date…" value="${viewGed._qGlobal||''}"></div>
    ${viewGed._qGlobal ? renderGedGlobalResults(items, viewGed._qGlobal) : `
    <div class="folder-grid">
      ${GED_CATEGORIES.map(c=>{
        const count = items.filter(i=>i.cat===c.key).length;
        return `<div class="folder" data-ged-folder="${c.key}"><div class="ic">${c.ic}</div><div class="fname">${c.label}</div><div class="fcount">${count} élément(s)</div></div>`;
      }).join('')}
    </div>`}
  `;
}
function renderGedGlobalResults(items, q){
  const ql = q.toLowerCase();
  const res = items.filter(i=> (i.titre+' '+(i.contact||'')+' '+i.date).toLowerCase().includes(ql));
  return `<div class="section-title"><h2>Résultats</h2><span class="meta">${res.length} trouvé(s)</span></div>
  ${res.length ? `<div class="card" style="padding:0;"><table><thead><tr><th>Élément</th><th>Contact</th><th>Date</th><th>Catégorie</th></tr></thead><tbody>
    ${res.map(i=>`<tr><td>${i.titre}</td><td>${i.contact||'—'}</td><td>${fmtDate(i.date)}</td><td>${GED_CATEGORIES.find(c=>c.key===i.cat).label}</td></tr>`).join('')}
  </tbody></table></div>` : `<div class="empty"><p>Aucun résultat pour « ${q} ».</p></div>`}`;
}

/* ================= COURRIERS & MAILS ================= */
function viewMails(){
  const filter = viewMails._filter || 'tous';
  let list = [...state.mails].sort((a,b)=>b.date.localeCompare(a.date));
  if(filter!=='tous') list = list.filter(m=>m.sens===filter);
  return `
    <div class="topbar">
      <div><h1>Courriers & e-mails</h1><p class="lede">Traitement des courriers entrants/sortants avec réponses suggérées à partir de modèles.</p></div>
      <button class="btn gold" data-open-modal="mail">+ Nouveau courrier</button>
    </div>
    <div class="tabs">
      ${['tous','entrant','sortant'].map(f=>`<div class="tab ${filter===f?'active':''}" data-mail-filter="${f}">${f==='tous'?'Tous':(f==='entrant'?'Entrants':'Sortants')}</div>`).join('')}
    </div>
    ${list.length ? list.map(m=>`
      <div class="card" style="margin-bottom:12px;">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;">
          <div>
            <div style="display:flex;gap:8px;align-items:center;margin-bottom:4px;">
              <span class="pill ${m.sens}">${m.sens==='entrant'?'Entrant':'Sortant'}</span>
              <span class="pill ${m.statut==='traite'?'traite':'attente'}">${m.statut==='traite'?'Traité':'En attente'}</span>
              ${m.categorie==='important' ? '<span class="pill" style="background:var(--gold-100);color:#7c500b;">Important</span>' : ''}
            </div>
            <h3 style="margin:0 0 3px;font-size:14.5px;">${m.objet}</h3>
            <p style="margin:0;font-size:12.5px;color:var(--muted);">De/à : ${m.contact} · ${fmtDate(m.date)}</p>
          </div>
          <div style="display:flex;gap:6px;flex-shrink:0;">
            ${m.statut!=='traite' ? `<button class="btn ghost small" data-mail-reply="${m.id}">Répondre</button><button class="btn ghost small" data-mail-done="${m.id}">Marquer traité</button>` : ''}
          </div>
        </div>
        ${m.reponse ? `<div style="margin-top:10px;background:var(--cream);border-radius:8px;padding:10px 12px;font-size:12.5px;white-space:pre-wrap;">${m.reponse}</div>` : ''}
      </div>`).join('') : `<div class="empty"><div class="ic">&#9993;</div><h3>Aucun courrier enregistré</h3><p>Ajoutez un courrier entrant ou sortant pour démarrer le suivi.</p><button class="btn gold" data-open-modal="mail">+ Nouveau courrier</button></div>`}
  `;
}

/* ================= PLANNING ================= */
function viewPlanning(){
  const tasks = [...state.tasks].sort((a,b)=>a.date.localeCompare(b.date));
  const pending = tasks.filter(t=>!t.fait);
  const done = tasks.filter(t=>t.fait);
  return `
    <div class="topbar">
      <div><h1>Planning & alertes</h1><p class="lede">Tâches administratives, relances et événements promotionnels de l'ISIM.</p></div>
      <button class="btn gold" data-open-modal="task">+ Nouvelle tâche</button>
    </div>
    <div class="section-title"><h2>À faire</h2><span class="meta">${pending.length} tâche(s)</span></div>
    ${pending.length ? `<div class="card" style="padding:0;">
      ${pending.map(t=>`
        <div class="timeline-item" style="padding:12px 18px;">
          <div class="dot" style="${t.date<todayISO() ? 'background:var(--danger);' : t.date===todayISO() ? 'background:var(--gold-500);' : 'background:var(--navy-700);'}"></div>
          <div style="flex:1;">
            <div class="t-text">${t.titre}</div>
            <div class="t-date">${fmtDate(t.date)} · ${t.type}${t.date<todayISO()?' · en retard':''}</div>
          </div>
          <button class="btn ghost small" data-done="${t.id}">Terminé</button>
        </div>`).join('')}
    </div>` : `<div class="empty"><p>Aucune tâche en attente.</p></div>`}

    ${done.length ? `<div class="section-title"><h2>Terminées</h2></div>
    <div class="card" style="padding:0;">
      ${done.slice(0,8).map(t=>`<div class="timeline-item" style="padding:10px 18px;opacity:.6;"><div class="dot" style="background:var(--success);"></div><div><div class="t-text" style="text-decoration:line-through;">${t.titre}</div><div class="t-date">${fmtDate(t.date)}</div></div></div>`).join('')}
    </div>` : ''}
  `;
}

/* ================= SAUVEGARDE & SÉCURITÉ ================= */
function viewAdmin(){
  const soleUser = (state.users||[]).find(u=>u.actif) || (state.users||[])[0] || null;
  return `
    <div class="topbar"><div><h1>Sauvegarde & sécurité</h1><p class="lede">Sauvegarde de la base de données et informations de sécurité du compte.</p></div></div>

    <div class="section-title"><h2>Compte</h2></div>
    <div class="card" style="margin-bottom:24px;">
      <p style="font-size:13px;color:var(--muted);margin:0;">L'application est utilisée par un compte unique : <strong>${soleUser ? soleUser.nom : '—'}</strong>, avec le profil <strong>Responsable Marketing</strong> (accès complet à l'ensemble des modules).</p>
    </div>

    <div class="section-title"><h2>Sauvegarde de la base de données</h2></div>
    <div class="card">
      <p style="font-size:13px;color:var(--muted);margin:0 0 12px;">Exportez une copie complète des données (étudiants, stages, documents, courriers, planning) au format JSON. Une sauvegarde hebdomadaire automatique est recommandée en production.</p>
      <button class="btn ghost" id="backupBtn">Télécharger la sauvegarde</button>
    </div>

    <div class="section-title"><h2>Sécurité</h2></div>
    <div class="card">
      <p style="font-size:13px;color:var(--muted);margin:0;">Ce prototype simule l'authentification côté interface. Une mise en production nécessitera une authentification serveur avec mots de passe chiffrés et une protection contre les injections SQL, conformément au cahier des charges.</p>
    </div>
  `;
}

/* ================= MODALS ================= */
function openModal(type, opts={}){
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.id = 'modalBackdrop';
  backdrop.innerHTML = modalContent(type, opts);
  document.body.appendChild(backdrop);
  backdrop.addEventListener('click', (e)=>{ if(e.target===backdrop) closeModal(); });
  bindModalEvents(type, opts);
}
function closeModal(){
  const b = document.getElementById('modalBackdrop');
  if(b) b.remove();
}

function modalContent(type, opts){
  if(type==='student') return studentModal(opts);
  if(type==='stage') return stageModal(opts);
  if(type==='document') return documentModal(opts);
  if(type==='mail') return mailModal(opts);
  if(type==='task') return taskModal(opts);
  return '';
}

function studentModal(opts){
  const editing = opts.editId ? studentById(opts.editId) : null;
  return `<div class="modal">
    <h3>${editing?"Modifier l'étudiant":"Nouvelle fiche étudiant"}</h3>
    <p class="modal-sub">Informations personnelles et académiques.</p>
    <div class="form-grid">
      <div class="field"><label class="field-label">Prénom</label><input id="f_prenom" value="${editing?editing.prenom:''}"></div>
      <div class="field"><label class="field-label">Nom</label><input id="f_nom" value="${editing?editing.nom:''}"></div>
      <div class="field"><label class="field-label">Filière</label><input id="f_filiere" value="${editing?editing.filiere:''}" placeholder="Ex : Génie Logiciel"></div>
      <div class="field"><label class="field-label">Niveau</label><input id="f_niveau" value="${editing?editing.niveau:''}" placeholder="Ex : Licence 3"></div>
      <div class="field" style="grid-column:1/-1;"><label class="field-label">Contact des parents</label><input id="f_telParent" value="${editing?editing.telParent:''}" placeholder="Téléphone ou e-mail"></div>
      <div class="field" style="grid-column:1/-1;"><label class="chk"><input type="checkbox" id="f_inscrit" ${editing? (editing.inscrit?'checked':'') : 'checked'}> Statut d'inscription actif (requis pour les certificats de scolarité)</label></div>
    </div>
    <div class="modal-actions">
      <button class="btn ghost" data-close-modal="1">Annuler</button>
      <button class="btn gold" data-save-student="${editing?editing.id:''}">${editing?'Enregistrer':'Créer la fiche'}</button>
    </div>
  </div>`;
}

function stageModal(opts){
  return `<div class="modal">
    <h3>Nouvelle demande de stage</h3>
    <p class="modal-sub">Le système empêche automatiquement l'envoi d'une seconde demande à la même entreprise pour un étudiant.</p>
    <div class="field"><label class="field-label">Étudiant</label>
      <select id="f_student">
        <option value="">— Sélectionner —</option>
        ${state.students.map(s=>`<option value="${s.id}" ${opts.prefillStudent===s.id?'selected':''}>${s.prenom} ${s.nom}</option>`).join('')}
      </select>
    </div>
    <div class="form-grid">
      <div class="field"><label class="field-label">Entreprise ciblée</label><input id="f_entreprise" placeholder="Nom de l'entreprise"></div>
      <div class="field"><label class="field-label">Date de dépôt</label><input id="f_dateDepot" type="date" value="${todayISO()}"></div>
    </div>
    <div id="dupWarning"></div>
    <div class="modal-actions">
      <button class="btn ghost" data-close-modal="1">Annuler</button>
      <button class="btn gold" data-save-stage="1">Enregistrer la demande</button>
    </div>
  </div>`;
}

function documentModal(opts){
  const type = opts.doctype || 'recommandation';
  return `<div class="modal">
    <h3>Générer un document officiel</h3>
    <p class="modal-sub">Le document sera automatiquement inscrit au journal des attributions.</p>
    <div class="field"><label class="field-label">Type de document</label>
      <select id="f_docType">
        <option value="recommandation" ${type==='recommandation'?'selected':''}>Lettre de recommandation</option>
        <option value="certificat" ${type==='certificat'?'selected':''}>Certificat de scolarité</option>
      </select>
    </div>
    <div class="field"><label class="field-label">Étudiant</label>
      <select id="f_docStudent">
        <option value="">— Sélectionner —</option>
        ${state.students.map(s=>`<option value="${s.id}" ${opts.prefillStudent===s.id?'selected':''}>${s.prenom} ${s.nom} ${!s.inscrit?'(non inscrit)':''}</option>`).join('')}
      </select>
    </div>
    <div class="field" id="entrepriseWrap"><label class="field-label">Entreprise d'accueil</label><input id="f_docEntreprise" placeholder="Nom de l'entreprise (pour la lettre de recommandation)"></div>
    <div class="field"><label class="field-label">Émetteur (signataire)</label><input id="f_docEmetteur" placeholder="Nom du responsable signataire" value="Responsable Marketing — ISIM"></div>
    <div id="inscritWarning"></div>
    <div class="modal-actions">
      <button class="btn ghost" data-close-modal="1">Annuler</button>
      <button class="btn gold" data-generate-doc="1">Générer le document</button>
    </div>
  </div>`;
}

function mailModal(opts){
  return `<div class="modal">
    <h3>Nouveau courrier / e-mail</h3>
    <div class="form-grid">
      <div class="field"><label class="field-label">Sens</label>
        <select id="f_sens"><option value="entrant">Entrant</option><option value="sortant">Sortant</option></select>
      </div>
      <div class="field"><label class="field-label">Date</label><input id="f_mailDate" type="date" value="${todayISO()}"></div>
    </div>
    <div class="field"><label class="field-label">Objet</label><input id="f_objet" placeholder="Objet du courrier"></div>
    <div class="field"><label class="field-label">Contact (expéditeur / destinataire)</label><input id="f_contact" placeholder="Nom de la personne ou de l'entreprise"></div>
    <div class="field"><label class="chk"><input type="checkbox" id="f_important"> Marquer comme important</label></div>
    <div class="modal-actions">
      <button class="btn ghost" data-close-modal="1">Annuler</button>
      <button class="btn gold" data-save-mail="1">Enregistrer</button>
    </div>
  </div>`;
}

function replyModal(mailId){
  const m = state.mails.find(x=>x.id===mailId);
  return `<div class="modal">
    <h3>Réponse suggérée</h3>
    <p class="modal-sub">À propos de : ${m.objet}</p>
    <div class="field"><label class="field-label">Modèle de réponse</label>
      <select id="f_template">
        <option value="">— Rédaction libre —</option>
        ${state.replyTemplates.map(t=>`<option value="${t.id}">${t.nom}</option>`).join('')}
      </select>
    </div>
    <div class="field"><label class="field-label">Contenu de la réponse</label><textarea id="f_reponseTexte" placeholder="Rédigez ou générez la réponse…"></textarea></div>
    <div class="modal-actions">
      <button class="btn ghost" data-close-modal="1">Annuler</button>
      <button class="btn gold" data-save-reply="${mailId}">Enregistrer la réponse</button>
    </div>
  </div>`;
}

function taskModal(opts){
  return `<div class="modal">
    <h3>Nouvelle tâche</h3>
    <div class="field"><label class="field-label">Titre</label><input id="f_taskTitre" placeholder="Ex : Relancer l'entreprise X"></div>
    <div class="form-grid">
      <div class="field"><label class="field-label">Date</label><input id="f_taskDate" type="date" value="${todayISO()}"></div>
      <div class="field"><label class="field-label">Type</label>
        <select id="f_taskType">
          <option value="tâche">Tâche administrative</option>
          <option value="relance">Relance entreprise</option>
          <option value="événement">Événement promotionnel</option>
        </select>
      </div>
    </div>
    <div class="modal-actions">
      <button class="btn ghost" data-close-modal="1">Annuler</button>
      <button class="btn gold" data-save-task="1">Ajouter au planning</button>
    </div>
  </div>`;
}

/* ================= DOCUMENT PREVIEW / PRINT ================= */
function showDocPreview(docId){
  const d = state.documents.find(x=>x.id===docId);
  if(!d) return;
  const s = studentById(d.studentId);
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.id = 'previewBackdrop';
  const body = d.type==='recommandation' ? `
    <p>Nous soussignés, Institut Supérieur de l'Innovation et des Métiers (ISIM), attestons par la présente que <strong>${s?s.prenom+' '+s.nom:'—'}</strong>, étudiant(e) en ${s?s.filiere+', '+s.niveau:'—'} au sein de notre établissement, est recommandé(e) pour un stage auprès de <strong>${d.entreprise||"l'entreprise concernée"}</strong>.</p>
    <p>L'étudiant(e) a fait preuve, tout au long de son parcours, de sérieux, de motivation et d'un investissement constant dans ses études. Nous sommes convaincus qu'il/elle saura mettre à profit cette opportunité avec professionnalisme.</p>
    <p>Nous restons à la disposition de l'entreprise pour tout renseignement complémentaire concernant ce dossier.</p>
  ` : `
    <p>Nous soussignés, Institut Supérieur de l'Innovation et des Métiers (ISIM), certifions que <strong>${s?s.prenom+' '+s.nom:'—'}</strong> est régulièrement inscrit(e) au sein de notre établissement en ${s?s.filiere+', '+s.niveau:'—'} au titre de l'année académique en cours.</p>
    <p>Le présent certificat est délivré à l'intéressé(e) pour servir et valoir ce que de droit.</p>
  `;
  backdrop.innerHTML = `
    <div class="modal" style="max-width:760px;padding:0;background:transparent;border:none;">
      <div class="app-only" style="display:flex;justify-content:flex-end;gap:8px;margin-bottom:12px;">
        <button class="btn ghost" data-close-preview="1">Fermer</button>
        <button class="btn gold" id="printDocBtn">Imprimer / Enregistrer en PDF</button>
      </div>
      <div class="doc-preview">
        <div class="dp-head">
          <img src="${LOGO}" alt="ISIM">
          <div class="inst">Institut Supérieur de l'Innovation et des Métiers<small>Direction — Service Marketing & Relations Entreprises</small></div>
        </div>
        <h2>${docTypeLabel(d.type)}</h2>
        ${body}
        <div class="dp-sign">Fait à Yaoundé, le ${fmtDate(d.dateEmission)}<br>${d.emetteur}</div>
        <div class="dp-foot">Réf. document : ${d.id.toUpperCase()} — Émis via ISIM Portail le ${fmtDate(d.dateEmission)}</div>
      </div>
    </div>
  `;
  document.body.appendChild(backdrop);
  document.getElementById('printDocBtn').addEventListener('click', ()=>window.print());
  document.querySelector('[data-close-preview]').addEventListener('click', ()=>backdrop.remove());
  backdrop.addEventListener('click',(e)=>{ if(e.target===backdrop) backdrop.remove(); });
}

/* ================= EVENT BINDING ================= */
function bindViewEvents(){
  document.querySelectorAll('[data-goto]').forEach(el=>el.addEventListener('click',()=>{ currentView=el.dataset.goto; selectedStudentId=null; renderApp(); }));
  document.querySelectorAll('[data-student]').forEach(el=>el.addEventListener('click',()=>{ currentView='students'; selectedStudentId=el.dataset.student; renderApp(); }));
  document.querySelectorAll('[data-open-modal]').forEach(el=>el.addEventListener('click',()=>{
    openModal(el.dataset.openModal, { prefillStudent: el.dataset.prefillStudent, doctype: el.dataset.doctype });
  }));
  document.querySelectorAll('[data-edit-student]').forEach(el=>el.addEventListener('click',()=>openModal('student',{editId:el.dataset.editStudent})));
  document.querySelectorAll('[data-delete-student]').forEach(el=>el.addEventListener('click',()=>{
    if(confirm("Supprimer définitivement cette fiche étudiant et son historique associé ?")){
      state.students = state.students.filter(s=>s.id!==el.dataset.deleteStudent);
      selectedStudentId = null; persist(); toast("Fiche étudiant supprimée."); renderApp();
    }
  }));
  document.querySelectorAll('[data-view-doc]').forEach(el=>el.addEventListener('click',()=>showDocPreview(el.dataset.viewDoc)));
  document.querySelectorAll('[data-stage-status]').forEach(el=>el.addEventListener('click',()=>{
    const st = state.stages.find(s=>s.id===el.dataset.stageStatus);
    st.statut = el.dataset.status;
    st.historique = st.historique||[];
    st.historique.push({date:todayISO(), action:'Statut changé : '+el.dataset.status});
    persist(); toast("Statut de la demande mis à jour."); renderApp();
  }));
  document.querySelectorAll('[data-done]').forEach(el=>el.addEventListener('click',()=>{
    const t = state.tasks.find(x=>x.id===el.dataset.done); t.fait=true; persist(); renderApp();
  }));
  document.querySelectorAll('[data-mail-done]').forEach(el=>el.addEventListener('click',()=>{
    const m = state.mails.find(x=>x.id===el.dataset.mailDone); m.statut='traite'; persist(); toast("Courrier marqué comme traité."); renderApp();
  }));
  document.querySelectorAll('[data-mail-reply]').forEach(el=>el.addEventListener('click',()=>{
    const bd=document.createElement('div'); bd.className='modal-backdrop'; bd.id='modalBackdrop';
    bd.innerHTML = replyModal(el.dataset.mailReply);
    document.body.appendChild(bd);
    bd.addEventListener('click',(e)=>{ if(e.target===bd) closeModal(); });
    document.getElementById('f_template').addEventListener('change',(e)=>{
      const t = state.replyTemplates.find(x=>x.id===e.target.value);
      document.getElementById('f_reponseTexte').value = t ? t.texte : '';
    });
    document.querySelectorAll('[data-close-modal]').forEach(b=>b.addEventListener('click',closeModal));
    document.querySelector('[data-save-reply]').addEventListener('click',()=>{
      const m = state.mails.find(x=>x.id===el.dataset.mailReply);
      m.reponse = document.getElementById('f_reponseTexte').value.trim();
      m.statut='traite';
      persist(); closeModal(); toast("Réponse enregistrée et courrier traité."); renderApp();
    });
  }));
  document.querySelectorAll('[data-mail-filter]').forEach(el=>el.addEventListener('click',()=>{ viewMails._filter = el.dataset.mailFilter; renderMain(); }));
  document.querySelectorAll('[data-stage-filter]').forEach(el=>el.addEventListener('click',()=>{ viewStages._filter = el.dataset.stageFilter; renderMain(); }));
  document.querySelectorAll('[data-ged-folder]').forEach(el=>el.addEventListener('click',()=>{ gedFolder = el.dataset.gedFolder; renderMain(); }));
  const gedBack = document.querySelector('[data-ged-back]'); if(gedBack) gedBack.addEventListener('click',()=>{ gedFolder=null; renderMain(); });

  const studentSearch = document.getElementById('studentSearch');
  if(studentSearch) studentSearch.addEventListener('input', (e)=>{ viewStudents._q = e.target.value; renderMain(); document.getElementById('studentSearch').focus(); document.getElementById('studentSearch').selectionStart = document.getElementById('studentSearch').value.length; });
  const gedSearch = document.getElementById('gedSearch');
  if(gedSearch) gedSearch.addEventListener('input', (e)=>{ viewGed._q = e.target.value; renderMain(); const el2=document.getElementById('gedSearch'); el2.focus(); el2.selectionStart=el2.value.length; });
  const gedSearchGlobal = document.getElementById('gedSearchGlobal');
  if(gedSearchGlobal) gedSearchGlobal.addEventListener('input', (e)=>{ viewGed._qGlobal = e.target.value; renderMain(); const el2=document.getElementById('gedSearchGlobal'); el2.focus(); el2.selectionStart=el2.value.length; });

  const backupBtn = document.getElementById('backupBtn');
  if(backupBtn) backupBtn.addEventListener('click', ()=>{
    const blob = new Blob([JSON.stringify(state,null,2)], {type:'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href=url; a.download = `isim-sauvegarde-${todayISO()}.json`; a.click();
    URL.revokeObjectURL(url);
    toast("Sauvegarde téléchargée.");
  });
}

function bindModalEvents(type, opts){
  document.querySelectorAll('[data-close-modal]').forEach(b=>b.addEventListener('click',closeModal));

  if(type==='student'){
    document.querySelector('[data-save-student]').addEventListener('click', (e)=>{
      const editId = e.target.dataset.saveStudent;
      const prenom = document.getElementById('f_prenom').value.trim();
      const nom = document.getElementById('f_nom').value.trim();
      if(!prenom || !nom){ toast("Le nom et le prénom sont obligatoires."); return; }
      const payload = {
        prenom, nom,
        filiere: document.getElementById('f_filiere').value.trim() || '—',
        niveau: document.getElementById('f_niveau').value.trim() || '—',
        telParent: document.getElementById('f_telParent').value.trim(),
        inscrit: document.getElementById('f_inscrit').checked
      };
      if(editId){
        Object.assign(studentById(editId), payload);
        toast("Fiche étudiant mise à jour.");
      } else {
        state.students.push({id:uid(), ...payload, dateCreation:todayISO()});
        toast("Fiche étudiant créée.");
      }
      persist(); closeModal(); renderApp();
    });
  }

  if(type==='stage'){
    const checkDup = ()=>{
      const sid = document.getElementById('f_student').value;
      const ent = document.getElementById('f_entreprise').value;
      const warn = document.getElementById('dupWarning');
      if(sid && ent && duplicateDemandeExists(sid, ent)){
        warn.innerHTML = `<div class="mini-alert danger"><span>&#9888;</span><div>Une demande active existe déjà pour <strong>${studentName(sid)}</strong> auprès de <strong>${ent}</strong>. L'envoi répété n'est pas recommandé.</div></div>`;
      } else warn.innerHTML='';
    };
    document.getElementById('f_student').addEventListener('change',checkDup);
    document.getElementById('f_entreprise').addEventListener('input',checkDup);
    document.querySelector('[data-save-stage]').addEventListener('click', ()=>{
      const sid = document.getElementById('f_student').value;
      const entreprise = document.getElementById('f_entreprise').value.trim();
      const dateDepot = document.getElementById('f_dateDepot').value;
      if(!sid || !entreprise || !dateDepot){ toast("Merci de compléter tous les champs."); return; }
      if(duplicateDemandeExists(sid, entreprise)){ toast("Cette demande existe déjà pour cet étudiant et cette entreprise."); return; }
      state.stages.push({id:uid(), studentId:sid, entreprise, dateDepot, statut:'en_attente', historique:[{date:todayISO(),action:'Demande créée'}]});
      persist(); closeModal(); toast("Demande de stage enregistrée."); renderApp();
    });
  }

  if(type==='document'){
    const toggleEntreprise = ()=>{
      const t = document.getElementById('f_docType').value;
      document.getElementById('entrepriseWrap').style.display = t==='recommandation' ? 'block' : 'none';
    };
    document.getElementById('f_docType').addEventListener('change', toggleEntreprise);
    toggleEntreprise();
    const checkInscrit = ()=>{
      const sid = document.getElementById('f_docStudent').value;
      const t = document.getElementById('f_docType').value;
      const warn = document.getElementById('inscritWarning');
      const s = studentById(sid);
      if(t==='certificat' && s && !s.inscrit){
        warn.innerHTML = `<div class="mini-alert danger"><span>&#9888;</span><div>Cet étudiant n'a pas un statut d'inscription actif. Le certificat de scolarité ne peut pas être délivré.</div></div>`;
      } else warn.innerHTML='';
    };
    document.getElementById('f_docStudent').addEventListener('change', checkInscrit);
    document.getElementById('f_docType').addEventListener('change', checkInscrit);
    document.querySelector('[data-generate-doc]').addEventListener('click', ()=>{
      const type = document.getElementById('f_docType').value;
      const sid = document.getElementById('f_docStudent').value;
      const s = studentById(sid);
      if(!sid){ toast("Veuillez sélectionner un étudiant."); return; }
      if(type==='certificat' && s && !s.inscrit){ toast("Impossible : statut d'inscription inactif."); return; }
      const entreprise = document.getElementById('f_docEntreprise').value.trim();
      const emetteur = document.getElementById('f_docEmetteur').value.trim() || 'ISIM';
      const doc = {id:uid(), type, studentId:sid, entreprise, dateEmission:todayISO(), emetteur};
      state.documents.push(doc);
      persist(); closeModal(); toast("Document généré et journalisé.");
      renderApp();
      setTimeout(()=>showDocPreview(doc.id), 80);
    });
  }

  if(type==='mail'){
    document.querySelector('[data-save-mail]').addEventListener('click', ()=>{
      const objet = document.getElementById('f_objet').value.trim();
      const contact = document.getElementById('f_contact').value.trim();
      if(!objet || !contact){ toast("Merci de compléter l'objet et le contact."); return; }
      state.mails.push({
        id:uid(), sens:document.getElementById('f_sens').value, objet, contact,
        date:document.getElementById('f_mailDate').value, statut:'en_attente',
        categorie: document.getElementById('f_important').checked ? 'important' : 'standard', reponse:''
      });
      persist(); closeModal(); toast("Courrier enregistré."); renderApp();
    });
  }

  if(type==='task'){
    document.querySelector('[data-save-task]').addEventListener('click', ()=>{
      const titre = document.getElementById('f_taskTitre').value.trim();
      if(!titre){ toast("Merci de donner un titre à la tâche."); return; }
      state.tasks.push({id:uid(), titre, date:document.getElementById('f_taskDate').value, type:document.getElementById('f_taskType').value, fait:false});
      persist(); closeModal(); toast("Tâche ajoutée au planning."); renderApp();
    });
  }

}

/* ================= INIT ================= */
(async function init(){
  await loadState();
  document.getElementById('loading').style.display='none';
  document.getElementById('app').style.display='flex';
  renderApp();
})();