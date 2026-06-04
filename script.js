// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
const btt = document.getElementById('btt');

window.addEventListener('scroll', function () {
  const y = window.scrollY;
  navbar.classList.toggle('scrolled', y > 60);
  btt.classList.toggle('show', y > 400);
});

// ===== MOBILE MENU =====
function toggleMob() {
  const menu = document.getElementById('mobMenu');
  const overlay = document.getElementById('mobOverlay');
  const ham = document.getElementById('hamburger');
  menu.classList.toggle('open');
  overlay.classList.toggle('show');
  ham.classList.toggle('open');
  document.body.style.overflow = menu.classList.contains('open') ? 'hidden' : '';
}

function closeMob() {
  document.getElementById('mobMenu').classList.remove('open');
  document.getElementById('mobOverlay').classList.remove('show');
  document.getElementById('hamburger').classList.remove('open');
  document.body.style.overflow = '';
}

// ===== FAQ TOGGLE =====
function toggleFaq(btn) {
  const item = btn.parentElement;
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
}

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(function (a) {
  a.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: top, behavior: 'smooth' });
    }
  });
});
