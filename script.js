// NAV SCROLL
window.addEventListener('scroll', () => {
  document.getElementById('mainNav').classList.toggle('scrolled', scrollY > 80);
});

// FILTER
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    document.querySelectorAll('.card').forEach((card, i) => {
      const show = f === 'all' || card.dataset.category === f;
      if (show) {
        card.removeAttribute('data-hidden');
        card.style.transitionDelay = (i % 4) * 0.08 + 's';
      } else {
        card.setAttribute('data-hidden', 'true');
      }
    });
  });
});

// SCROLL REVEAL
const obs = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) e.target.classList.add('visible');
}), { threshold: 0.08 });
document.querySelectorAll('.card, .testimonial-card').forEach((el, i) => {
  el.style.transitionDelay = (i % 4) * 0.1 + 's';
  obs.observe(el);
});

// LIGHTBOX
const lb = document.getElementById('lightbox');
const lbImg = document.getElementById('lightboxImg');
const lbName = document.getElementById('lightboxName');
const lbTag = document.getElementById('lightboxTag');

document.querySelectorAll('.card-action').forEach(btn => {
  btn.addEventListener('click', e => {
    e.stopPropagation();
    const card = btn.closest('.card');
    lbImg.src = card.querySelector('img').src;
    lbName.textContent = card.dataset.name;
    lbTag.textContent = card.dataset.tag;
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
});

function closeLb() {
  lb.classList.remove('open');
  document.body.style.overflow = '';
}
document.getElementById('lightboxClose').addEventListener('click', closeLb);
lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLb(); });

// COUNTERS
const cObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting && !e.target.dataset.done) {
      e.target.dataset.done = '1';
      const target = +e.target.dataset.target;
      let curr = 0;
      const interval = setInterval(() => {
        curr += target / 120;
        if (curr >= target) { curr = target; clearInterval(interval); }
        e.target.textContent = Math.floor(curr).toLocaleString() + (target >= 100 ? '+' : '');
      }, 16);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.stat-num[data-target]').forEach(el => {
  el.style.background = 'linear-gradient(90deg,#c9a84c 0%,#e8c97a 50%,#c9a84c 100%)';
  el.style.backgroundSize = '200% auto';
  el.style.webkitBackgroundClip = 'text';
  el.style.webkitTextFillColor = 'transparent';
  el.style.animation = 'shimmer 3s linear infinite';
  cObs.observe(el);
});

// NEWSLETTER
function subscribeEmail() {
  const input = document.getElementById('emailInput');
  const msg = document.getElementById('subMsg');
  if (input.value && input.value.includes('@')) {
    msg.textContent = '✦ Welcome to the inner circle. Expect the extraordinary.';
    msg.style.color = 'var(--gold)';
    msg.style.opacity = '1';
    input.value = '';
    setTimeout(() => msg.style.opacity = '0', 5000);
  } else {
    msg.textContent = 'Please enter a valid email address.';
    msg.style.color = '#e07070';
    msg.style.opacity = '1';
    setTimeout(() => msg.style.opacity = '0', 3000);
  }
}
document.getElementById('emailInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') subscribeEmail();
});
