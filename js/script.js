// Basic interactions: menu toggle, year insert, modal for projects, simple animations, contact handler
document.addEventListener('DOMContentLoaded', () => {
  // Menu toggle for small screens
  const menuBtn = document.getElementById('menuBtn');
  const nav = document.getElementById('nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      const shown = nav.style.display === 'flex';
      nav.style.display = shown ? '' : 'flex';
    });
    // close nav on link click (mobile)
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      if (window.innerWidth < 800) nav.style.display = '';
    }));
  }

  // Insert year
  const y = new Date().getFullYear();
  document.querySelectorAll('#year, #year-about, #year-contact').forEach(el => { if(el) el.textContent = y; });

  // Project modal
  const modal = document.getElementById('modal');
  const modalImg = document.getElementById('modalImg');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalView = document.getElementById('modalView');
  const modalClose = document.getElementById('modalClose');

  document.querySelectorAll('.card').forEach(card => {
    const btn = card.querySelector('.card-btn');
    if(!btn) return;
    btn.addEventListener('click', () => {
      const raw = card.dataset.project;
      if(!raw) return;
      let data;
      try { data = JSON.parse(raw); } catch { data = null; }
      modalImg.src = data && data.img ? data.img : 'images/project1.jpg';
      modalImg.alt = data && data.title ? data.title : 'Project';
      modalTitle.textContent = data && data.title ? data.title : 'Project';
      modalDesc.textContent = data && data.desc ? data.desc : '';
      modalView.href = '#'; // replace with real project link if you have one
      modal.setAttribute('aria-hidden','false');
    });
  });

  if(modalClose) modalClose.addEventListener('click', () => modal.setAttribute('aria-hidden','true'));
  if(modal) modal.addEventListener('click', (e)=> { if(e.target === modal) modal.setAttribute('aria-hidden','true'); });

  // Simple scroll reveal using IntersectionObserver
  const reveals = document.querySelectorAll('.card, .about-card, .hero-text, .hero-card');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if(e.isIntersecting) {
        e.target.style.transform = 'translateY(0)';
        e.target.style.opacity = '1';
        io.unobserve(e.target);
      }
    });
  }, {threshold: 0.12});
  reveals.forEach(el => {
    el.style.transform = 'translateY(18px)';
    el.style.opacity = '0';
    el.style.transition = 'all .6s cubic-bezier(.2,.9,.2,1)';
    io.observe(el);
  });

  // Contact form (client-side demo)
  const form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit', e => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();
      const msg = document.getElementById('formMsg');
      if(!name || !email || !message){ msg.textContent = 'Please fill all fields.'; return; }
      // Demo: show success (no backend)
      msg.textContent = 'Thanks! Message recorded (demo).';
      form.reset();
    });
  }

});
