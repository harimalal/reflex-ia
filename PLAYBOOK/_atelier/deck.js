
  const slides = Array.from(document.querySelectorAll('.slide'));
  const rail = document.getElementById('rail');
  const counter = document.getElementById('counter');
  let i = 0;
  slides.forEach((_, idx) => {
    const t = document.createElement('div');
    t.className = 'tick' + (idx === 0 ? ' active' : '');
    t.addEventListener('click', () => go(idx));
    rail.appendChild(t);
  });
  const ticks = Array.from(rail.children);
  function go(n) {
    if (n < 0 || n >= slides.length || n === i) return;
    slides[i].classList.remove('active'); ticks[i].classList.remove('active');
    i = n;
    const incoming = slides[i];
    incoming.classList.remove('active'); void incoming.offsetWidth; incoming.classList.add('active');
    ticks[i].classList.add('active');
    counter.textContent = String(i + 1).padStart(2, '0') + ' / ' + String(slides.length).padStart(2, '0');
    document.getElementById('prev').disabled = i === 0;
    document.getElementById('next').disabled = i === slides.length - 1;
  }
  document.getElementById('next').addEventListener('click', () => go(i + 1));
  document.getElementById('prev').addEventListener('click', () => go(i - 1));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); go(i + 1); }
    if (e.key === 'ArrowLeft') go(i - 1);
  });
  document.getElementById('prev').disabled = true;counter.textContent='01 / '+String(slides.length).padStart(2,'0');
