import './style.css';

const teachers = [
  { id:'mentor', name:'Amina', role:'Professeure principale', type:'Humaine', avatar:'👩🏽‍🏫', color:'violet', desc:'Votre guide pour construire un parcours qui vous ressemble.', task:'Planifier ma progression' },
  { id:'sound', name:'Echo', role:'Coach de prononciation', type:'Robot', avatar:'🤖', color:'cyan', desc:'Écoutez, répétez et entraînez votre expression orale.', task:'Ouvrir le laboratoire vocal' },
  { id:'grammar', name:'Gabriel', role:'Professeur de grammaire', type:'Humain', avatar:'👨🏻‍🏫', color:'gold', desc:'Comprenez les règles et utilisez-les avec confiance.', task:'Réviser la grammaire' },
  { id:'words', name:'Lexi', role:'Spécialiste du vocabulaire', type:'Robot', avatar:'🦾', color:'pink', desc:'Mémorisez les mots utiles grâce à des exercices ciblés.', task:'Enrichir mon vocabulaire' },
  { id:'talk', name:'Maya', role:'Partenaire de conversation', type:'Humaine', avatar:'👩🏾‍💼', color:'green', desc:'Préparez vos échanges dans des situations réelles.', task:'Démarrer une conversation' },
  { id:'exam', name:'Orion', role:'Évaluateur', type:'Robot', avatar:'🧑‍🚀', color:'blue', desc:'Mesurez vos acquis et recevez un bilan de progression.', task:'Passer une évaluation' }
];

const lessons = [
  { title:'Se présenter avec assurance', level:'Débutant · A1', time:'12 min', icon:'✦', tag:'Expression' },
  { title:'Les verbes essentiels au présent', level:'Débutant · A1', time:'15 min', icon:'⌘', tag:'Grammaire' },
  { title:'Au café : commander naturellement', level:'Débutant · A1', time:'10 min', icon:'☕', tag:'Conversation' }
];

const state = {
  page:'home',
  target:localStorage.getItem('lingua-target') || 'Anglais',
  support:localStorage.getItem('lingua-support') || 'Français',
  name:localStorage.getItem('lingua-name') || 'Apprenant',
  completed:Number(localStorage.getItem('lingua-completed') || 2),
  streak:Number(localStorage.getItem('lingua-streak') || 3),
  selectedTeacher:null,
  quizIndex:0,
  quizScore:0,
  quizDone:false
};

const app = document.querySelector('#app');
const icon = (symbol) => `<span class="icon" aria-hidden="true">${symbol}</span>`;
const nav = [
  ['home','⌂','Accueil'],['teachers','✧','Professeurs'],['classroom','▤','Cours'],['library','▧','Bibliothèque'],['progress','◷','Progression']
];

function shell(content) {
  app.innerHTML = `
    <div class="ambient ambient-a"></div><div class="ambient ambient-b"></div>
    <header class="topbar">
      <button class="brand" data-page="home" aria-label="Accueil"><span class="brand-mark">L</span><span>LINGUA<span class="brand-ai"> AI</span><small>LANGUAGE ACADEMY</small></span></button>
      <div class="top-actions"><span class="streak">🔥 ${state.streak} jours</span><button class="avatar-button" data-page="profile" aria-label="Profil">${state.name.slice(0,1).toUpperCase()}</button></div>
    </header>
    <div class="app-layout">
      <aside class="sidebar">
        <div class="side-label">MON ACADÉMIE</div>
        ${nav.map(([id,ic,label])=>`<button class="nav-item ${state.page===id?'active':''}" data-page="${id}"><span>${ic}</span>${label}</button>`).join('')}
        <div class="side-card"><div class="side-orb">✧</div><b>Votre prochain palier</b><p>Chaque petite séance vous rapproche de votre objectif.</p><button data-page="classroom">Continuer <span>↗</span></button></div>
        <div class="side-footer">VERSION DÉMO · IA À CONNECTER</div>
      </aside>
      <main class="main-content">${content}</main>
    </div>
    <nav class="mobile-nav">${nav.map(([id,ic,label])=>`<button class="${state.page===id?'active':''}" data-page="${id}"><span>${ic}</span><small>${label}</small></button>`).join('')}</nav>
  `;
}

