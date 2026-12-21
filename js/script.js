/* ============================================================
   CONFIGURACIÓN
   - VOICE_FILE: su grabación de voz (MP3). Guárdela en /audio con este nombre.
   - SPEED: milisegundos por letra (más alto = más lento)
   - LETTER: los párrafos de la carta
   ============================================================ */
const VOICE_FILE = 'audio/audio.mp3';
const SPEED = 32;
const LETTER = [
"Mi Davi hermosa, ¿cómo podría explicarle lo increíblemente preciosa que es usted? A veces siento que las palabras se quedan demasiado pequeñas para describir tanta belleza. Mire esa carita tan bonita, esos ojitos detrás de sus lentes, su cabello tan hermoso y esos labios que hacen que mi mirada se quede contemplándola más de lo necesario. Tiene una belleza tan natural y especial que no necesita hacer absolutamente nada para dejarme maravillado.",
"Pero ¿sabe qué es lo más bonito? Que su hermosura no termina en lo que mis ojos pueden ver, también está en su manera de ser, en su ternura, en su sonrisa y en cada pequeño detalle que la convierte en esa mujer tan maravillosa que tanto admiro.",
"Quisiera que pudiera comprender lo preciosa que es, que nunca se comparara con nadie y que jamás dudara de lo especial que resulta para mí. Si las estrellas pudieran presumir de su brillo, seguramente hablarían de usted; si las flores pudieran elegir su belleza favorita, desearían tener aunque fuera un poquito de su encanto. Y si mi corazón pudiera pintar un retrato de aquello que más le gusta contemplar, sin duda dibujaría su rostro una y mil veces.",
"Mi niña, usted es una preciosidad de esas que no se encuentran todos los días, una obra de arte que la vida me permitió admirar y una de las razones más bonitas por las que sonrío. Nunca olvide que, entre tantas personas que existen en este mundo, mis ojos siempre la buscaran porque usted es mi persona favorita y en quien amo con toda la intensidad. ❤️🌷.",
"Gracias por existir, mi niña preciosa. La amo tanto y espero que nunca olvide lo especial que es para mí."
];
/* ===================== FIN DE LA CONFIGURACIÓN ===================== */

const $ = id => document.getElementById(id);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const voice = new Audio(); voice.preload = 'none';
let run = 0, fxTimer = null;   // 'run' invalida escrituras anteriores

/* Abrir el sobre */
$('open').onclick = () => {
  $('open').disabled = true;
  $('env').classList.add('open');
  startFx();
  setTimeout(() => $('intro').classList.add('out'), reduce ? 200 : 2300);
  setTimeout(() => {
    $('intro').hidden = true; $('letter').hidden = false;
    window.scrollTo(0, 0); typeLetter();
  }, reduce ? 400 : 3300);
};

/* Escritura a máquina */
async function typeLetter() {
  const id = ++run, box = $('text');
  box.innerHTML = ''; $('final').hidden = true; $('skip').hidden = false;
  for (const para of LETTER) {
    const p = document.createElement('p'); p.className = 'cur'; box.appendChild(p);
    for (const ch of para) {
      if (id !== run) return;
      p.textContent += ch;
      if (!reduce) await wait(/[.,;:?!]/.test(ch) ? SPEED * 6 : SPEED);
    }
    p.classList.remove('cur');
    if (!reduce) p.scrollIntoView({behavior:'smooth', block:'center'});
  }
  if (id === run) finish();
}
const wait = ms => new Promise(r => setTimeout(r, ms));

$('skip').onclick = () => {
  run++;
  $('text').innerHTML = LETTER.map(t => `<p>${t}</p>`).join('');
  finish(true);
};

function finish(quiet) {
  $('skip').hidden = true;
  $('final').hidden = false;
  setTimeout(() => $('final').scrollIntoView({behavior:'smooth', block:'center'}), 300);
  if (!quiet) heartRain();
}

/* Grabación de voz (nunca automática) */
$('voice').onclick = () => {
  if (!voice.paused) { voice.pause(); return; }
  if (!voice.src) voice.src = VOICE_FILE;
  voice.play().catch(() => {
    voice.removeAttribute('src');
    state('Aún no está el archivo de voz. Guárdelo como audio/mi-voz.mp3.');
  });
};
voice.onplay = () => { $('voice').textContent = '⏸ Pausar mi voz'; state('Reproduciendo… 💗'); };
voice.onpause = () => { if (!voice.ended) { $('voice').textContent = '🎧 Seguir escuchando'; state(''); } };
voice.onended = () => { $('voice').textContent = '🎧 Escuchar otra vez'; state('Con todo mi amor ❤️'); };
const state = m => $('voiceState').textContent = m;

/* Volver a leer: regresa al sobre cerrado */
$('again').onclick = () => {
  run++; voice.pause(); voice.removeAttribute('src');
  $('voice').textContent = '🎧 Escuche esto, mi niña'; state('');
  $('letter').hidden = true; $('intro').hidden = false;
  $('env').classList.remove('open'); $('open').disabled = false;
  requestAnimationFrame(() => $('intro').classList.remove('out'));
  window.scrollTo(0, 0);
};

/* Pétalos, corazones y lluvia final */
const PETALS = ['🌸','🌹','💗','🌷','❤️','✨'];
function drop(emoji, up, size) {
  const s = document.createElement('span');
  s.textContent = emoji ?? PETALS[Math.random() * PETALS.length | 0];
  s.style.left = Math.random() * 100 + '%';
  s.style.fontSize = (size ?? 14 + Math.random() * 14) + 'px';
  s.style.animationDuration = (9 + Math.random() * 7) + 's';
  s.style.setProperty('--dx', (Math.random() * 120 - 60) + 'px');
  s.style.setProperty('--r', (Math.random() * 540 - 270) + 'deg');
  if (up) s.className = 'up';
  $('fx').appendChild(s);
  setTimeout(() => s.remove(), 17000);
}
function startFx() {
  if (reduce || fxTimer) return;
  for (let i = 0; i < 8; i++) setTimeout(() => drop(null, i % 3 === 0), i * 300);
  fxTimer = setInterval(() => { if ($('fx').childElementCount < 22) drop(null, Math.random() < .35); }, 1100);
}
function heartRain() {
  if (reduce) return;
  for (let i = 0; i < 28; i++) setTimeout(() => {
    const s = drop(['❤️','💖','💕','💗'][i % 4], false, 18 + Math.random() * 16);
  }, i * 110);
}
