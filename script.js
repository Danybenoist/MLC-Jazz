// ===== Thème clair/sombre avec persistance =====
const body = document.body;
const themeBtn = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('mlc_theme');

if (savedTheme) body.setAttribute('data-theme', savedTheme);
updateThemeButton();

themeBtn.addEventListener('click', () => {
  const next = body.dataset.theme === 'dark' ? 'light' : 'dark';
  body.setAttribute('data-theme', next);
  localStorage.setItem('mlc_theme', next);
  updateThemeButton();
});

function updateThemeButton(){
  themeBtn.textContent = body.dataset.theme === 'dark' ? '☀️' : '🌙';
  themeBtn.setAttribute('aria-label', body.dataset.theme === 'dark' ? 'Basculer en thème clair' : 'Basculer en thème sombre');
}

// ===== Menu mobile =====
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
navToggle.addEventListener('click', () => {
  const open = navMenu.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(open));
});

// ===== Apparitions au scroll =====
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add('revealed');
      observer.unobserve(e.target);
    }
  })
},{threshold:0.15});

document.querySelectorAll('.reveal, .events li, .info-block, .card').forEach(el=>observer.observe(el));

// ===== Formulaire de réservation (démo) =====
const form = document.getElementById('bookingForm');
const msg = document.getElementById('formMsg');

form.addEventListener('submit', (e)=>{
  e.preventDefault();
  if(!form.checkValidity()){
    msg.textContent = "Merci de compléter tous les champs obligatoires.";
    return;
  }
  const data = Object.fromEntries(new FormData(form).entries());
  const resume = `${data.name} (${data.phone}) — ${data.guests} pers. le ${data.date} à ${data.time}`;
  msg.textContent = `Merci ! Demande reçue : ${resume}. (Confirmation simulée)`;
  form.reset();
});

// ===== Année courante =====
document.getElementById('year').textContent = new Date().getFullYear();