function homePage() {
  return `
    <section class="welcome-row"><div><div class="eyebrow"><span class="eyebrow-dot"></span> VOTRE ESPACE D'APPRENTISSAGE</div><h1>Bonjour, ${escapeHtml(state.name)} <span class="wave">✦</span></h1><p class="subhead">Prêt à faire progresser votre ${escapeHtml(state.target)} aujourd'hui ?</p></div><div class="date-pill">✧ <span>Votre académie personnelle</span></div></section>
    <section class="hero-card">
      <div class="hero-copy"><span class="hero-kicker">VOTRE PARCOURS COMMENCE ICI</span><h2>Les langues ouvrent<br/>de nouveaux <em>mondes.</em></h2><p>Un apprentissage vivant, guidé par des professeurs qui vous accompagnent à chaque étape.</p><button class="primary-btn" data-page="classroom">Reprendre mon apprentissage <span>→</span></button></div>
      <div class="hero-art"><div class="orbit orbit-one"></div><div class="orbit orbit-two"></div><div class="planet">言</div><span class="float-chip chip-one">Hello!</span><span class="float-chip chip-two">Bonjour</span><span class="float-chip chip-three">¡Hola!</span><div class="hero-spark">✦</div></div>
      <div class="hero-bottom"><span>✧ Parcours personnalisé</span><span>◉ Apprentissage à votre rythme</span><span>⌁ Objectifs évolutifs</span></div>
    </section>
    <section class="stats-grid">
      <article class="stat-card"><span class="stat-icon purple">✧</span><div><small>LANGUE ÉTUDIÉE</small><b>${escapeHtml(state.target)}</b><span class="stat-note">Langue principale</span></div></article>
      <article class="stat-card"><span class="stat-icon orange">🔥</span><div><small>SÉRIE ACTUELLE</small><b>${state.streak} jours</b><span class="stat-note">Continuez comme ça</span></div></article>
      <article class="stat-card"><span class="stat-icon aqua">✓</span><div><small>LEÇONS TERMINÉES</small><b>${state.completed}</b><span class="stat-note">Votre progression</span></div></article>
    </section>
    <section class="section-block"><div class="section-heading"><div><div class="eyebrow">VOTRE ÉQUIPE</div><h2>Vos six professeurs</h2><p>Six expertises, un seul objectif : votre réussite.</p></div><button class="text-btn" data-page="teachers">Voir toute l'équipe <span>→</span></button></div><div class="teacher-grid">${teachers.map(teacherCard).join('')}</div></section>
    <section class="section-block lesson-section"><div class="section-heading"><div><div class="eyebrow">À VOTRE RYTHME</div><h2>Reprendre une leçon</h2></div><button class="text-btn" data-page="classroom">Tous les cours →</button></div><div class="lesson-grid">${lessons.slice(0,2).map(lessonCard).join('')}</div></section>
  `;
}

