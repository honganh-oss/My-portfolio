// light / dark theme toggle (starts from system preference, not persisted)
(function(){
  const toggle = document.getElementById('themeToggle');
  if(!toggle) return;
  toggle.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
  });
})();

// toggle an inline site preview (one panel per work item, found via aria-controls)
function toggleEmbed(e, el){
  e.preventDefault();
  const panel = document.getElementById(el.getAttribute('aria-controls'));
  if(!panel) return;
  if(!el.dataset.label) el.dataset.label = el.textContent.trim(); // remember original label once
  const frame = panel.querySelector('iframe');
  if(!frame.src) frame.src = frame.dataset.src; // lazy-load on first open
  const open = panel.classList.toggle('open');
  el.setAttribute('aria-expanded', open);
  el.textContent = open ? 'Hide preview ↑' : el.dataset.label;
  if(open) panel.scrollIntoView({ behavior:'smooth', block:'nearest' });
}

function updateClock(){
  const el = document.getElementById('clock');
  if(!el) return;
  const now = new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Ho_Chi_Minh', hour: '2-digit', minute:'2-digit' });
  el.textContent = 'Hanoi - ' + now;
}
updateClock();
setInterval(updateClock, 1000*30);

// scroll progress bar
const progress = document.getElementById('progress');
window.addEventListener('scroll', () => {
  const h = document.documentElement;
  const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
  progress.style.width = scrolled + '%';
});

// nav + table-of-contents active link highlight
const sections = document.querySelectorAll('section, header');
const navTargets = document.querySelectorAll('.nav-pill a, .toc-item');
const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      const id = entry.target.getAttribute('id');
      navTargets.forEach(l => l.classList.remove('active'));
      document.querySelectorAll('[href="#' + id + '"]').forEach(l => {
        if(l.matches('.nav-pill a, .toc-item')) l.classList.add('active');
      });
    }
  });
}, { rootMargin: '-40% 0px -50% 0px' });
sections.forEach(s => { if(s.id) navObserver.observe(s); });

// ===== carousels / slide-like galleries (one per work item) =====
document.querySelectorAll('.carousel').forEach(initCarousel);
function initCarousel(root){
  const track = root.querySelector('.carousel-track');
  const dotsWrap = root.querySelector('.carousel-dots');
  const prev = root.querySelector('.carousel-btn.prev');
  const next = root.querySelector('.carousel-btn.next');
  if(!track || !dotsWrap) return;
  const slides = Array.from(track.children);

  // build dot indicators
  slides.forEach((_, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-label', 'Go to slide ' + (i + 1));
    if(i === 0) b.classList.add('active');
    b.addEventListener('click', () => scrollToSlide(i));
    dotsWrap.appendChild(b);
  });
  const dots = Array.from(dotsWrap.children);

  function scrollToSlide(i){
    track.scrollTo({ left: slides[i].offsetLeft - track.offsetLeft, behavior: 'smooth' });
  }
  function current(){
    // nearest slide to current scroll position (robust against the gap)
    const x = track.scrollLeft;
    let best = 0, bestDist = Infinity;
    slides.forEach((s, i) => {
      const d = Math.abs((s.offsetLeft - track.offsetLeft) - x);
      if(d < bestDist){ bestDist = d; best = i; }
    });
    return best;
  }
  function sync(){
    const idx = current();
    dots.forEach((d, i) => d.classList.toggle('active', i === idx));
    if(prev) prev.disabled = idx <= 0;
    if(next) next.disabled = idx >= slides.length - 1;
  }
  if(prev) prev.addEventListener('click', () => scrollToSlide(Math.max(0, current() - 1)));
  if(next) next.addEventListener('click', () => scrollToSlide(Math.min(slides.length - 1, current() + 1)));
  track.addEventListener('keydown', (e) => {
    if(e.key === 'ArrowRight'){ e.preventDefault(); scrollToSlide(Math.min(slides.length - 1, current() + 1)); }
    if(e.key === 'ArrowLeft'){ e.preventDefault(); scrollToSlide(Math.max(0, current() - 1)); }
  });
  let raf;
  track.addEventListener('scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(sync); });
  window.addEventListener('resize', sync);
  sync();
}

// email reveal + copy
function revealEmail(){
  const btn = document.getElementById('emailRevealBtn');
  const box = document.getElementById('emailReveal');
  if(box.classList.contains('show')){ box.classList.remove('show'); btn.textContent = 'Email me →'; return; }
  const email = 'honganh19807@gmail.com';
  box.innerHTML = `<a href="mailto:${email}">${email}</a><button class="copy-btn" onclick="copyEmail(this,'${email}')" title="Copy">⎘ copy</button>`;
  box.classList.add('show');
  btn.textContent = 'Hide ↑';
}
function copyEmail(btn, email){
  navigator.clipboard.writeText(email).then(() => {
    btn.textContent = '✓ copied'; btn.classList.add('copied');
    setTimeout(() => { btn.textContent = '⎘ copy'; btn.classList.remove('copied'); }, 2000);
  });
}

// scroll-reveal
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('in');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// expandable role cards: click, Enter or Space
function toggleRole(card){
  const open = card.classList.toggle('open');
  card.setAttribute('aria-expanded', open);
}
document.querySelectorAll('.role-card').forEach(card => {
  card.addEventListener('keydown', (e) => {
    if(e.target !== card) return;
    if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); toggleRole(card); }
  });
});
