{
const $ = s => document.querySelector(s), esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`);
const eur = n => n.toLocaleString('el-GR', { style: 'currency', currency: 'EUR' });
const DAY = 864e5, now = () => new Date(Date.now() + (S.shift || 0) * DAY), key = d => `${d.getFullYear()}-${d.getMonth()}`;
const dstr = d => new Date(d).toLocaleDateString('el-GR', { weekday: 'long', day: 'numeric', month: 'long' });
const MON = ['Ιανουαρίου', 'Φεβρουαρίου', 'Μαρτίου', 'Απριλίου', 'Μαΐου', 'Ιουνίου', 'Ιουλίου', 'Αυγούστου', 'Σεπτεμβρίου', 'Οκτωβρίου', 'Νοεμβρίου', 'Δεκεμβρίου'];
// Greek greeting form: Χρήστος -> Χρήστο, Αλέξανδρος -> Αλέξανδρε, Γιάννης -> Γιάννη
const call = n => /[αάηήιί]ς$/i.test(n) ? n.slice(0, -1) : /[οό]ς$/i.test(n) ? ((n.match(/[αεηιουωάέήίόύώϊϋΐΰ]+/gi) || []).length < 3 || /[κλ][οό]ς$/i.test(n) ? n.slice(0, -1) : n.slice(0, -2) + 'ε') : n;
const miss = n => n === 1 ? 'Σου λείπει 1 πόντος' : `Σου λείπουν ${n} πόντοι`;
const pts = n => n === 1 ? '1 πόντο' : `${n} πόντους`;

// ---- What the shop offers. Change names, prices and points here. ----
const FLOWERS = {
  peony: { n: 'Παιώνια', many: 'παιώνιες', p: 4.5, s: 'Στην Κίνα τη λένε «βασιλιά των λουλουδιών». Ανθίζει την άνοιξη και το μπουμπούκι της ανοίγει σιγά σιγά στο βάζο.', w: 'Άλλαζε το νερό κάθε 2 μέρες.' },
  rose: { n: 'Τριαντάφυλλο', many: 'τριαντάφυλλα', p: 3, s: 'Οι άνθρωποι το καλλιεργούν εδώ και χιλιάδες χρόνια. Το κόκκινο είναι το πιο γνωστό σύμβολο της αγάπης.', w: 'Κόβε λίγο τον μίσχο λοξά κάθε 2 μέρες.' },
  tulip: { n: 'Τουλίπα', many: 'τουλίπες', p: 2, s: 'Συνεχίζει να μεγαλώνει και μέσα στο βάζο, και γέρνει προς το φως.', w: 'Θέλει λίγο και δροσερό νερό.' },
  daisy: { n: 'Μαργαρίτα', many: 'μαργαρίτες', p: 1.5, s: 'Κάθε μαργαρίτα είναι πολλά μικρά λουλούδια μαζί: το κίτρινο κέντρο της έχει εκατοντάδες.', w: 'Βγάλε τα φύλλα που ακουμπάνε στο νερό.' },
  lily: { n: 'Κρίνος', many: 'κρίνα', p: 4, s: 'Στην παράδοσή μας συνδέεται με την Παναγία και τον Ευαγγελισμό.', w: 'Κράτα τον μακριά από γάτες, γιατί είναι τοξικός για αυτές.' },
  lavender: { n: 'Λεβάντα', p: 1.5, s: 'Κρατά το άρωμά της και αφού ξεραθεί.', w: 'Μπορείς να την ξεράνεις κρεμώντας την ανάποδα.' },
  euca: { n: 'Ευκάλυπτος', p: 1.5, s: 'Τα ασημένια φύλλα του δίνουν όγκο στο μπουκέτο.', w: 'Αντέχει περισσότερο από τα περισσότερα λουλούδια στο βάζο.' },
  gyps: { n: 'Γυψοφίλη', p: 2, s: 'Μικρά λευκά ανθάκια σαν σύννεφο, που γεμίζουν τα κενά.', w: 'Θέλει καθαρό νερό κάθε 2-3 μέρες.' }
};
const FAV = ['peony', 'rose', 'tulip', 'daisy', 'lily'], WRAP = 3, MAX = 25;
const IDEAS = { 'Ρομαντικό': [{ peony: 4, rose: 3, gyps: 2, euca: 3 }, 'roz'], 'Ηλιόλουστο': [{ tulip: 6, daisy: 5, euca: 3 }, 'kraft'], 'Λευκό': [{ lily: 4, daisy: 4, gyps: 3, euca: 2 }, 'olive'], 'Μεσογειακό': [{ daisy: 5, rose: 2, lavender: 5 }, 'krem'] };
const ENTRIES = [{ id: 'a', t: 'Πρωινό στο νησί', by: 'Δανάη', v: 41, s: { daisy: 6, lavender: 5, lily: 2 }, p: 'krem' }, { id: 'b', t: 'Για τη γιαγιά', by: 'Νίκος', v: 37, s: { peony: 5, rose: 4, gyps: 3 }, p: 'roz' }, { id: 'c', t: 'Καλοκαίρι', by: 'Ιωάννα', v: 29, s: { tulip: 7, daisy: 4, euca: 3 }, p: 'kraft' }, { id: 'd', t: 'Ησυχία', by: 'Πέτρος', v: 22, s: { lily: 4, euca: 5, gyps: 2 }, p: 'olive' }];
const WINNER = { t: 'Κόκκινη κλωστή', by: 'Ελένης', s: { rose: 8, euca: 3, gyps: 2 }, p: 'kraft' }, SHOP = [{ lily: 3, peony: 3, euca: 4 }, 'olive'];
const GIFTS = [{ id: 'coffee', c: 20, t: 'Ένας καφές', d: 'Στο φυτώριο, ανάμεσα στα λουλούδια.' }, { id: 'lesson', c: 100, t: 'Ένα εργαστήριο', d: 'Κηπουρική ή ζωγραφική λουλουδιών.' }, { id: 'bouquet', c: 150, t: 'Μικρό μπουκέτο του μήνα', d: 'Η μικρή εκδοχή του μπουκέτου που φτιάχνει το κατάστημα.' }];
const PLANTS = { orchid: { n: 'Ορχιδέα', every: 7, c: 'Πολύ φως, αλλά όχι ήλιο κατευθείαν. Νερό περίπου μία φορά την εβδομάδα, και να στραγγίζει καλά.' }, monstera: { n: 'Μονστέρα', every: 9, c: 'Φωτεινό σημείο χωρίς δυνατό ήλιο. Νερό όταν στεγνώσει το πάνω χώμα.' }, pothos: { n: 'Πόθος', every: 8, c: 'Αντέχει και σε λιγότερο φως. Νερό όταν στεγνώσει το πάνω χώμα.' }, cactus: { n: 'Κάκτος', every: 21, c: 'Όσο περισσότερο ήλιο γίνεται. Λίγο νερό, μόνο όταν στεγνώσει τελείως το χώμα.' } };
const SIGNS = [['Κίτρινα φύλλα', 'Συνήθως φταίει το πολύ νερό.', 'Άφησε το χώμα να στεγνώσει πριν ξαναποτίσεις και έλεγξε ότι η γλάστρα στραγγίζει.'], ['Καφέ, ξερές άκρες', 'Συνήθως φταίει ο ξηρός αέρας ή το λίγο νερό.', 'Απομάκρυνέ το από το καλοριφέρ και πότιζε πιο σταθερά.'], ['Πεσμένα, μαλακά φύλλα', 'Μπορεί να διψάει ή να έχει πάρει πολύ νερό.', 'Βάλε το δάχτυλο στο χώμα. Αν είναι στεγνό, πότισε. Αν είναι βρεγμένο, περίμενε.'], ['Μαύρες κηλίδες', 'Μπορεί να είναι μύκητας.', 'Κόψε τα χαλασμένα φύλλα και μη βρέχεις τα υπόλοιπα όταν ποτίζεις.'], ['Μικρά έντομα', 'Μάλλον είναι αφίδες ή ψώρα.', 'Βάλε το φυτό χώρια από τα άλλα και σκούπισε τα φύλλα με υγρό πανί.']];
const LV = ['Σπόρος', 'Μπουμπούκι', 'Άνθος'], level = e => e >= 300 ? 2 : e >= 150 ? 1 : 0;

const STORE = 'floral-creation-v1', fresh = () => ({ joined: false, earned: 0, spend: 0, euros: 0, log: [], orders: [], tickets: [], plants: [], vote: {}, entry: null, sub: false, perks: {}, seen: {}, shift: 0, draft: { s: {}, p: 'olive' } });
let S = fresh(), tab = 'kipos', shown = 0, undo = [], su = { fav: 'peony' }, back = null, promo = false, inside = false; // inside: past the welcome screen. Every visit starts outside.
try { S = { ...fresh(), ...JSON.parse(localStorage.getItem(STORE) || '{}') }; } catch { }
const save = () => { try { localStorage.setItem(STORE, JSON.stringify(S)); } catch { toast('Δεν υπάρχει χώρος για αποθήκευση σε αυτόν τον browser.'); } };
let tt; const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 3200); };
const sheet = html => { $('#toast').classList.remove('on'); if ($('#shade').hidden) back = document.activeElement; $('#sheet').innerHTML = html; $('#shade').hidden = false; $('#sheet').scrollTop = 0; $('#sheet').focus(); };
const close = () => { $('#shade').hidden = true; if (back?.isConnected) back.focus(); };
const closer = '<button class="link" data-a="close">Κλείσιμο</button>';

function earn(n, why, euros = 0) {
  const was = level(S.earned); S.earned += n; S.spend += n; S.euros += euros; S.log.unshift({ n, why, d: +now() }); save(); render();
  if (level(S.earned) > was) { const l = level(S.earned); setTimeout(() => sheet(`<svg viewBox="85 60 220 280" style="height:230px;margin:0 auto">${plant(l === 2 ? 300 : 200, S.fav)}</svg><h2>Έγινες ${LV[l]}!</h2><p>${l === 2 ? 'Τώρα μπορείς να βάλεις το δικό σου μπουκέτο στην ψηφοφορία του μήνα. Αν κερδίσει, θα πωλείται στο κατάστημα με το όνομά σου.' : 'Μάζεψες 150 πόντους. Το λουλούδι σου είναι έτοιμο να ανοίξει στους 300.'}</p><button class="btn wide" data-a="${l === 2 ? 'go" data-v="mpouketo' : 'close'}">${l === 2 ? 'Φτιάξε το μπουκέτο σου' : 'Συνέχεια'}</button>`), 1300); }
  else toast(`Πήρες ${pts(n)}.`);
}
function spend(n, why) { S.spend -= n; S.log.unshift({ n: -n, why, d: +now() }); }
const count = s => Object.values(s).reduce((a, b) => a + b, 0);
function price(d) { let sum = 0, off = 0; for (const k in d.s) { const x = d.s[k] * FLOWERS[k].p; sum += x; if (S.sub || (promo && k === S.fav)) off += x * .1; } return { sum: count(d.s) ? sum + WRAP : 0, off, total: count(d.s) ? sum + WRAP - off : 0 }; }
const code = () => 'FC-' + Math.random().toString(36).slice(2, 6).toUpperCase();

// ---- Screens ----
const V = {
  kipos() {
    const e = S.earned, l = level(e), goal = l ? 300 : 150, f = FLOWERS[S.fav], m = [];
    if (S.mail && S.prefs && !S.seen.fav) m.push([icon(S.fav), `Ήρθαν ${f.many === 'τριαντάφυλλα' || f.many === 'κρίνα' ? 'τα' : 'οι'} ${f.many}!`, 'Αυτή την εβδομάδα έχεις 10% έκπτωση στα αγαπημένα σου.', 'promo', 'Φτιάξε μπουκέτο']);
    if (S.mail) S.plants.filter(p => +now() - p.d >= 90 * DAY && !p.photo).slice(0, 1).forEach(p => m.push([pot(p.k), `Πώς πάει: ${PLANTS[p.k].n.toLowerCase()};`, 'Πέρασαν 3 μήνες. Στείλε μια φωτογραφία και πάρε 10 πόντους.', 'go" data-v="fyta', 'Στείλε φωτογραφία']));
    const o = S.orders.filter(x => !x.done);
    return `<div id="hero">${scene('<g id="plant"></g>')}<header><h1>Γεια σου,<br>${esc(call(S.name))}</h1><button id="me" data-a="profile" aria-label="Το προφίλ μου">${esc([...S.name][0])}</button></header></div>
    <div class="pad"><div class="row"><div class="grow"><h2>${LV[l]}</h2><p class="muted">${l < 2 ? `Σε ${pts(goal - e)} γίνεται ${LV[l + 1].toLowerCase()}.` : 'Το λουλούδι σου άνθισε.'}</p></div><div style="text-align:right"><div class="num" id="n">${e}</div><p class="muted">πόντοι συνολικά</p></div></div>
    <div><div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="300" aria-valuenow="${Math.min(e, 300)}" aria-label="Πρόοδος"><i id="fill"></i></div><div class="lv" style="margin-top:6px"><span>Σπόρος</span><span>${l >= 1 ? '<b>Μπουμπούκι</b>' : 'Μπουμπούκι 150'}</span><span>${l === 2 ? '<b>Άνθος</b>' : 'Άνθος 300'}</span></div></div>
    <button class="btn wide" data-a="card">Δείξε την κάρτα μου στο ταμείο</button>
    ${o.map(x => `<div class="sec"><div class="row"><div style="width:84px;flex:none">${bouquet(x.s, x.p)}</div><div class="grow"><h3>Το μπουκέτο σου ετοιμάζεται</h3><p class="muted">Παραλαβή: ${dstr(x.day)}, ${esc(x.time)}. Πληρώνεις ${eur(x.total)} στο κατάστημα.</p><div class="acts"><button class="btn" data-a="picked" data-v="${x.id}">Το παρέλαβα</button><button class="link" data-a="cancel" data-v="${x.id}">Ακύρωση</button></div></div></div></div>`).join('')}
    ${m.map(x => `<div class="msg">${x[0]}<div><h3>${x[1]}</h3><p class="muted">${x[2]}</p></div><button class="link" data-a="${x[3]}">${x[4]}</button></div>`).join('')}
    <div class="sec"><h3>Μαζί δίνουμε χαρά</h3><p>Το 5% από κάθε αγορά σου γίνεται λουλούδια για γηροκομεία. ${S.euros ? `Μέχρι τώρα έδωσες <b>${eur(S.euros * .05)}</b>.` : 'Ξεκινά από την πρώτη σου αγορά.'}</p></div>
    <div class="sec"><h3>Φέρε έναν φίλο</h3><p>Παίρνετε 20 πόντους και οι δύο όταν γραφτεί με τον κωδικό σου.</p><div class="ticket"><code>${S.code}</code><button class="btn line" data-a="copy">Αντιγραφή</button></div></div></div>`;
  },
  mpouketo() {
    const d = S.draft, n = count(d.s), p = price(d);
    return `<div id="bq">${bouquet(d.s, d.p)}</div><div class="pad" style="padding-bottom:12px"><div class="row"><h2 class="grow">Φτιάξε το μπουκέτο σου</h2><button class="link" data-a="undo" ${undo.length ? '' : 'hidden'}>Αναίρεση</button></div>
    <div class="chips" aria-label="Έτοιμες ιδέες">${Object.keys(IDEAS).map(k => `<button data-a="idea" data-v="${k}">${k}</button>`).join('')}${n ? '<button data-a="clear">Άδειασέ το</button>' : ''}</div>
    <div>${Object.entries(FLOWERS).map(([k, f]) => `<div class="stem"><button data-a="story" data-v="${k}" aria-label="Η ιστορία: ${f.n}">${icon(k)}</button><div><b>${f.n}</b><p class="muted">${eur(f.p)}${promo && k === S.fav && !S.sub ? ', με έκπτωση 10%' : ''}</p></div><div class="step"><button data-a="less" data-v="${k}" aria-label="Λιγότερα: ${f.n}" ${d.s[k] ? '' : 'disabled'}>−</button><b>${d.s[k] || 0}</b><button data-a="more" data-v="${k}" aria-label="Περισσότερα: ${f.n}" ${n >= MAX ? 'disabled' : ''}>+</button></div></div>`).join('')}</div>
    <div class="row"><b class="grow">Χαρτί</b><div class="sw">${[['olive', 'Λαδί'], ['krem', 'Κρεμ'], ['roz', 'Ροζ'], ['kraft', 'Κραφτ']].map(([k, t]) => `<button data-a="paper" data-v="${k}" aria-label="${t}" aria-pressed="${d.p === k}" style="background:${PAPER[k][0]}"></button>`).join('')}</div></div>
    ${n ? `<div class="sec">${level(S.earned) === 2 ? (S.entry?.m === key(now()) ? '<p>Έχεις ήδη μπουκέτο στην ψηφοφορία αυτού του μήνα.</p>' : '<p>Είσαι Άνθος, άρα μπορείς να το βάλεις στην ψηφοφορία του μήνα.</p><button class="btn line wide" data-a="enter">Βάλ’ το στην ψηφοφορία</button>') : `<p class="muted">Όταν γίνεις Άνθος, θα μπορείς να το βάλεις και στην ψηφοφορία. ${miss(300 - S.earned)}.</p>`}</div>` : ''}
    <p class="muted">Οι τιμές είναι ενδεικτικές. Πάτα ένα λουλούδι για να δεις την ιστορία του.</p></div>
    <div class="total"><div><div class="num" style="font-size:26px">${eur(p.total)}</div><p class="muted">${p.off ? `Κέρδισες ${eur(p.off)}` : n ? `μαζί με ${eur(WRAP)} για το τύλιγμα` : 'Διάλεξε λουλούδια'}</p></div><button class="btn" data-a="order" ${n ? '' : 'disabled'}>Παραγγελία</button></div>`;
  },
  psifos() {
    const t = now(), last = new Date(t.getFullYear(), t.getMonth() + 1, 0).getDate() - t.getDate(), my = S.vote.m === key(t) ? S.vote.id : null;
    const list = ENTRIES.map(e => ({ ...e, v: e.v + (my === e.id) })); if (S.entry?.m === key(t)) list.push({ id: 'me', t: S.entry.t, by: S.name, v: +(my === 'me'), s: S.entry.s, p: S.entry.p });
    list.sort((a, b) => b.v - a.v);
    return `<div class="pad"><h1>Μπουκέτα ${MON[t.getMonth()]}</h1><p>Διάλεξε το αγαπημένο σου. Το πρώτο θα πωλείται στο κατάστημα με το όνομα όποιου το έφτιαξε. ${last ? `Απομένουν ${last} ${last === 1 ? 'μέρα' : 'μέρες'}.` : 'Σήμερα είναι η τελευταία μέρα.'}</p>
    <div>${list.map(e => `<div class="entry ${e.id === 'me' ? 'mine' : ''}">${bouquet(e.s, e.p)}<div><h3>${esc(e.t)}</h3><p class="muted">${e.id === 'me' ? 'Το δικό σου' : 'Από: ' + e.by}</p><p><b>${e.v}</b> ${e.v === 1 ? 'ψήφος' : 'ψήφοι'}</p><div class="acts"><button class="btn ${my === e.id ? '' : 'line'}" data-a="vote" data-v="${e.id}" aria-pressed="${my === e.id}">${my === e.id ? 'Το ψήφισες' : 'Ψήφισε'}</button>${e.id === 'me' ? '<button class="link" data-a="withdraw">Απόσυρση</button>' : ''}</div></div></div>`).join('')}</div>
    <p class="muted">Τα μπουκέτα και οι ψήφοι των άλλων μελών είναι παραδείγματα.</p>
    ${S.entry?.m === key(t) ? '' : level(S.earned) === 2 ? '<button class="btn wide" data-a="go" data-v="mpouketo">Βάλε και το δικό σου</button>' : `<div class="sec"><h3>Θέλεις να συμμετέχεις;</h3><p>Μπουκέτο βάζουν τα μέλη που έγιναν Άνθος. ${miss(300 - S.earned)}.</p></div>`}
    <div class="sec"><h3>Νικητής του προηγούμενου μήνα</h3><div class="row"><div style="width:110px;flex:none">${bouquet(WINNER.s, WINNER.p)}</div><p>«${WINNER.t}» της ${WINNER.by}. Θα το βρεις αυτόν τον μήνα στο κατάστημα.</p></div></div></div>`;
  },
  fyta() {
    const t = +now();
    return `<div class="pad"><h1>Τα φυτά μου</h1><p>Το πρόγραμμα «Το φυτό μου ζει»: 3 μήνες μετά την αγορά στέλνεις φωτογραφία και παίρνεις 10 πόντους.</p>
    ${S.plants.length ? `<div>${S.plants.map(p => { const i = PLANTS[p.k], age = Math.floor((t - p.d) / DAY), due = Math.ceil((p.w + i.every * DAY - t) / DAY), left = 90 - age;
      return `<div class="plantrow">${p.photo ? `<img src="${esc(p.photo)}" alt="Η φωτογραφία σου: ${i.n}">` : pot(p.k)}<div><h3>${i.n}</h3><p class="muted">${i.c}</p><p style="margin-top:6px"><b>${due <= 0 ? 'Ώρα για έλεγχο: θέλει νερό;' : `Έλεγχος για νερό σε ${due} ${due === 1 ? 'μέρα' : 'μέρες'}`}</b></p><div class="acts"><button class="btn line" data-a="water" data-v="${p.id}">Πότισα σήμερα</button>${p.photo ? '' : left <= 0 ? `<button class="btn" data-a="photo" data-v="${p.id}">Στείλε φωτογραφία</button>` : ''}</div><p class="muted" style="margin-top:8px">${p.photo ? 'Πήρες 10 πόντους. Μπράβο!' : left > 0 ? `Η φωτογραφία ανοίγει σε ${left} ${left === 1 ? 'μέρα' : 'μέρες'}.` : ''}${age >= 365 ? ' Μήπως θέλει και μεγαλύτερη γλάστρα;' : ''}</p><button class="link" data-a="unplant" data-v="${p.id}">Αφαίρεση</button></div></div>`; }).join('')}</div>` : `<div style="width:190px;margin:0 auto">${pot('monstera')}</div><p style="text-align:center">Δεν έχεις βάλει φυτό ακόμα. Πρόσθεσε αυτό που πήρες από το κατάστημα.</p>`}
    <button class="btn wide" data-a="addplant">Πρόσθεσε φυτό</button>
    <div class="sec"><h3>Δωρεάν διάγνωση</h3><p>Τι βλέπεις στο φυτό σου;</p><div class="acts" style="margin:0">${SIGNS.map((s, i) => `<button class="btn line" data-a="sign" data-v="${i}">${s[0]}</button>`).join('')}</div></div></div><input type="file" id="file" accept="image/*" hidden>`;
  },
  dora() {
    const wk = Math.floor(+now() / (7 * DAY)), m = key(now()), art = { coffee: '<svg viewBox="0 0 76 76" aria-hidden="true"><ellipse cx="36" cy="64" rx="30" ry="6" fill="#d9dcc2"/><path d="M14 28H56Q56 60 35 60Q14 60 14 28Z" fill="#fff" stroke="#a9af87" stroke-width="1.5"/><path d="M56 34Q68 32 67 42Q66 50 52 50" fill="none" stroke="#a9af87" stroke-width="3"/><ellipse cx="35" cy="28" rx="21" ry="6" fill="#8a5a3c" stroke="#a9af87" stroke-width="1.5"/><path d="M35 25Q29 28 35 31Q41 28 35 25" fill="#f3ead9"/><path d="M28 16Q24 11 28 6M40 16Q36 11 40 6" stroke="#a9af87" stroke-width="2" fill="none" stroke-linecap="round"/></svg>', lesson: `<svg viewBox="0 0 76 76" aria-hidden="true"><rect x="12" y="8" width="46" height="54" fill="#fff" stroke="#bd9264" stroke-width="4"/>${head('rose', 35, 30, 30)}<path d="M35 44V56" stroke="#66733a" stroke-width="2"/><path d="M70 24L52 62" stroke="#bd9264" stroke-width="4" stroke-linecap="round"/><path d="M54 58L48 70L58 62Z" fill="#a3525a"/></svg>`, bouquet: bouquet(...SHOP) };
    return `<div class="pad"><div class="row"><h1 class="grow">Τα δώρα μου</h1><div style="text-align:right"><div class="num">${S.spend}</div><p class="muted">διαθέσιμοι πόντοι</p></div></div>
    ${S.tickets.filter(t => !t.used).map(t => `<div class="ticket"><div><b>${esc(t.t)}</b><p class="muted">${t.when ? esc(t.when) : 'Δείξε τον κωδικό στο ταμείο.'}</p><code>${t.code}</code></div><button class="btn line" data-a="use" data-v="${t.code}">Άνοιγμα</button></div>`).join('')}
    <div>${GIFTS.map(g => { const free = g.id === 'lesson' && S.sub, ok = free || S.spend >= g.c; return `<div class="gift">${art[g.id]}<div><h3>${g.t}</h3><p class="muted">${g.d}</p><button class="btn ${ok ? '' : 'line'}" data-a="redeem" data-v="${g.id}" ${ok ? '' : 'disabled'}>${free ? 'Δωρεάν με τη συνδρομή' : ok ? `Πάρ’ το με ${g.c} πόντους` : `Σου λείπουν ${g.c - S.spend} από τους ${g.c}`}</button></div></div>`; }).join('')}</div>
    <p class="muted">Όταν παίρνεις δώρο, το λουλούδι σου δεν μικραίνει. Μετράνε όλοι οι πόντοι που έχεις μαζέψει.</p>
    <div class="sub"><h2>${S.sub ? 'Η συνδρομή σου είναι ενεργή' : 'Μηνιαία συνδρομή, 40€'}</h2>${S.sub ? `<button class="btn" data-a="perk" data-v="coffee" ${S.perks.coffee === wk ? 'disabled' : ''}>${S.perks.coffee === wk ? 'Πήρες τον καφέ της εβδομάδας' : 'Πάρε τον καφέ της εβδομάδας'}</button><button class="btn" data-a="perk" data-v="bouquet" ${S.perks.bouquet === m ? 'disabled' : ''}>${S.perks.bouquet === m ? 'Πήρες το μπουκέτο του μήνα' : 'Πάρε το μπουκέτο του μήνα'}</button><p>Έχεις και 10% έκπτωση σε όλα τα λουλούδια, και δωρεάν εργαστήρια.</p><button class="link" data-a="unsub">Διακοπή συνδρομής</button>` : '<ul><li>10% έκπτωση σε λουλούδια και φυτά</li><li>Μπουκέτο του μήνα, όποια μέρα θέλεις</li><li>Ένας δωρεάν καφές κάθε εβδομάδα</li><li>Δωρεάν σεμινάρια και εργαστήρια</li></ul><button class="btn" data-a="sub">Ξεκίνα τη συνδρομή</button><p style="font-size:14px">Δοκιμαστική εφαρμογή: δεν γίνεται καμία χρέωση.</p>'}</div></div>`;
  }
};
const TABS = [['kipos', 'Κήπος', '<path d="M12 21V11M12 13C7 13 5 10 5 6C10 6 12 9 12 13ZM12 11C12 7 14 4 19 4C19 9 16 11 12 11Z"/>'], ['mpouketo', 'Μπουκέτο', '<path d="M5 10H19L14 21H10Z"/><circle cx="8" cy="7" r="2.6"/><circle cx="16" cy="7" r="2.6"/><circle cx="12" cy="5" r="2.6"/>'], ['psifos', 'Ψήφος', '<path d="M12 20C4 14 3 11 3 8.500C3 4 9 3 12 7C15 3 21 4 21 8.500C21 11 20 14 12 20Z"/>'], ['fyta', 'Φυτά', '<path d="M7 14H17L16 21H8ZM12 14V7M12 9C9 9 7 7 7 4C10 4 12 6 12 9ZM12 11C12 8 14 6 17 6C17 9 15 11 12 11Z"/>'], ['dora', 'Δώρα', '<path d="M4 10H20V20H4ZM3 7H21V10H3ZM12 7V20M12 7C8 7 7 5 8 3.500C9.500 2 12 4 12 7C12 4 14.500 2 16 3.500C17 5 16 7 12 7Z"/>']];
const demo = '<b>Για την παρουσίαση</b><div class="g"><button data-a="d" data-v="15">Αγορά 15€</button><button data-a="d" data-v="50">Αγορά 50€</button><button data-a="d" data-v="bud">Γίνε Μπουμπούκι</button><button data-a="d" data-v="flower">Γίνε Άνθος</button><button data-a="d" data-v="friend">Γράφτηκε ένας φίλος</button><button data-a="d" data-v="time">Πέρασαν 3 μήνες</button><button data-a="d" data-v="maria">Έτοιμο παράδειγμα</button><button data-a="d" data-v="reset">Από την αρχή</button></div>';

function welcome() {
  return `<div class="welcome"><div class="art"><svg viewBox="0 0 390 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect x="-200" width="790" height="420" fill="url(#g-sky)"/>${monstera(40, 190, -30, 1.5, '#b5c294')}${monstera(360, 170, 30, 1.6, '#b5c294')}${leaf(120, 330, -70, 130, 26)}${leaf(280, 330, 70, 130, 26)}${leaf(196, 180, 8, 130, 26)}${head('lily', 92, 250, 190, -20)}${head('peony', 298, 262, 200)}${head('lavender', 60, 350, 150, -30)}${head('daisy', 205, 170, 120)}${head('rose', 196, 320, 170, 10)}${head('euca', 345, 372, 150, 40)}${head('daisy', 118, 388, 96)}${head('tulip', 286, 392, 120, 14)}</svg></div>
  <div class="txt"><h1 class="brand">The Floral Creation</h1><p>Μάζεψε πόντους, μεγάλωσε το λουλούδι σου και φτιάξε δικά σου μπουκέτα.</p>${S.joined ? `<button class="btn wide" data-a="resume">Συνέχισε ως ${esc(S.name)}</button><button class="btn line wide" data-a="restart">Ξεκίνα από την αρχή</button>` : '<button class="btn wide" data-a="join">Γίνε μέλος</button>'}<button class="link" data-a="d" data-v="maria">Δες ένα έτοιμο παράδειγμα</button></div></div>`;
}
const picker = () => `<div class="pick" role="group" aria-label="Αγαπημένο λουλούδι">${FAV.map(k => `<button type="button" data-a="fav" data-v="${k}" aria-pressed="${su.fav === k}">${icon(k)}${k === 'rose' ? 'Τριαντά&shy;φυλλο' : FLOWERS[k].n}</button>`).join('')}</div>`;
let raf;
function grow() {
  const g = $('#plant'); if (!g) return; cancelAnimationFrame(raf);
  const from = shown, to = S.earned, t0 = performance.now(), dur = from === to || matchMedia('(prefers-reduced-motion:reduce)').matches ? 1 : 1100;
  const f = t => { if (!g.isConnected) return void (shown = to); const q = Math.min(1, Math.max(0, (t - t0) / dur)), v = from + (to - from) * (1 - (1 - q) ** 3); shown = q < 1 ? v : to; g.innerHTML = plant(shown, S.fav); $('#n').textContent = Math.round(shown); $('#fill').style.width = Math.min(100, shown / 3) + '%'; if (q < 1) raf = requestAnimationFrame(f); };
  f(t0);
}
let lastTab;
function render() {
  const v = $('#view'), top = v.scrollTop, act = v.contains(document.activeElement) && document.activeElement.dataset;
  const on = S.joined && inside; $('#tabs').hidden = !on; v.innerHTML = on ? V[tab]() : welcome();
  $('#tabs').innerHTML = TABS.map(([k, t, d]) => `<button data-a="go" data-v="${k}" ${k === tab ? 'aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>${t}</button>`).join('');
  v.scrollTop = lastTab === tab ? top : 0; lastTab = tab; if (on && tab === 'kipos') grow();
  if (act?.a) [...v.querySelectorAll('[data-a]')].find(b => b.dataset.a === act.a && b.dataset.v === act.v)?.focus({ preventScroll: true });
}
const go = t => { tab = V[t] ? t : 'kipos'; if (S.joined) inside = true; if (S.joined && location.hash.slice(1) !== tab) { try { history.replaceState(null, '', '#' + tab); } catch { } } close(); render(); };
const edit = fn => { undo.push(JSON.stringify(S.draft)); undo = undo.slice(-30); fn(S.draft); for (const k in S.draft.s) if (!S.draft.s[k]) delete S.draft.s[k]; save(); render(); };
const start = (name, fav, o = {}) => { S = { ...fresh(), joined: true, name, fav, code: code(), ...o }; shown = 0; tab = 'kipos'; inside = true; close(); };
const ticket = (id, t, o = {}) => { S.tickets.unshift({ code: code(), id, t, ...o }); };
const saturdays = () => { const d = now(); d.setHours(11, 0, 0, 0); d.setDate(d.getDate() + ((6 - d.getDay() + 7) % 7 || 7)); return [0, 7, 14].map(i => +d + i * DAY); };

const A = {
  close, go: v => go(v), resume() { shown = 0; go(tab); }, restart() { A.d('reset'); A.join(); },
  join() { sheet(`<h2>Καλώς ήρθες</h2><form id="signup" style="display:grid;gap:16px"><label>Το μικρό σου όνομα<input id="su-name" maxlength="24" autocomplete="given-name" required></label><label>Το email σου<input id="su-email" type="email" inputmode="email" maxlength="80" autocomplete="email" placeholder="onoma@example.com" required></label><div><p style="font-weight:600;font-size:15px;margin-bottom:6px">Ποιο λουλούδι θα μεγαλώσεις;</p><div id="pickbox">${picker()}</div></div><label class="check"><input type="checkbox" id="su-prefs">Συμφωνώ να θυμάστε τις προτιμήσεις και τις αγορές μου.</label><label class="check"><input type="checkbox" id="su-mail">Θέλω να μαθαίνω νέα και προσφορές.</label><button class="btn wide">Φύτεψε τον σπόρο</button><p class="muted">Ξεκινάς με 10 πόντους. Γίνεσαι μέλος και χωρίς να συμφωνήσεις στα δύο παραπάνω. Η εφαρμογή είναι δοκιμαστική: το όνομα και το email μένουν μόνο σε αυτή τη συσκευή και δεν στέλνεται κανένα email.</p></form>${closer}`); },
  fav(v) { su.fav = v; $('#pickbox').innerHTML = picker(); $(`#pickbox [data-v=${v}]`).focus(); },
  card() { let q = ''; try { const c = qrcode(0, 'M'); c.addData(S.code); c.make(); q = c.createSvgTag({ cellSize: 6, margin: 0, scalable: true }); } catch { } sheet(`<h2>Η κάρτα μου</h2><div class="qr">${q}</div><p style="text-align:center;font-weight:700;font-size:20px">${S.code}</p><p>Ο υπάλληλος τη σκανάρει και παίρνεις 1 πόντο για κάθε 1€.</p>${closer}`); },
  copy() { navigator.clipboard?.writeText(S.code).then(() => toast('Ο κωδικός αντιγράφηκε.'), () => toast('Κωδικός: ' + S.code)) ?? toast('Κωδικός: ' + S.code); },
  promo() { promo = true; S.seen.fav = true; if (!S.draft.s[S.fav]) S.draft.s[S.fav] = 5; save(); go('mpouketo'); },
  story(v) { const f = FLOWERS[v]; sheet(`<div style="width:170px;margin:0 auto">${icon(v)}</div><h2>${f.n}</h2><p>${f.s}</p><p><b>Στο βάζο:</b> ${f.w}</p><p class="muted">Στο φυτώριο θα το βρεις με το QR που έχει κάθε λουλούδι.</p>${closer}`); },
  more(v) { if (count(S.draft.s) < MAX) edit(d => d.s[v] = (d.s[v] || 0) + 1); }, less(v) { if (S.draft.s[v]) edit(d => d.s[v]--); },
  paper(v) { edit(d => d.p = v); }, clear() { edit(d => d.s = {}); }, idea(v) { edit(d => { d.s = { ...IDEAS[v][0] }; d.p = IDEAS[v][1]; }); },
  undo() { if (undo.length) { S.draft = JSON.parse(undo.pop()); save(); render(); } },
  order() { const p = price(S.draft), d = now(); d.setHours(12, 0, 0, 0); sheet(`<h2>Πότε θα το πάρεις;</h2><form id="orderf" style="display:grid;gap:16px"><label>Μέρα<select id="o-day">${[1, 2, 3, 4, 5, 6].map(i => `<option value="${+d + i * DAY}">${dstr(+d + i * DAY)}</option>`).join('')}</select></label><label>Ώρα<select id="o-time">${['10:00-13:00', '13:00-17:00', '17:00-20:00'].map(t => `<option>${t}</option>`).join('')}</select></label><label>Κάρτα (αν θέλεις)<input id="o-note" maxlength="90" placeholder="Χρόνια πολλά, μαμά!"></label><p>Σύνολο <b>${eur(p.total)}</b>. Πληρώνεις στο κατάστημα και παίρνεις ${pts(Math.floor(p.total))} με την παραλαβή.</p><button class="btn wide">Στείλε την παραγγελία</button></form>${closer}`); },
  picked(v) { const o = S.orders.find(x => x.id === v); if (!o || o.done) return; o.done = true; earn(Math.floor(o.total), 'Μπουκέτο', o.total); },
  cancel(v) { S.orders = S.orders.filter(x => x.id !== v); save(); render(); toast('Η παραγγελία ακυρώθηκε.'); },
  enter() { sheet(`<div style="width:170px;margin:0 auto">${bouquet(S.draft.s, S.draft.p)}</div><form id="enterf" style="display:grid;gap:16px"><label>Πώς το λένε;<input id="e-name" maxlength="28" required placeholder="Π.χ. Άνοιξη στο μπαλκόνι"></label><button class="btn wide">Βάλ’ το στην ψηφοφορία</button></form>${closer}`); },
  withdraw() { S.entry = null; if (S.vote.id === 'me') S.vote = {}; save(); render(); toast('Το μπουκέτο σου αποσύρθηκε.'); },
  vote(v) { const same = S.vote.id === v && S.vote.m === key(now()); S.vote = same ? {} : { id: v, m: key(now()) }; save(); render(); toast(same ? 'Πήρες πίσω την ψήφο σου.' : 'Η ψήφος σου μπήκε. Μπορείς να την αλλάξεις.'); },
  addplant() { const t = now(), iso = `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, 0)}-${String(t.getDate()).padStart(2, 0)}`; sheet(`<h2>Ποιο φυτό πήρες;</h2><form id="plantf" style="display:grid;gap:16px"><label>Φυτό<select id="p-kind">${Object.entries(PLANTS).map(([k, p]) => `<option value="${k}">${p.n}</option>`).join('')}</select></label><label>Πότε το πήρες;<input type="date" id="p-date" value="${iso}" max="${iso}" required></label><button class="btn wide">Πρόσθεσέ το</button></form>${closer}`); },
  water(v) { S.plants.find(p => p.id === v).w = +now(); save(); render(); toast('Σημειώθηκε.'); },
  unplant(v) { const i = S.plants.findIndex(p => p.id === v); S.plants.splice(i, 1); save(); render(); toast('Το φυτό αφαιρέθηκε.'); },
  photo(v) { const f = $('#file'); f.value = ''; f.onchange = async () => { const file = f.files[0]; if (!file) return; try { const im = new Image(), u = URL.createObjectURL(file); im.src = u; await im.decode(); const s = Math.min(1, 420 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = im.width * s; c.height = im.height * s; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u); const p = S.plants.find(x => x.id === v); if (p.photo) return; p.photo = c.toDataURL('image/jpeg', .75); earn(10, 'Το φυτό μου ζει'); } catch { toast('Δεν άνοιξε η φωτογραφία. Δοκίμασε μια άλλη σε μορφή JPG ή PNG.'); } }; f.click(); },
  sign(v) { const s = SIGNS[v]; sheet(`<h2>${s[0]}</h2><p><b>${s[1]}</b></p><p>${s[2]}</p><p>Αν δεν βελτιωθεί σε δύο εβδομάδες, φέρ’ το στο κατάστημα να το δει ο ανθοκόμος σου. Είναι δωρεάν για τα μέλη.</p>${closer}`); },
  redeem(v) { const g = GIFTS.find(x => x.id === v), free = v === 'lesson' && S.sub; if (!free && S.spend < g.c) return; if (v === 'lesson') return sheet(`<h2>Διάλεξε εργαστήριο</h2><form id="lessonf" style="display:grid;gap:16px"><label>Θέμα<select id="l-kind"><option>Κηπουρική</option><option>Ζωγραφική λουλουδιών</option></select></label><label>Μέρα, στις 11:00<select id="l-day">${saturdays().map(d => `<option>${dstr(d)}</option>`).join('')}</select></label><button class="btn wide">${free ? 'Κλείσε θέση δωρεάν' : 'Κλείσε θέση με 100 πόντους'}</button></form>${closer}`); sheet(`<h2>${g.t}</h2><p>Θα χρησιμοποιήσεις ${g.c} από τους ${S.spend} πόντους σου.</p><button class="btn wide" data-a="redeem2" data-v="${v}">Πάρ’ το με ${g.c} πόντους</button>${closer}`); },
  redeem2(v) { const g = GIFTS.find(x => x.id === v); if (S.spend < g.c) return; spend(g.c, g.t); ticket(v, g.t, { c: g.c }); save(); close(); render(); toast('Το δώρο σου είναι έτοιμο.'); },
  use(v) { const t = S.tickets.find(x => x.code === v); sheet(`<h2>${esc(t.t)}</h2>${t.when ? `<p>${esc(t.when)}</p>` : ''}<p style="text-align:center;font-weight:700;font-size:28px;color:var(--rose)">${t.code}</p><p>Δείξε τον κωδικό στον υπάλληλο.</p><button class="btn wide" data-a="used" data-v="${t.code}">Το χρησιμοποίησα</button><button class="link" data-a="refund" data-v="${t.code}">${t.c ? `Ακύρωση και επιστροφή ${t.c} πόντων` : 'Ακύρωση'}</button>${closer}`); },
  used(v) { S.tickets.find(x => x.code === v).used = true; save(); close(); render(); toast('Καλή απόλαυση!'); },
  refund(v) { const t = S.tickets.find(x => x.code === v); S.tickets = S.tickets.filter(x => x !== t); if (t.c) { S.spend += t.c; S.log.unshift({ n: t.c, why: 'Επιστροφή: ' + t.t, d: +now() }); } if (t.perk) delete S.perks[t.perk]; save(); close(); render(); toast('Ακυρώθηκε.'); },
  sub() { S.sub = true; save(); render(); toast('Η συνδρομή ξεκίνησε, χωρίς χρέωση.'); }, unsub() { S.sub = false; save(); render(); toast('Η συνδρομή σταμάτησε.'); },
  perk(v) { S.perks[v] = v === 'coffee' ? Math.floor(+now() / (7 * DAY)) : key(now()); ticket(v, v === 'coffee' ? 'Καφές της εβδομάδας' : 'Μπουκέτο του μήνα', { perk: v }); save(); render(); $('#view').scrollTop = 0; toast('Ο κωδικός σου είναι έτοιμος.'); },
  profile() { const part = [S.vote.id && 'Ψηφοφορία', S.entry && 'Δικό μου μπουκέτο', S.tickets.some(t => t.id === 'lesson') && 'Εργαστήριο'].filter(Boolean).join(', '); sheet(`<div><h2>${esc(S.name)}</h2>${S.email ? `<p class="muted" style="overflow-wrap:anywhere">${esc(S.email)}</p>` : ''}</div><div class="sec"><h3>Τι θυμόμαστε για σένα</h3>${S.prefs ? `<dl><dt>Αγαπημένο</dt><dd>${FLOWERS[S.fav].n}</dd><dt>Αγορές</dt><dd>${eur(S.euros)}</dd><dt>Συμμετοχές</dt><dd>${part || 'Καμία ακόμα'}</dd></dl><form id="datef" style="display:grid;gap:12px"><label>Σημαντική μέρα<input id="x-day" maxlength="40" value="${esc(S.day)}" placeholder="Π.χ. 8 Μαΐου, γιορτή της μαμάς"></label><label>Αλλεργίες<input id="x-all" maxlength="40" value="${esc(S.allergy)}" placeholder="Π.χ. γύρη"></label><button class="btn line">Αποθήκευση</button></form>` : '<p>Τίποτα, γιατί δεν μας έδωσες άδεια.</p>'}<label class="check"><input type="checkbox" id="c-prefs" ${S.prefs ? 'checked' : ''}>Να θυμάστε τις προτιμήσεις μου</label><label class="check"><input type="checkbox" id="c-mail" ${S.mail ? 'checked' : ''}>Να μου στέλνετε νέα και προσφορές</label></div>
    <div class="sec"><h3>Κινήσεις πόντων</h3>${S.log.slice(0, 12).map(l => `<div class="row"><span class="grow">${esc(l.why)}</span><b>${l.n > 0 ? '+' : '−'}${Math.abs(l.n)}</b></div>`).join('')}</div><div class="demo inphone">${demo}</div>${closer}`); },
  d(v) {
    if (v === 'maria') { start('Μαρία', 'peony', { email: 'maria@example.com', prefs: true, mail: true, earned: 128, spend: 108, euros: 98, day: '8 Μαΐου, γιορτή της μαμάς', log: [{ n: -20, why: 'Ένας καφές' }, { n: 20, why: 'Φίλος που γράφτηκε' }, { n: 98, why: 'Αγορές' }, { n: 10, why: 'Καλωσόρισμα' }] }); S.plants = [{ id: 'p1', k: 'orchid', d: +now() - 92 * DAY, w: +now() - 5 * DAY }]; S.draft = { s: { ...IDEAS['Ρομαντικό'][0] }, p: 'roz' }; undo = []; save(); return go('kipos'); }
    if (v === 'reset') { S = fresh(); inside = false; shown = 0; tab = 'kipos'; undo = []; promo = false; save(); close(); return render(); }
    if (!S.joined) return toast('Γίνε πρώτα μέλος ή άνοιξε το έτοιμο παράδειγμα.');
    inside = true; if (v === 'time') { S.shift += 90; save(); close(); render(); return toast('Πέρασαν 3 μήνες.'); }
    const need = v === 'bud' ? 150 - S.earned : v === 'flower' ? 300 - S.earned : 0; if ((v === 'bud' || v === 'flower') && need <= 0) return toast('Το έχεις ήδη φτάσει.');
    go('kipos'); if (v === 'friend') earn(20, 'Φίλος που γράφτηκε'); else if (need) earn(need, 'Αγορές', need); else earn(+v, 'Αγορά στο κατάστημα', +v);
  }
};
document.addEventListener('click', e => { if (e.target.id === 'shade') return close(); const b = e.target.closest('[data-a]'); if (b && !b.disabled) A[b.dataset.a]?.(b.dataset.v); });
document.addEventListener('keydown', e => { if ($('#shade').hidden) return; if (e.key === 'Escape') close(); if (e.key === 'Tab') { const f = [...$('#sheet').querySelectorAll('button,input,select')].filter(x => x.offsetParent); const a = f[0], z = f.at(-1); if (e.shiftKey && (document.activeElement === a || document.activeElement.id === 'sheet')) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } } });
document.addEventListener('change', e => { if (e.target.id === 'c-prefs') { S.prefs = e.target.checked; if (!S.prefs) { S.day = S.allergy = ''; } save(); render(); A.profile(); } if (e.target.id === 'c-mail') { S.mail = e.target.checked; save(); render(); } });
document.addEventListener('submit', e => {
  e.preventDefault(); const v = i => $('#' + i).value.trim();
  if (e.target.id === 'signup') { if (!v('su-name')) return; const p = $('#su-prefs').checked, m = $('#su-mail').checked; start(v('su-name'), su.fav, { prefs: p, mail: m, email: v('su-email') }); go('kipos'); earn(10, 'Καλωσόρισμα'); }
  if (e.target.id === 'orderf') { S.orders.unshift({ id: code(), s: S.draft.s, p: S.draft.p, total: price(S.draft).total, day: +v('o-day'), time: v('o-time'), note: v('o-note') }); S.draft = { s: {}, p: S.draft.p }; undo = []; promo = false; save(); go('kipos'); toast('Η παραγγελία στάλθηκε.'); }
  if (e.target.id === 'enterf') { if (!v('e-name')) return; S.entry = { t: v('e-name'), s: { ...S.draft.s }, p: S.draft.p, m: key(now()) }; save(); go('psifos'); toast('Το μπουκέτο σου μπήκε στην ψηφοφορία.'); }
  if (e.target.id === 'plantf') { const d = new Date(v('p-date') + 'T12:00'); S.plants.unshift({ id: code(), k: v('p-kind'), d: Math.min(+d, +now()), w: +now() }); save(); close(); render(); toast('Το φυτό προστέθηκε.'); }
  if (e.target.id === 'lessonf') { const free = S.sub; if (!free && S.spend < 100) return; if (!free) spend(100, 'Εργαστήριο'); ticket('lesson', 'Εργαστήριο: ' + v('l-kind'), { c: free ? 0 : 100, when: v('l-day') + ', 11:00' }); save(); close(); render(); toast('Η θέση σου κλείστηκε.'); }
  if (e.target.id === 'datef') { S.day = v('x-day'); S.allergy = v('x-all'); save(); toast('Αποθηκεύτηκε.'); }
});
addEventListener('hashchange', () => { const h = location.hash.slice(1); if (S.joined && inside && V[h] && h !== tab) go(h); });
document.body.insertAdjacentHTML('afterbegin', defs()); $('#demoside').innerHTML = demo;
const h0 = location.hash.slice(1); if (V[h0]) tab = h0; render();
}