function teacherCard(t) {
  return `<article class="teacher-card"><div class="teacher-card-top"><div class="teacher-avatar ${t.color}">${t.avatar}</div><span class="type-tag">${t.type}</span></div><h3>${t.name}</h3><div class="teacher-role">${t.role}</div><p>${t.desc}</p><button class="teacher-link" data-teacher="${t.id}">Entrer dans son espace <span>↗</span></button></article>`;
}
function lessonCard(l) {
  return `<article class="lesson-card"><div class="lesson-symbol">${l.icon}</div><div class="lesson-info"><span class="lesson-tag">${l.tag}</span><h3>${l.title}</h3><small>${l.level} <span>·</span> ${l.time}</small></div><button class="round-arrow" data-page="classroom" aria-label="Ouvrir la leçon">→</button></article>`;
}
function teachersPage() {
  return `<section class="page-heading"><div class="eyebrow">UNE ÉQUIPE À VOTRE SERVICE</div><h1>Rencontrez vos professeurs</h1><p>Chaque professeur possède son propre espace de travail et une spécialité pédagogique.</p></section><div class="teacher-grid full-grid">${teachers.map(teacherCard).join('')}</div>`;
}
function classroomPage() {
  return `<section class="page-heading"><div class="eyebrow">VOTRE SALLE DE CLASSE</div><h1>Apprendre en pratiquant.</h1><p>Des activités courtes pour transformer vos connaissances en réflexes.</p></section><div class="classroom-banner"><div><span class="hero-kicker">PARCOURS ACTIF · A1</span><h2>Les bases pour communiquer</h2><p>Découvrez les expressions essentielles et entraînez-vous à les utiliser.</p></div><div class="classroom-emblem">A1</div></div><div class="lesson-grid lesson-list">${lessons.map(lessonCard).join('')}</div><section class="quiz-panel"><div class="eyebrow">EXERCICE RAPIDE</div><h2>Vérifiez vos connaissances</h2><p>Comment dit-on « Merci » en anglais ?</p><div class="answer-list">${['Please','Thank you','Good morning'].map((v,i)=>`<button class="answer-btn" data-answer="${i}">${v}</button>`).join('')}</div><div id="quiz-feedback" class="quiz-feedback" aria-live="polite"></div></section>`;
}
function libraryPage() {
  return `<section class="page-heading"><div class="eyebrow">VOTRE RESSOURCE PERSONNELLE</div><h1>La bibliothèque</h1><p>Retrouvez vos supports et organisez vos ressources d'apprentissage.</p></section><div class="library-grid"><article class="library-card"><div class="library-icon">▤</div><h3>Mes supports de cours</h3><p>PDF, notes et documents pédagogiques seront centralisés ici.</p><span class="coming-tag">Espace prêt à connecter</span></article><article class="library-card"><div class="library-icon">✎</div><h3>Mes notes</h3><p>Gardez une trace de vos mots, règles et expressions préférés.</p><button class="outline-btn" id="add-note">Créer une note</button></article><article class="library-card"><div class="library-icon">⌕</div><h3>Révisions enregistrées</h3><p>Vos prochaines révisions seront organisées selon votre progression.</p><span class="coming-tag">Bientôt disponible</span></article></div><div class="note-area" id="note-area" hidden><label for="note-text">Votre note</label><textarea id="note-text" placeholder="Écrivez une expression à retenir…"></textarea><button class="primary-btn" id="save-note">Enregistrer la note</button><div id="saved-notes"></div></div>`;
}
function progressPage() {
  const pct = Math.min(100, Math.round(state.completed/10*100));
  return `<section class="page-heading"><div class="eyebrow">VOS EFFORTS COMPTENT</div><h1>Votre progression</h1><p>Visualisez vos habitudes et gardez le cap vers votre objectif.</p></section><div class="progress-overview"><div class="progress-ring" style="--progress:${pct*3.6}deg"><div><b>${pct}%</b><small>OBJECTIF</small></div></div><div><h2>Un pas après l'autre.</h2><p>Vous avez terminé ${state.completed} leçons. Votre objectif de départ est de 10 leçons.</p><button class="primary-btn" data-page="classroom">Continuer mon parcours →</button></div></div><div class="stats-grid"><article class="stat-card"><span class="stat-icon orange">🔥</span><div><small>SÉRIE</small><b>${state.streak} jours</b><span class="stat-note">Jours consécutifs</span></div></article><article class="stat-card"><span class="stat-icon aqua">✓</span><div><small>LEÇONS</small><b>${state.completed}</b><span class="stat-note">Leçons terminées</span></div></article><article class="stat-card"><span class="stat-icon purple">◎</span><div><small>OBJECTIF</small><b>10 leçons</b><span class="stat-note">Premier palier</span></div></article></div>`;
}
function profilePage() {
  return `<section class="page-heading"><div class="eyebrow">VOTRE IDENTITÉ D'APPRENANT</div><h1>Mon profil</h1><p>Personnalisez votre expérience d'apprentissage.</p></section><div class="settings-card"><label for="learner-name">Votre prénom</label><input id="learner-name" value="${escapeAttr(state.name)}" maxlength="40"/><label for="target-language">Langue que je souhaite apprendre</label><select id="target-language">${['Anglais','Français','Espagnol','Allemand','Italien','Portugais','Chinois','Japonais','Arabe','Éwé','Yoruba','Swahili'].map(x=>`<option ${state.target===x?'selected':''}>${x}</option>`).join('')}</select><label for="support-language">Langue d'explication</label><select id="support-language">${['Français','English','Español','Deutsch','Português'].map(x=>`<option ${state.support===x?'selected':''}>${x}</option>`).join('')}</select><button class="primary-btn" id="save-profile">Enregistrer mes préférences</button><p class="muted-small">Cette première version conserve les préférences sur cet appareil. Les comptes personnels seront connectés avec Clerk lors de l'étape d'intégration.</p></div>`;
}
function teacherWorkspace(id) {
  const t = teachers.find(x=>x.id===id) || teachers[0];
  return `<button class="back-link" data-page="teachers">← Retour à l'équipe</button><section class="workspace-hero"><div class="teacher-avatar large ${t.color}">${t.avatar}</div><div><div class="eyebrow">ESPACE PROFESSEUR · ${t.type.toUpperCase()}</div><h1>${t.name}</h1><h3>${t.role}</h3><p>${t.desc}</p></div></section><div class="workspace-grid"><article class="workspace-card"><div class="library-icon">✧</div><h2>Mon accompagnement</h2><p>Un espace dédié pour travailler votre ${t.role.toLowerCase()}.</p><button class="primary-btn" data-page="classroom">${t.task} →</button></article><article class="workspace-card"><div class="library-icon">◷</div><h2>Votre prochaine séance</h2><p>Choisissez une activité de 10 à 15 minutes pour garder votre rythme.</p><button class="outline-btn" data-page="classroom">Voir les activités</button></article></div><div class="notice"><span>✦</span><div><b>Connexion pédagogique en préparation</b><p>Ce bureau est déjà structuré. L'assistant intelligent partagé sera relié côté serveur après la validation de cette première version.</p></div></div>`;
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function escapeAttr(s){return escapeHtml(s).replace(/\n/g,' ');}

function render() {
  const pages = {home:homePage,teachers:teachersPage,classroom:classroomPage,library:libraryPage,progress:progressPage,profile:profilePage};
  const content = state.selectedTeacher ? teacherWorkspace(state.selectedTeacher) : (pages[state.page] || homePage)();
  shell(content);
}

app.addEventListener('click', (e) => {
  const pageBtn=e.target.closest('[data-page]');
  const teacherBtn=e.target.closest('[data-teacher]');
  const answerBtn=e.target.closest('[data-answer]');
  if(pageBtn){state.page=pageBtn.dataset.page;state.selectedTeacher=null;render();return;}
  if(teacherBtn){state.selectedTeacher=teacherBtn.dataset.teacher;render();return;}
  if(answerBtn){
    const feedback=document.querySelector('#quiz-feedback');
    document.querySelectorAll('.answer-btn').forEach(b=>b.classList.remove('correct','incorrect'));
    const correct=answerBtn.dataset.answer==='1';
    answerBtn.classList.add(correct?'correct':'incorrect');
    feedback.textContent=correct?'Bonne réponse ! “Thank you” signifie “Merci”.':'Pas tout à fait. La bonne réponse est “Thank you”.';
    feedback.className='quiz-feedback visible '+(correct?'good':'try-again');
    if(correct){state.completed++;localStorage.setItem('lingua-completed',state.completed);}
    return;
  }
  if(e.target.closest('#add-note')){document.querySelector('#note-area').hidden=false;return;}
  if(e.target.closest('#save-note')){
    const val=document.querySelector('#note-text').value.trim();
    if(val){const notes=JSON.parse(localStorage.getItem('lingua-notes')||'[]');notes.push(val);localStorage.setItem('lingua-notes',JSON.stringify(notes));document.querySelector('#saved-notes').innerHTML='<p class="saved-note">✓ Note enregistrée sur cet appareil.</p>';document.querySelector('#note-text').value='';}
    return;
  }
  if(e.target.closest('#save-profile')){
    state.name=document.querySelector('#learner-name').value.trim()||'Apprenant';
    state.target=document.querySelector('#target-language').value;
    state.support=document.querySelector('#support-language').value;
    localStorage.setItem('lingua-name',state.name);localStorage.setItem('lingua-target',state.target);localStorage.setItem('lingua-support',state.support);
    render();
  }
});
render();