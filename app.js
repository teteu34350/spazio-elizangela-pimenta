{
const FONE = '5535999038617';
const $ = s => document.querySelector(s);
const calmo = matchMedia('(prefers-reduced-motion: reduce)');

const CORES = [
  {n:'vermelho', c:'#cf0f20', sobre:'#fff', viva:'#ff4552', fundo:'#f8d3dc'},
  {n:'lavanda', c:'#a99cc6', sobre:'#2b0d22', viva:'#c9bcec', fundo:'#d3dcf6'},
  {n:'pêssego', c:'#e07f5a', sobre:'#2b0d22', viva:'#ff9d78', fundo:'#fcdfd0'},
  {n:'magenta', c:'#a80f60', sobre:'#fff', viva:'#ff57ab', fundo:'#f6d2e6'},
  {n:'rosa natural', c:'#eeb6b4', sobre:'#2b0d22', viva:'#f8c9c8', fundo:'#cde7f4'},
  {n:'francesinha', c:'#efc3bb', sobre:'#2b0d22', viva:'#ffd3cb', fundo:'#cde7f4', ponta:true}
];
// lado direito da unha: lateral, canto e topo (o esquerdo é espelhado)
const FORMAS = {
  amendoada:[50,-84,46,-116,36,-140, 30,-162,20,-184,8,-189, 3,-191],
  quadrada: [48,-80,48,-124,47,-158, 47,-170,44,-174,34,-175, 12,-178],
  redonda:  [49,-70,48,-96,46,-116, 44,-142,28,-158,12,-161, 4,-162]
};
const DEDOS = [[168,330,-7,1],[330,262,-2,1.04],[492,288,3,1],[642,392,9,.86]];

const unha = p => {
  const [a,b,c,d,e,f,g,h,i,j,k,l,m,n] = p;
  return `M-46,-30C-46,6 -24,14 0,14C24,14 46,6 46,-30C${a},${b} ${c},${d} ${e},${f}C${g},${h} ${i},${j} ${k},${l}`
    + `C${m},${n} ${-m},${n} ${-k},${l}C${-i},${j} ${-g},${h} ${-e},${f}C${-c},${d} ${-a},${b} -46,-30Z`;
};

let cor = CORES[0], forma = 'amendoada', atual = FORMAS.amendoada, mexeu = false;

/* ---------- mão ---------- */
const mao = $('#mao');
mao.innerHTML = `<defs>
  <linearGradient id="pele"><stop offset="0" stop-color="#b9775b"/><stop offset=".3" stop-color="#e3a98b"/><stop offset=".62" stop-color="#dc9f80"/><stop offset="1" stop-color="#a96449"/></linearGradient>
  <linearGradient id="vol"><stop offset="0" stop-color="#3a0512" stop-opacity=".3"/><stop offset=".25" stop-color="#3a0512" stop-opacity="0"/><stop offset=".7" stop-color="#3a0512" stop-opacity="0"/><stop offset="1" stop-color="#3a0512" stop-opacity=".34"/></linearGradient>
  <linearGradient id="luz" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity=".1"/></linearGradient>
</defs>` + DEDOS.map(([x,y,r,s],i) => `<g class="dedo" style="--i:${i}"><g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">
  <path fill="url(#pele)" d="M-62,-52C-60,-112 -32,-136 0,-136C32,-136 60,-112 62,-52C64,10 70,70 72,140C74,300 76,420 78,620H-78C-76,420 -74,300 -72,140C-70,70 -64,10 -62,-52Z"/>
  <path fill="none" stroke="#8d4b35" stroke-opacity=".4" stroke-width="3" stroke-linecap="round" d="M-34,118Q0,130 34,118M-40,136Q0,149 40,136M-30,154Q0,164 30,154"/>
  <path fill="none" stroke="#8d4b35" stroke-opacity=".38" stroke-width="7" stroke-linecap="round" d="M-51,-62C-54,4 -28,21 0,21C28,21 54,4 51,-62"/>
  <clipPath id="u${i}"><path class="contorno"/></clipPath>
  <g clip-path="url(#u${i})">
    <rect class="base" x="-60" y="-210" width="120" height="240"/>
    <path class="mao-nova" d="M-60,-210Q0,-250 60,-210V40H-60Z"/>
    <path class="ponta" fill="#fff" d="M-60,-112Q0,-152 60,-112V-220H-60Z"/>
    <rect x="-52" y="-210" width="104" height="240" fill="url(#vol)"/>
    <path class="brilho" fill="url(#luz)" d="M-27,-140C-35,-100 -36,-56 -31,-22C-29,-14 -19,-14 -19,-23C-22,-60 -21,-98 -12,-142C-10,-152 -25,-152 -27,-140Z"/>
  </g></g></g>`).join('');
const contornos = [...mao.querySelectorAll('.contorno')];
const bases = [...mao.querySelectorAll('.base')], novas = [...mao.querySelectorAll('.mao-nova')], pontas = [...mao.querySelectorAll('.ponta')];
const molda = p => { atual = p; contornos.forEach(e => e.setAttribute('d', unha(p))); };
molda(atual);

let quadro;
function mudaForma(nome) {
  forma = nome;
  const de = atual, ate = FORMAS[nome], t0 = performance.now();
  cancelAnimationFrame(quadro);
  if (calmo.matches) return molda(ate);
  const passo = t => {
    const k = Math.min(1, Math.max(0, (t - t0) / 520)), s = 1 - (1 - k) ** 3;
    molda(de.map((v, i) => v + (ate[i] - v) * s));
    if (k < 1) quadro = requestAnimationFrame(passo);
  };
  quadro = requestAnimationFrame(passo);
}

let vez = 0;
function pinta(nova, espera = 0) {
  const minha = ++vez;
  cor = nova;
  const r = document.documentElement.style;
  r.setProperty('--cor', nova.c); r.setProperty('--sobre', nova.sobre);
  r.setProperty('--viva', nova.viva); r.setProperty('--fundo', nova.fundo);
  $('meta[name=theme-color]').content = nova.fundo;
  $('#nomeCor').textContent = nova.n;
  novas.forEach((e, i) => {
    e.getAnimations().forEach(a => a.cancel());
    e.setAttribute('fill', nova.c);
    const fim = () => { if (minha === vez) bases[i].setAttribute('fill', nova.c); };
    pontas[i].style.opacity = 0;
    if (calmo.matches) { fim(); pontas[i].style.opacity = nova.ponta ? 1 : 0; return; }
    const op = {duration: 850, delay: espera + i * 130, easing: 'cubic-bezier(.45,0,.2,1)', fill: 'both'};
    e.animate([{transform: 'translateY(285px)'}, {transform: 'none'}], op).onfinish = () => {
      fim();
      if (minha === vez && nova.ponta) {
        pontas[i].style.opacity = 1;
        pontas[i].animate([{transform: 'translateY(-110px)'}, {transform: 'none'}], {duration: 420, easing: 'ease-out'});
      }
    };
  });
}
bases.forEach(b => b.setAttribute('fill', '#f0c4b8'));
pinta(cor, 1050);

$('#cores').innerHTML = CORES.map((c, i) => `<label title="${c.n}"><input type="radio" name="cor" id="cor${i}" value="${i}" aria-label="${c.n}" ${i ? '' : 'checked'}><span style="--c:${c.ponta ? 'linear-gradient(#fff 34%,#efc3bb 35%)' : c.c}"></span></label>`).join('');
$('#formas').innerHTML = Object.keys(FORMAS).map((f, i) => `<label><input type="radio" name="forma" id="forma${i}" value="${f}" ${i ? '' : 'checked'}><span>${f[0].toUpperCase() + f.slice(1)}</span></label>`).join('');
$('#paleta').addEventListener('submit', e => e.preventDefault());
$('#paleta').addEventListener('change', e => {
  mexeu = true;
  e.target.name === 'cor' ? pinta(CORES[e.target.value]) : mudaForma(e.target.value);
  mensagem();
});
$('#quero').addEventListener('click', () => { mexeu = true; mensagem(); });

if (matchMedia('(hover:hover)').matches && !calmo.matches) {
  const brilhos = [...mao.querySelectorAll('.brilho')];
  $('.hero').addEventListener('pointermove', e => {
    const d = (e.clientX / innerWidth - .5) * 22;
    brilhos.forEach(b => b.style.transform = `translateX(${d}px)`);
  });
}

/* ---------- pedido ---------- */
const SERV = ['Alongamento de unhas', 'Esmaltação em gel', 'Manicure e pedicure', 'Spa dos pés'];
const PER = [['Manhã', 'de manhã'], ['Tarde', 'à tarde'], ['Tanto faz', '']];
$('#chips').innerHTML = SERV.map((s, i) => `<label><input type="checkbox" name="servico" id="serv${i}" value="${s}"><span>${s}</span></label>`).join('');
$('#periodos').innerHTML = PER.map(([t, v], i) => `<label><input type="radio" name="periodo" id="per${i}" value="${v}" ${v ? '' : 'checked'}><span>${t}</span></label>`).join('');

function mensagem() {
  const f = new FormData($('#pedido'));
  const s = f.getAll('servico').map(x => x.toLowerCase());
  const lista = s.length > 1 ? s.slice(0, -1).join(', ') + ' e ' + s.at(-1) : s[0];
  const nome = f.get('nome').trim(), per = f.get('periodo');
  const m = ['Olá! Vim pelo site e quero agendar ' + (lista || 'um horário') + '.',
    mexeu && `Gostei do formato ${{amendoada: 'amendoado', quadrada: 'quadrado', redonda: 'redondo'}[forma]}, ${cor.ponta ? 'com francesinha' : 'na cor ' + cor.n}.`,
    per && `Prefiro ${per}.`, nome && `Meu nome é ${nome}.`].filter(Boolean).join(' ');
  $('#balao').textContent = m;
  $('#tira').hidden = !mexeu;
  $('#enviar').href = `https://wa.me/${FONE}?text=${encodeURIComponent(m)}`;
}
$('#pedido').addEventListener('input', mensagem);
$('#pedido').addEventListener('submit', e => { e.preventDefault(); $('#enviar').click(); });
$('#tira').addEventListener('click', () => { mexeu = false; mensagem(); $('#enviar').focus(); });
mensagem();
document.querySelectorAll('[data-wa]').forEach(a => {
  a.href = `https://wa.me/${FONE}?text=${encodeURIComponent('Olá! Vim pelo site e quero agendar um horário.')}`;
  a.target = '_blank'; a.rel = 'noopener';
});
document.querySelectorAll('[data-servico]').forEach(b => b.addEventListener('click', () => {
  $(`#chips input[value="${b.dataset.servico}"]`).checked = true;
  mensagem();
  $('#agendar').scrollIntoView();
}));

/* ---------- galeria ---------- */
const FOTOS = [
  ['gel-vermelho', 'Unhas de gel vermelhas com cuticulagem'],
  ['gel-pessego', 'Manutenção de gel com esmaltação em gel'],
  ['francesinha-preta', 'Francesinha preta decorada, por Giovanna Marcela'],
  ['rosa-natural', 'Unhas naturais em rosa claro, por Lavínia Helena'],
  ['pe-lavanda', 'Pedicure lavanda, por Eloize Inacio'],
  ['francesinha-delicada', 'Francesinha delicada em esmaltação definitiva'],
  ['pe-francesinha', 'Esmaltação em gel nos pés, por Lavínia Helena'],
  ['lavanda', 'Unhas ovais em lavanda']
];
$('#galeria').innerHTML = FOTOS.map(([a, t], i) => `<button type="button" data-i="${i}" style="--i:${i % 4}"><span class="q"><img src="img/${a}.webp" alt="" loading="lazy"></span><span>${t}</span></button>`).join('');
const dlg = $('#foto'); let qual = 0;
const mostra = i => {
  qual = (i + FOTOS.length) % FOTOS.length;
  const [a, t] = FOTOS[qual], im = dlg.querySelector('img');
  im.src = `img/${a}.webp`; im.alt = t; dlg.querySelector('p').textContent = t;
  if (!calmo.matches) im.animate([{opacity: 0, transform: 'scale(.96)'}, {opacity: 1, transform: 'none'}], {duration: 320, easing: 'ease-out'});
};
$('#galeria').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { mostra(+b.dataset.i); dlg.showModal(); } });
dlg.addEventListener('click', e => {
  if (e.target === dlg || e.target.closest('.fechar')) return dlg.close();
  const b = e.target.closest('[data-p]'); if (b) mostra(qual + +b.dataset.p);
});
dlg.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') mostra(qual - 1); if (e.key === 'ArrowRight') mostra(qual + 1); });
let toque = 0;
dlg.addEventListener('touchstart', e => toque = e.touches[0].clientX, {passive: true});
dlg.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - toque; if (Math.abs(d) > 50) mostra(qual + (d < 0 ? 1 : -1)); });

