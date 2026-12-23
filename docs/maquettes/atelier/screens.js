// Écrans complémentaires de la maquette. Contenus fictifs.
(() => {
const X = {};
const add = (id, group, name, tab, html) => { X[id] = { group, name, tab, html }; };
const b = (label, to, cls = '') => `<button class="btn ${cls}" data-go="${to}">${label}</button>`;
const top = (label, step = 2, back = 'quit') => `<div class="row between" style="margin-bottom:16px"><button class="iconbtn" data-go="${back}" aria-label="Quitter">✕</button>
<div style="flex:1"><div class="seg" role="img" aria-label="Avancement ${step} sur 4">${[0,1,2,3].map(i => `<i style="height:8px;${i < step ? 'background:var(--accent-text)' : ''}"></i>`).join('')}</div></div><span class="muted small">${label}</span></div>`;
const back = (to, name) => `<button class="backlink" data-go="${to}">‹ ${name}</button>`;
const notice = t => `<p class="notice small">${t}</p>`;
const chip = (t, c) => `<span class="chip" ${c ? `style="--c:var(${c})"><i></i>` : '>'}${t}</span>`;
const fold = (t, body) => `<details><summary>${t}</summary>${body}</details>`;
const crit = list => `<div style="margin:12px 0">${list.map(([n, s]) => `<div class="crit wide"><span>${n}</span><span class="dots">${[1,2,3].map(i => `<i class="${i <= s ? 'on' : ''}"></i>`).join('')}</span><strong>${s}/3</strong></div>`).join('')}</div>`;
const field = (label, hint, area) => `<label class="field"><span>${label}</span>${area ? `<textarea placeholder="${hint}"></textarea>` : `<input placeholder="${hint}">`}</label>`;
const rows = list => `<div class="group">${list.map(([t, sub, to, right]) => `<button class="grow" data-go="${to}"><span><strong>${t}</strong>${sub ? `<small>${sub}</small>` : ''}</span><em>${right || '›'}</em></button>`).join('')}</div>`;
const ring = (v, frac) => `<div class="timer"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="none" stroke="var(--soft)" stroke-width="9"/><circle cx="50" cy="50" r="44" fill="none" stroke="var(--accent-text)" stroke-width="9" stroke-linecap="round" stroke-dasharray="276.5" stroke-dashoffset="${276.5 * (1 - frac)}"/></svg><b>${v}</b></div>`;
const mic = (to, label) => `<button class="mic" data-go="${to}" aria-label="${label}">${I.mic}</button>`;

/* ---------- Démarrage ---------- */
add('privacy', 'Démarrage', 'Avertissement de confidentialité', null, () => `<h1>Avant de commencer</h1>
<p>Talk garde tes réponses, tes mesures et ta progression sur cet appareil.</p>
<p>Pour transcrire et évaluer, certaines fonctions envoient ce que tu dis ou écris à des services externes : l'audio part vers Cloudflare pour être transcrit, et Talk ne le conserve pas ; tes réponses partent vers Anthropic (Claude) pour être évaluées.</p>
${notice("N'y mets jamais de donnée confidentielle, de ton employeur ou de ses clients, ni le nom réel d'une personne ou d'une entreprise.")}
<div class="foot">${b("J'ai compris", 'today')}</div>`);

/* ---------- Aujourd'hui ---------- */
const hero = (title, sub, body, cta) => `<section class="card hero"><h2 style="font-size:24px">${title}</h2><p style="margin:0">${sub}</p>${body}${cta}</section>`;
const tl = done => `<ol class="tl">${steps.map((x, i) => `<li><b>${i < done ? '✓' : i + 1}</b><span style="${i < done ? 'opacity:.75' : ''}">${x[0]}<br><small style="font-weight:400">${i === 2 && done === 2 ? '1 sur 4 drills' : x[1]}</small></span></li>`).join('')}</ol>`;
add('resume', "Aujourd'hui", 'Session à reprendre', 'today', () => `<h1>Tu y es presque</h1><p class="muted">Il te reste environ 5 minutes.</p>${days()}
${hero('Session du jour', '2 étapes sur 4 faites', tl(2), b('Reprendre la session', 'drill'))}`);
add('closing', "Aujourd'hui", 'Clôture de session', null, () => `${top('4 sur 4', 4)}<div class="celebrate pop">${I.check}</div>
<h1 style="text-align:center">Session terminée</h1><p class="muted" style="text-align:center">6 cartes révisées, 1 prise de parole, 4 drills éclairs</p>
<div class="stack"><div class="tip"><strong class="small" style="color:var(--accent-text)">Point fort</strong><p style="margin:4px 0 0;font-size:19px;font-weight:700">Ton (repartie)</p></div>
<div class="card"><strong class="small muted">Point à travailler</strong><p style="margin:4px 0 6px;font-size:19px;font-weight:700">Effet (repartie)</p><p class="small" style="margin:0">Termine par une question précise : l'autre doit te répondre sur les faits.</p></div></div>
<div class="stack foot">${b('Terminer', 'x:done')}${b('Continuer dans le parcours', 'path', 'ghost')}</div>`);
add('done', "Aujourd'hui", 'Session faite', 'today', () => `<h1>C'est fait pour aujourd'hui</h1><p class="muted">4 jours d'affilée. Reviens demain.</p>${days()}
${rows([['Résumé de la session', 'Point fort : ton', 'x:closing'], ['Continuer dans le parcours', 'Drills, joute, carnet, révisions', 'path']])}`);
add('levelup', "Aujourd'hui", 'Niveau ouvert', 'today', () => `<div class="card pop" style="text-align:center;margin-bottom:16px;border:2px solid var(--cr)"><div class="celebrate" style="background:var(--cr)">${I.bolt}</div><h2>Niveau 2 de repartie ouvert</h2><p class="small">Pression : registre pro diplomatique, 15 secondes par réponse, de nouvelles techniques et la joute dans la session.</p>${b('Compris', 'today')}</div>
<p class="muted small" style="text-align:center">L'annonce attend ton retour sur l'accueil, elle ne coupe plus un exercice.</p>`);
add('offline', "Aujourd'hui", 'Hors-ligne', 'today', () => `<div class="banner">Hors-ligne</div><h1>Salut !</h1><p class="muted">Seules les révisions se font. Le reste t'attend au retour du réseau.</p>
${hero('Révisions', '6 cartes dues, environ 2 minutes', '', b('Commencer', 'x:steps'))}`);

/* ---------- Échauffement ---------- */
add('notion', 'Échauffement', 'Nouvelle notion', null, () => `${top('Échauffement', 0)}${chip('Nouveau cadre', '--cs')}<h1 style="margin-top:10px">PREP</h1>
<p>Donne ton avis en quatre temps.</p>
<ol class="frame">${[['Point','Ta position, en une phrase.'],['Raison','Pourquoi tu penses cela.'],['Exemple','Un fait ou une anecdote concrète.'],['Point','Reprends ta position.']].map(([t,d], i) => `<li><b>${i + 1}</b><span><strong>${t}</strong><br><span class="small muted">${d}</span></span></li>`).join('')}</ol>
${fold('Exemple annoté', '<p class="small">« Oui, passons à 30 minutes. Une réunion courte oblige à préparer. La semaine dernière, vingt minutes ont concerné deux personnes. Essayons un mois. »</p>')}
${fold('À éviter', '<p class="small">« Alors, c’est compliqué, parce qu’il y a des avantages, enfin… »</p>')}
<div class="sticky">${b('Passer à la carte', 'x:steps')}</div>`);
add('steps', 'Échauffement', 'Carte : étapes du cadre', null, () => `${top('1 sur 6', 0)}<h1 style="font-size:23px">Quelles sont les étapes du cadre PREP, dans l'ordre ?</h1>
${[1,2,3,4].map(n => `<label class="field"><span class="small">Étape ${n}</span><input></label>`).join('')}<div class="foot">${b('Valider', 'x:qcm')}</div>`);
add('qcm', 'Échauffement', 'Carte : choix et correction', null, () => `${top('2 sur 6', 1)}${chip('Pro assertif', '--cr')}
<div class="bubble" style="margin:12px 0;font-size:18px"><span class="small muted">On dit</span><br>« Ton planning ne tient pas. »</div>
<p class="small muted">Réponse : « Sur quelle étape en particulier ? »</p>
<p><strong>Quelle technique est employée dans cette réponse ?</strong></p>
<div class="stack"><button class="opt bad" data-go="soon">✕ Reformuler</button><button class="opt good" data-go="soon">✓ Demander une précision</button><button class="opt" data-go="soon">Silence assumé</button></div>
<p role="status" style="margin-top:12px">Non : c'était « Demander une précision ».</p>${b('Suivant', 'x:word')}`);
add('word', 'Échauffement', 'Carte : définition vers mot', null, () => `${top('3 sur 6', 1)}${chip('Nouveau mot', '--cv')}
<h1 style="font-size:23px;margin-top:12px">Mettre en place une règle ou une pratique durable.</h1><p class="muted">verbe, commence par « i »</p>
${field('Ton mot', '', false)}<div class="foot">${b('Valider', 'x:explain')}</div>`);
add('explain', 'Échauffement', 'Carte : expliquer un mot', null, () => `${top('4 sur 6', 2)}<h1 style="font-size:23px">Explique ce mot avec tes propres mots.</h1><p class="quote">objecter</p>
${field('Ton explication', 'Elle n’est ni envoyée ni conservée.', true)}
<div class="tip" style="margin:12px 0"><strong class="small">Définition</strong><p style="margin:4px 0 0">Opposer un argument à ce qui vient d'être dit.</p></div>
<p><strong>Ta réponse était-elle juste ?</strong></p><div class="two">${b('✕ Raté', 'x:talkready', 'sec')}${b('✓ Réussi', 'x:talkready')}</div>`);

/* ---------- Production ---------- */
add('talkready', 'Production', 'Prise de parole : avant', null, () => `${top('Production', 1)}${chip('Cadre imposé : PREP', '--cs')}<h1 style="font-size:24px;margin-top:12px">Prêt ?</h1>
<p>Objectif : structurer ta réponse avec PREP, en 60 secondes à l'oral.</p><p class="muted small">60 secondes visées, arrêt à 90 secondes.</p>
<div class="hidden-line" style="margin:18px 0">Le sujet s'affiche quand le chrono démarre.</div>${b('Lancer la prise de parole', 'x:talkrun')}<button class="btn ghost" data-go="soon">Répondre : à l'oral (changer)</button>`);
add('talkrun', 'Production', 'Prise de parole : en cours', null, () => `${top('Production', 1)}${ring('23', .38)}<p class="quote" style="font-size:24px;text-align:center">Faut-il fixer une journée sans réunion ?</p>
<div class="frame-line">${['Point','Raison','Exemple','Point'].map(t => `<span>${t}</span>`).join('')}</div>${mic('x:transcript', 'J’ai fini')}<p class="muted small" style="text-align:center">Temps visé atteint : conclus.</p>`);
add('transcript', 'Production', 'Transcription à corriger', null, () => `${top('Production', 1)}<h1 style="font-size:23px">Ta transcription</h1><p class="muted small">Corrige-la si besoin avant l'évaluation.</p>
<label class="field"><span class="small">Transcription</span><textarea style="min-height:200px">Oui, je pense qu'il en faut une. On a besoin de temps pour avancer. Jeudi dernier, j'ai eu cinq réunions et rien de fini. Donc gardons le vendredi.</textarea></label>
<div class="stack foot">${b('Valider la réponse', 'x:talkfb')}${b('Réessayer la transcription', 'soon', 'ghost')}</div>`);
add('talkfb', 'Production', 'Prise de parole : feedback', null, () => `${top('Production', 2)}<div class="tip"><strong class="small" style="color:var(--accent-text)">Piste d'amélioration</strong><p style="font-size:19px;font-weight:700;margin:6px 0 0">Chiffre ton exemple : cinq réunions, combien d'heures ?</p></div>
<p class="small muted" style="margin:12px 0 0">58 s pour 60 s visées · 142 mots par minute · délai 1,8 s</p>${crit([['Respect du cadre',3],['Clarté du message',3],['Qualité des appuis',2],['Concision',2],['Enchaînements',1]])}
${fold('Ta réponse selon PREP', `<dl class="cut">${[['Point','Oui, je pense qu’il en faut une.'],['Raison','On a besoin de temps pour avancer.'],['Exemple','Jeudi dernier, cinq réunions.'],['Point','Donc gardons le vendredi.']].map(([t,v]) => `<dt>${t}</dt><dd>${v}</dd>`).join('')}</dl>`)}
${fold('Version restructurée', '<p class="small">« Oui, il en faut une, car avancer demande du temps d’un seul bloc… »</p>')}
<p class="small" style="margin-top:12px">Cadre PREP suivi. Deux jours différents le rendent acquis.</p><div class="foot">${b('Continuer', 'x:prod')}</div>`);
add('prod', 'Production', 'Production libre', null, () => `${top('Production', 2)}${chip('Vocabulaire', '--cv')}<h1 style="font-size:23px;margin-top:12px">Emploie « instaurer » dans une phrase naturelle.</h1><p class="muted">Registre : professionnel.</p>
${field('Ta phrase', '', true)}<button class="btn sec" data-go="soon" style="margin:8px 0">Dicter</button>${b('Faire évaluer', 'x:prodfb')}${notice('Ni donnée confidentielle ni nom réel : ce texte part vers un service externe.')}`);
add('prodfb', 'Production', 'Production : feedback', null, () => `${top('Production', 3)}<div class="tip"><strong style="font-size:19px">✓ Emploi validé</strong><p class="small" style="margin:6px 0 0">Deux emplois validés à des jours différents le font passer à « acquis ».</p></div>
<p style="margin-top:14px">« Nous allons instaurer un point de dix minutes le lundi. »</p>${crit([['Exactitude',3],['Naturel',2],['Registre',3]])}
${fold('Un emploi plus naturel', '<p class="small">« Instaurons un point court chaque lundi. »</p>')}<div class="stack foot">${b('Continuer', 'drill')}${b('Autre production', 'x:prod', 'ghost')}</div>`);

/* ---------- Repartie ---------- */
add('dtrans', 'Repartie', 'Drill : transcription à corriger', null, () => `${top('2 sur 4')}<h1 style="font-size:23px">C'est bien ce que tu as dit ?</h1>
<label class="field"><span class="small">Transcription (corrige-la si besoin)</span><textarea>Si je comprends bien, c'est la date qui t'inquiète.</textarea></label><div class="foot">${b('Valider la réponse', 'x:selfdemo')}</div>`);
add('dwrite', 'Repartie', 'Drill écrit, clavier ouvert', null, () => `<div class="row between" style="margin-bottom:8px"><button class="iconbtn" data-go="quit" aria-label="Quitter">✕</button><strong style="font-size:26px;color:var(--accent-text)">14 s</strong></div>
<div class="bar" style="margin-bottom:12px"><i style="width:70%"></i></div><div class="bubble" style="font-size:18px;padding:12px 16px">« Franchement, ton planning, personne n'y croit. »</div>
<textarea aria-label="Ta réponse" placeholder="Ta réponse" style="margin:10px 0 8px;min-height:72px"></textarea>${b('Valider', 'x:selfdemo')}<div class="kbd" aria-hidden="true">clavier iPhone</div>`);
add('selfdemo', 'Repartie', 'Auto-évaluation', null, () => `${top('2 sur 4')}<h1 style="font-size:24px">Et toi, tu en penses quoi ?</h1><p class="muted small">Facultatif. Note-toi avant de voir l'évaluation.</p>
${['Pertinence','Ton','Concision','Effet'].map(c => `<div class="rate"><strong class="small">${c}</strong><div class="opts" role="group" aria-label="${c}">${[0,1,2,3].map(n => `<button data-go="press" aria-pressed="false">${n}</button>`).join('')}</div></div>`).join('')}
<div class="stack foot">${b("Voir l'évaluation", 'x:fbdemo')}${b('Passer', 'x:fbdemo', 'ghost')}</div>`);
add('fbdemo', 'Repartie', 'Drill : feedback', null, () => feedback());
add('joute', 'Repartie', 'Joute : présentation', null, () => `${back('path', 'Repartie')}${chip('Pro assertif', '--cr')}<h1 style="margin-top:12px">Le prospect qui compare</h1>
<p>Responsable informatique d'une entreprise fictive, qui met ton produit en balance avec celui d'un concurrent.</p><p class="muted">4 répliques chronométrées, puis un debrief. Une joute quittée avant la fin ne compte pas.</p>
<div class="foot">${b('Lancer la joute', 'x:turn')}<button class="btn ghost" data-go="soon">Répondre : à l'oral (changer)</button></div>`);
add('turn', 'Repartie', 'Joute : un tour', null, () => `${top('Tour 2 sur 4', 2)}<div class="chat"><p class="them">Votre concurrent me propose la même chose, moins cher.</p><p class="me">Qu'est-ce que vous comparez exactement ?</p><p class="them">Le prix. Et le délai de mise en route.</p></div>
<div class="row between" style="margin:14px 0 6px"><span class="small muted">À toi</span><strong style="color:var(--accent-text)">12 s</strong></div><div class="bar"><i style="width:60%"></i></div><div style="margin-top:20px">${mic('x:debrief', 'J’ai fini')}</div>`);
add('debrief', 'Repartie', 'Joute : debrief', null, () => `${top('Debrief', 4)}<div class="tip"><strong class="small" style="color:var(--accent-text)">La piste</strong><p style="font-size:19px;font-weight:700;margin:6px 0 0">Fais préciser le besoin avant de parler du prix.</p></div>
<div style="margin-top:12px">${[['Tour 1', '2,5'], ['Tour 2', '1,8'], ['Tour 3', '2,3'], ['Tour 4', '2,0']].map(([t, s]) => fold(`<span>${t} <span class="muted small">moyenne ${s}/3</span></span>`, crit([['Pertinence',2],['Ton',3],['Concision',2],['Effet',1]]) + (t === 'Tour 2' ? '<div class="tip"><strong class="small">Une meilleure version</strong><p class="small">« Au-delà du prix, quel délai vous faut-il ? »</p></div>' : ''))).join('')}</div>
<div class="stack foot">${b('Terminer', 'path')}${b('Nouvelle joute', 'x:joute', 'ghost')}</div>`);

/* ---------- Carnet ---------- */
add('notebook', 'Carnet', 'Liste des situations', 'path', () => `${back('path', 'Repartie')}<h1>Carnet de l'esprit de l'escalier</h1><p class="muted">Une réplique à laquelle tu as mal répondu ? Note-la : elle devient trois drills.</p>
${rows([['« Tu as encore oublié ? »', 'Point d’équipe · 3 drills · prioritaire', 'x:nbcheck'], ['« C’est pas un peu long ? »', 'Repas de famille · 3 drills', 'x:nbcheck']])}<div class="foot">${b('Noter une situation', 'x:nbwrite')}</div>`);
add('nbwrite', 'Carnet', 'Noter une situation', null, () => `${back('x:notebook', 'Carnet')}<h1>Noter une situation</h1>${notice("Ce que tu écris part vers des services externes pour être anonymisé. N'écris ni nom réel, ni nom d'entreprise, ni information confidentielle.")}
${field('Le contexte (lieu, relation, enjeu)', '', true)}${field("La phrase de l'autre", '', false)}${field('Ce que tu as répondu (facultatif)', '', false)}${field('Ce que tu aurais voulu répondre (facultatif)', '', false)}
<p class="small" style="margin:14px 0 6px"><strong>Registre</strong></p><div class="wrap">${['Pro assertif','Pro diplomatique','Informel','Humour'].map((r,i) => `<button class="pill" data-go="press" aria-pressed="${!i}">${r}</button>`).join('')}</div><div class="foot">${b('Anonymiser', 'x:nbcheck')}</div>`);
add('nbcheck', 'Carnet', 'Vérifier la version anonymisée', null, () => `${back('x:notebook', 'Carnet')}<h1>Vérifie la version anonymisée</h1><p class="muted small">Corrige ce qui permet encore de reconnaître quelqu'un. Seule cette version sera enregistrée.</p>
<label class="field"><span class="small">Contexte</span><textarea>Point d'équipe avec un collègue, sur le suivi d'un dossier.</textarea></label><label class="field"><span class="small">La phrase de l'autre</span><input value="Tu as encore oublié de prévenir ?"></label>
<div class="stack foot">${b('Valider et créer les drills', 'x:notebook')}<button class="btn ghost" data-go="soon">Supprimer</button></div>`);

/* ---------- Test de départ ---------- */
add('testintro', 'Test et bilans', 'Présentation', null, () => `${back('today', "Aujourd'hui")}<h1>Test de départ</h1><p>15 à 20 minutes pour mesurer d'où tu pars : repartie, prise de parole, vocabulaire et figures.</p>${notice('Aucun feedback pendant le test : les résultats arrivent à la fin. Tu peux t’arrêter et reprendre plus tard.')}
<p><strong>Répondre aux drills et aux prises de parole</strong></p><div class="two"><button class="pill" data-go="press" aria-pressed="true">À l'oral</button><button class="pill" data-go="press" aria-pressed="false">À l'écrit</button></div><p class="small muted">Le mode choisi vaut pour tout le test.</p><div class="foot">${b('Commencer', 'x:testword')}</div>`);
const testTop = n => `<div class="row between" style="margin-bottom:16px"><button class="iconbtn" data-go="quit" aria-label="Quitter">✕</button><div class="bar" style="flex:1"><i style="width:${n / 27 * 100}%"></i></div><span class="muted small">${n} sur 27</span></div>`;
add('testword', 'Test et bilans', 'Phrase à préciser', null, () => `${testTop(8)}<h1 style="font-size:23px">Phrase à préciser</h1><p class="small muted">Remplace le mot entre crochets par un mot plus précis, à la forme du dictionnaire.</p><p class="quote" style="font-size:22px">Nous allons [mettre] une nouvelle règle.</p><p class="small muted">Nature du mot attendu : verbe</p>${field('Ton mot', '', false)}<div class="stack foot">${b('Valider', 'x:testfig')}${b('Je ne sais pas', 'x:testfig', 'ghost')}</div>`);
add('testfig', 'Test et bilans', 'Figure à reconnaître', null, () => `${testTop(18)}<h1 style="font-size:23px">Figure à reconnaître</h1><p class="quote" style="font-size:22px">« Ce dossier est une montagne. »</p><p>Quelle figure de style reconnais-tu ?</p><div class="two">${['Métaphore','Litote','Anaphore','Hyperbole','Chiasme','Euphémisme'].map(f => `<button class="opt" data-go="x:testres">${f}</button>`).join('')}</div><button class="btn ghost" data-go="x:testres">Je ne sais pas</button>`);
add('testres', 'Test et bilans', 'Résultats', 'today', () => `<h1>Résultats</h1><div class="tiles">${[['Repartie','2,1/3'],['Structure','1,8/3'],['Délai médian','3,4 s'],['Débit','138'],['Phrases','6 sur 10'],['Figures','7 sur 10']].map(([t,v]) => `<div class="tile"><span class="small muted">${t}</span><span class="big" style="font-size:30px">${v}</span></div>`).join('')}</div>
${fold('Détail des réponses', '<p class="small"><strong>Phrase 1</strong> · Juste<br>Ta réponse : instaurer</p><p class="small"><strong>Extrait 1</strong> · Faux<br>Figure attendue : métaphore</p>')}<div class="foot">${b("Retour à l'accueil", 'today')}</div>`);

/* ---------- Progression ---------- */
const METRICS = [['Pertinence', [1.4,1.6,1.5,1.9,2.0,2.2], 3, v => v.toFixed(1).replace('.', ',') + '/3'], ['Effet', [1.0,1.1,1.3,1.2,1.6,1.8], 3, v => v.toFixed(1).replace('.', ',') + '/3'], ['Délai', [5.2,4.9,4.1,3.8,3.2,2.9], 6, v => v.toFixed(1).replace('.', ',') + ' s'], ['Débit', [118,121,127,126,134,138], 160, v => v + ' mots/min'], ['Structure', [1.2,1.5,1.4,1.8,2.0,2.1], 3, v => v.toFixed(1).replace('.', ',') + '/3']];
const WEEKS = ['16/11','23/11','30/11','07/12','14/12','21/12'];
let metric = 0, point = 5;
const chart = () => { const [n, v, max, f] = METRICS[metric]; const x = i => 34 + i * 56, y = d => 130 - d / max * 110;
  return `<div class="card"><div class="small muted">${n} · semaine du ${WEEKS[point]}</div><div class="big" style="font-size:34px;margin:2px 0 8px">${f(v[point])}</div>
<svg viewBox="0 0 326 156" style="width:100%" role="img" aria-label="${n} sur six semaines, de ${f(v[0])} à ${f(v[5])}">
${[0, .5, 1].map(k => `<line x1="24" x2="322" y1="${y(k * max)}" y2="${y(k * max)}" stroke="var(--line)"/><text x="0" y="${y(k * max) + 4}" font-size="10" fill="var(--muted)">${Math.round(k * max * 10) / 10}</text>`).join('')}
<polyline fill="none" stroke="var(--accent-text)" stroke-width="2" stroke-linejoin="round" points="${v.map((d, i) => x(i) + ',' + y(d)).join(' ')}"/>
${v.map((d, i) => `<circle cx="${x(i)}" cy="${y(d)}" r="${i === point ? 6 : 4}" fill="var(--accent-text)" stroke="var(--card)" stroke-width="2"/><rect data-go="pt" data-v="${i}" x="${x(i) - 28}" y="0" width="56" height="140" fill="transparent"/>`).join('')}
${WEEKS.map((w, i) => i % 2 === 1 ? `<text x="${x(i)}" y="150" font-size="10" text-anchor="middle" fill="var(--muted)">${w}</text>` : '').join('')}</svg>
<p class="small muted" style="margin:6px 0 0">Touche un point pour lire sa valeur.</p></div>`; };
const segTabs = (on) => `<div class="two" style="margin:8px 0 14px">${[['Courbes','x:prog'],['Historique','x:history']].map(([t,to],i) => `<button class="pill" data-go="${to}" aria-pressed="${i === on}">${t}</button>`).join('')}</div>`;
add('prog', 'Progression', 'Courbes', 'prog', () => `<h1>Progression</h1>${segTabs(0)}
<div class="tiles" style="margin-bottom:12px"><div class="tile"><span class="small muted">Série</span><span class="big">3 j</span></div><button class="tile" data-go="x:level" style="text-align:left"><span class="small muted">Repartie ›</span><span class="big">Niv. 1</span></button></div>
<div class="cats">${METRICS.map((m, i) => `<button class="pill" data-go="metric" data-v="${i}" aria-pressed="${i === metric}">${m[0]}</button>`).join('')}</div>${chart()}
${fold('Valeurs par semaine', `<table>${WEEKS.map((w,i) => `<tr><th>Semaine du ${w}</th><td>${METRICS[metric][3](METRICS[metric][1][i])}</td></tr>`).join('')}</table>`)}
${fold('Vocabulaire et mémoire', '<p class="small">8 mots et figures acquis en production. Réussite en révision : 82 %.</p>')}${fold('Auto-évaluation', '<p class="small">Écart avec Claude : 0,6 point en moyenne.</p>')}${fold('Comparaison des tests', '<p class="small">Tes tests évalués apparaîtront ici.</p>')}`);
add('level', 'Progression', 'Niveau et condition de passage', 'prog', () => `${back('x:prog', 'Progression')}<h1>Repartie : niveau 1</h1><p>Fondations : 5 techniques de base, registre pro assertif, 20 secondes par réponse.</p><h2>Pour ouvrir le niveau 2</h2>
<div class="stack"><div class="card"><div class="row between"><span>Techniques de base acquises</span><strong>5 sur 5</strong></div><div class="bar" style="margin-top:8px"><i style="width:100%"></i></div></div><div class="card"><div class="row between"><span>Moyenne d'au moins 2 sur les 10 derniers drills</span><strong>9 sur 10</strong></div><div class="bar" style="margin-top:8px"><i style="width:90%"></i></div></div></div>`);
add('history', 'Progression', 'Historique', 'prog', () => `<h1>Progression</h1>${segTabs(1)}<div class="level">Aujourd'hui</div>
${rows([['« Franchement, ton planning… »','Drill éclair · 08:12','x:attempt','2,4/3'.replace('2,4','2,2')],['Faut-il une journée sans réunion ?','Prise de parole · 08:08','x:attempt','2,2/3']])}<div class="level">Hier</div>
${rows([['Le prospect qui compare','Joute · 4 tours','x:attempt','2,1/3'],['« instaurer »','Production libre','x:attempt','Validé'],['« Tu peux faire plus court ? »','Drill éclair · non évalué','x:attempt','Évaluer']])}`);
add('attempt', 'Progression', 'Détail d’une réponse', 'prog', () => `${back('x:history', 'Historique')}<h1 style="font-size:23px">Drill éclair</h1><div class="bubble" style="font-size:18px">« Franchement, ton planning, personne n'y croit. »</div><p style="margin-top:12px"><span class="muted small">Ta réponse, après 2,1 s</span><br>« Si je comprends bien, c'est la date qui t'inquiète. »</p>${crit([['Rapidité',3],['Pertinence',2],['Ton',3],['Concision',2],['Effet',1]])}${fold('Réponses modèles', '<p class="small">« Quelle étape te paraît trop courte ? »</p>')}<button class="btn ghost" data-go="press" aria-pressed="false">Injuste</button>`);

/* ---------- Réglages ---------- */
add('settings', 'Réglages', 'Réglages', 'set', () => `<h1>Réglages</h1><div class="level">Session</div><div class="group"><div class="grow static"><span><strong>Durée</strong><small>Dès la prochaine session créée</small></span><span class="row"><button class="pill" data-go="press" aria-pressed="true">10 min</button><button class="pill" data-go="press" aria-pressed="false">15</button></span></div>
<div class="grow static"><span><strong>Voix de l'adversaire</strong><small>Lire les répliques en joute</small></span><button class="switch" role="switch" aria-checked="true" data-go="switch" aria-label="Voix de l'adversaire"></button></div></div>
<div class="level">Rappel et micro</div>${rows([['Rappel quotidien','Chaque jour à 8 h 30','x:reminder'],['Test du micro','Dis une phrase, lis sa transcription','x:mictest']])}
<div class="level">Mes données</div><p class="small muted">Tes données restent sur cet appareil.</p>${rows([['Exporter mes données','Le fichier contient tes réponses en clair','soon'],['Exporter les évaluations contestées','','soon'],['Importer un fichier','','soon']])}<div class="group" style="margin-top:12px"><button class="grow danger" data-go="x:erase"><span><strong>Tout effacer</strong></span><em>›</em></button></div>`);
add('reminder', 'Réglages', 'Rappel quotidien', 'set', () => `${back('x:settings', 'Réglages')}<h1>Rappel quotidien</h1><p>Une notification chaque jour à l'heure choisie pour lancer ta session.</p><label class="field"><span>Heure du rappel</span><input type="time" value="08:30"></label><div class="stack foot">${b('Activer le rappel', 'soon')}${b('Tester dans 1 minute', 'soon', 'sec')}</div>`);
add('mictest', 'Réglages', 'Test du micro', 'set', () => `${back('x:settings', 'Réglages')}<h1>Test du micro</h1><p>Dis une phrase : elle revient transcrite.</p>${notice("L'audio part vers Cloudflare pour être transcrit ; Talk ne le conserve pas. N'y mets ni donnée confidentielle ni nom réel.")}<div style="margin-top:20px">${mic('soon', 'Démarrer l’enregistrement')}</div><p class="muted small" style="text-align:center">Touche pour enregistrer.</p>`);
add('erase', 'Réglages', 'Confirmation d’effacement', 'set', () => `${back('x:settings', 'Réglages')}<h1>Tout effacer ?</h1><p>Effacer toutes les données de cet appareil et couper le rappel ? C'est définitif : sans export, rien ne pourra être récupéré.</p><div class="stack foot">${b('Exporter mes données', 'soon')}<button class="btn dangerbtn" data-go="soon">Effacer définitivement</button>${b('Annuler', 'x:settings', 'ghost')}</div>`);

/* ---------- États ---------- */
const state = (id, name, icon, title, text, cta, to) => add(id, 'États', name, null, () => `${top('2 sur 4')}<div class="empty"><div class="celebrate" style="background:var(--soft);color:var(--ink)">${icon()}</div><h1 style="font-size:23px">${title}</h1><p class="muted">${text}</p></div><div class="foot">${b(cta, to)}</div>`);
add('loading', 'États', 'Évaluation en cours', null, () => `${top('2 sur 4')}<p role="status"><strong>Évaluation en cours…</strong></p>${[70,100,90,55,80].map(w => `<div class="skel" style="width:${w}%"></div>`).join('')}`);
state('failed', 'Évaluation échouée', () => I.bolt, "L'évaluation a échoué", "Ta réponse est gardée sur l'appareil.", 'Réessayer', 'x:loading');
state('nonet', 'Exercice sans réseau', () => I.mic, 'Pas de réseau', "L'évaluation demande une connexion réseau. Ta réponse est gardée sur l'appareil.", 'Continuer', 'today');
state('quota', 'Quota atteint', () => I.lock, 'Quota du jour atteint', 'Il se renouvelle demain. Ta réponse est gardée.', 'Continuer', 'today');
state('micdenied', 'Micro refusé', () => I.mic, 'Accès au micro refusé', 'Autorise-le dans les réglages du navigateur, ou réponds à l’écrit.', 'Répondre à l’écrit', 'x:dwrite');
state('noreview', 'Rien à réviser', () => I.check, "Rien à réviser aujourd'hui", 'Reviens demain.', 'Retour', 'today');

window.SCREENS = X;
window.pressMetric = i => { metric = i; };
window.pressPoint = i => { point = i; };
})();
