{
const FONE = '5535999038617';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const zap = t => `https://wa.me/${FONE}?text=${encodeURIComponent(t)}`;

/* pedido pelo WhatsApp */
const form = $('#pedido');
function atualiza() {
  const f = new FormData(form), nome = f.get('nome').trim();
  $('#enviar').href = zap([
    `Olá! Vim pelo site e quero agendar ${f.get('servico').toLowerCase() || 'um horário'}.`,
    f.get('periodo') && `Prefiro ${f.get('periodo')}.`,
    nome && `Meu nome é ${nome}.`
  ].filter(Boolean).join(' '));
}
form.addEventListener('input', atualiza);
form.addEventListener('submit', e => { e.preventDefault(); $('#enviar').click(); });
$$('[data-servico]').forEach(a => a.addEventListener('click', () => { $('#servico').value = a.dataset.servico; atualiza(); }));
$$('[data-wa]').forEach(a => { a.href = zap('Olá! Vim pelo site e quero agendar um horário.'); a.target = '_blank'; a.rel = 'noopener'; });
atualiza();

/* galeria */
const fotos = $$('#galeria img'), dlg = $('#foto');
let qual = 0;
const mostra = i => {
  qual = (i + fotos.length) % fotos.length;
  const im = dlg.querySelector('img');
  im.src = fotos[qual].src; im.alt = fotos[qual].alt;
  dlg.querySelector('p').textContent = fotos[qual].alt;
};
$$('#galeria button').forEach((b, i) => b.addEventListener('click', () => { mostra(i); dlg.showModal(); }));
dlg.addEventListener('click', e => {
  if (e.target === dlg || e.target.closest('.fechar')) return dlg.close();
  const b = e.target.closest('[data-p]');
  if (b) mostra(qual + +b.dataset.p);
});
dlg.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') mostra(qual - 1); if (e.key === 'ArrowRight') mostra(qual + 1); });

/* entrada dos elementos ao rolar */
const olho = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('vi'); olho.unobserve(e.target); }
}), {threshold: .12});
$$('.sobe,article,.galeria button,.gel').forEach(e => olho.observe(e));

/* topo e botão fixo */
const visto = {};
const barra = new IntersectionObserver(es => {
  es.forEach(e => visto[e.target.className || 'rodape'] = e.isIntersecting);
  $('#topo').classList.toggle('solto', !visto.hero);
  $('#fixo').classList.toggle('on', !visto.hero && !visto.agendar && !visto.rodape);
}, {rootMargin: '-88px 0px 0px 0px'});
$$('.hero,.agendar,footer').forEach(e => barra.observe(e));
}