/* ---------- equipe e semanas ---------- */
$('#lista').innerHTML = [
  ['Elizangela Pimenta', 'elizangela_pimenta_e_equipe', 'logo'],
  ['Giovanna Marcela', 'giovanna.marcela_', 'francesinha-preta'],
  ['Lavínia Helena', 'laviniahelena_nails', 'rosa-natural'],
  ['Eloize Inacio', 'eloizeinacio', 'pe-lavanda']
].map(([n, u, f]) => `<li><div><b>${n}</b><br><a href="https://www.instagram.com/${u}/" target="_blank" rel="noopener">@${u}</a></div><img src="img/${f}.webp" alt="" loading="lazy"></li>`).join('');
$('#semanas').innerHTML = [1, 2, 3, 4].map(s => `<div><small>${s}ª semana</small>${[0, 1, 2, 3, 4, 5, 6].map(d => `<i style="--n:${(s - 1) * 7 + d}"></i>`).join('')}</div>`).join('');

/* ---------- rolagem ---------- */
const olho = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vi'); olho.unobserve(e.target); } }), {threshold: .12, rootMargin: '0px 0px -6% 0px'});
document.querySelectorAll('.sobe,.galeria,.equipe li,.escorre,.semanas').forEach(e => olho.observe(e));

const visto = {};
const barra = new IntersectionObserver(es => {
  es.forEach(e => visto[e.target.className] = e.isIntersecting);
  $('#topo').classList.toggle('solto', !visto.hero);
  $('#fixo').classList.toggle('on', !visto.hero && !visto.agendar && !visto['']);
}, {rootMargin: '-68px 0px 0px 0px'});
document.querySelectorAll('.hero,.agendar,footer').forEach(e => barra.observe(e));
}
