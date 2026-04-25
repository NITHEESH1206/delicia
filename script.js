/* ===== Loader ===== */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.style.opacity = '0';
    setTimeout(() => loader.style.display = 'none', 700);
  }, 1400);

  // AOS init
  if (window.AOS) {
    AOS.init({
      duration: 900,
      easing: 'ease-out-cubic',
      once: true,
      offset: 80,
    });
  }
});

/* ===== Navbar scroll effect ===== */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');

  // Top button
  const topBtn = document.getElementById('topBtn');
  if (window.scrollY > 600) topBtn.classList.add('show');
  else topBtn.classList.remove('show');
});

document.getElementById('topBtn').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ===== Mobile menu ===== */
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const closeBtn = document.getElementById('closeBtn');

menuBtn.addEventListener('click', () => mobileMenu.classList.add('open'));
closeBtn.addEventListener('click', () => mobileMenu.classList.remove('open'));
document.querySelectorAll('.mob-link, #mobileMenu .btn-gold').forEach(l =>
  l.addEventListener('click', () => mobileMenu.classList.remove('open'))
);

/* ===== Menu Data ===== */
const menuData = {
  starters: [
    { name: "Chicken Wings", desc: "Glazed crispy wings tossed in smoky chili.", price: "₹260",
      img: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=400&q=80" },
    { name: "Tandoori Chicken", desc: "Yogurt-marinated, clay-oven fired half chicken.", price: "₹360",
      img: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=400&q=80" },
    { name: "Paneer Tikka", desc: "Charred cottage cheese in spiced tandoor marinade.", price: "₹240",
      img: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=400&q=80" },
    { name: "Chilly Beef", desc: "Kerala-style stir-fried beef with bell peppers.", price: "₹290",
      img: "https://images.pexels.com/photos/675951/pexels-photo-675951.jpeg?auto=compress&cs=tinysrgb&w=400" },
    { name: "Prawn Roast", desc: "Spicy coastal prawns sautéed in coconut masala.", price: "₹320",
      img: "https://images.pexels.com/photos/725992/pexels-photo-725992.jpeg?auto=compress&cs=tinysrgb&w=400" },
    { name: "Veg Spring Rolls", desc: "Crispy rolls with garden vegetable filling.", price: "₹200",
      img: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=400&q=80" },
  ],
  main: [
    { name: "Fish Mango Curry", desc: "Kingfish in tangy raw-mango coconut gravy.", price: "₹320",
      img: "https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=400" },
    { name: "Butter Chicken", desc: "Tandoor chicken in silky tomato-butter velvet.", price: "₹340",
      img: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=400&q=80" },
    { name: "Kerala Beef Fry", desc: "Slow-cooked beef with curry leaves & coconut chips.", price: "₹310",
      img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=400&q=80" },
    { name: "Chicken Biriyani", desc: "Aromatic Malabar dum biriyani with saffron rice.", price: "₹300",
      img: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=400&q=80" },
    { name: "Mutton Korma", desc: "Slow-simmered mutton in cashew & yogurt gravy.", price: "₹390",
      img: "https://images.unsplash.com/photo-1545247181-516773cae754?auto=format&fit=crop&w=400&q=80" },
    { name: "Veg Kuruma", desc: "Mixed vegetables in fragrant Kerala-style coconut curry.", price: "₹220",
      img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=400&q=80" },
  ],
  desserts: [
    { name: "Kunafa", desc: "Crisp kataifi layered with cheese & rose syrup.", price: "₹280",
      img: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=400&q=80" },
    { name: "Gulab Jamun", desc: "Warm milk dumplings in saffron-cardamom syrup.", price: "₹150",
      img: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=400&q=80" },
    { name: "Payasam", desc: "Traditional Kerala milk pudding with vermicelli.", price: "₹180",
      img: "https://images.unsplash.com/photo-1505253758473-96b7015fcd40?auto=format&fit=crop&w=400&q=80" },
    { name: "Umm Ali", desc: "Egyptian bread pudding with nuts and cream.", price: "₹250",
      img: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=400&q=80" },
  ],
  drinks: [
    { name: "Royal Falooda", desc: "Rose vermicelli, basil pearls, ice cream.", price: "₹220",
      img: "https://images.pexels.com/photos/3727250/pexels-photo-3727250.jpeg?auto=compress&cs=tinysrgb&w=400" },
    { name: "Sulaimani", desc: "Spiced Kerala black tea with lemon & cardamom.", price: "₹80",
      img: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&w=400&q=80" },
    { name: "Mango Lassi", desc: "Chilled yogurt blended with Alphonso mango.", price: "₹180",
      img: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=400&q=80" },
    { name: "Fresh Lime Soda", desc: "Sparkling lime with mint and a hint of salt.", price: "₹120",
      img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=400&q=80" },
  ],
};

const menuList = document.getElementById('menuList');
const tabs = document.querySelectorAll('.menu-tab');

function renderMenu(cat) {
  menuList.innerHTML = '';
  menuData[cat].forEach((it, i) => {
    const el = document.createElement('div');
    el.className = 'menu-item';
    el.style.animationDelay = `${i * 0.07}s`;
    el.innerHTML = `
      <div class="mi-img"><img src="${it.img}" alt="${it.name}" /></div>
      <div class="mi-body">
        <div class="mi-head">
          <span class="mi-title">${it.name}</span>
          <span class="mi-dots"></span>
          <span class="mi-price">${it.price}</span>
        </div>
        <p class="mi-desc">${it.desc}</p>
      </div>
    `;
    menuList.appendChild(el);
  });
}
renderMenu('starters');

tabs.forEach(t => t.addEventListener('click', () => {
  tabs.forEach(x => x.classList.remove('active'));
  t.classList.add('active');
  renderMenu(t.dataset.cat);
}));

/* ===== Smooth in-page scroll for anchor links (offset for navbar) ===== */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if (href.length > 1) {
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const top = target.getBoundingClientRect().top + window.scrollY - 70;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }
  });
});

/* ===== Subtle parallax for hero bg ===== */
const heroBg = document.querySelector('.hero-bg');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (heroBg && y < window.innerHeight) {
    heroBg.style.transform = `translateY(${y * 0.3}px) scale(1.08)`;
  }
});

/* ===== Premium cursor follower (desktop only) ===== */
if (window.matchMedia('(pointer: fine)').matches) {
  const cursor = document.createElement('div');
  cursor.className = 'cursor-glow';
  document.body.appendChild(cursor);

  let mx = 0, my = 0, cx = 0, cy = 0;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
  function loop() {
    cx += (mx - cx) * 0.12;
    cy += (my - cy) * 0.12;
    cursor.style.transform = `translate(${cx - 150}px, ${cy - 150}px)`;
    requestAnimationFrame(loop);
  }
  loop();
}

/* ===== Tilt effect on dish & service cards ===== */
document.querySelectorAll('.dish-card, .service-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5;
    const y = (e.clientY - r.top) / r.height - .5;
    card.style.transform = `translateY(-8px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/* ===== Reveal sections on scroll for extra polish ===== */
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(en => {
    if (en.isIntersecting) en.target.classList.add('in-view');
  });
}, { threshold: 0.12 });
document.querySelectorAll('section').forEach(s => revealObs.observe(s));
