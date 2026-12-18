// ===== Navbar scroll effect =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });

// ===== Mobile menu toggle =====
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');

function ouvrirMenu(ouvert) {
    navToggle.setAttribute('aria-expanded', String(ouvert));
    navLinks.classList.toggle('active', ouvert);
}

navToggle.addEventListener('click', () => ouvrirMenu(!navLinks.classList.contains('active')));

// Close menu when clicking a link
navbar.querySelectorAll('a').forEach(lien => {
    lien.addEventListener('click', () => ouvrirMenu(false));
});
document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navLinks.classList.contains('active')) {
        ouvrirMenu(false);
        navToggle.focus();
    }
});
document.addEventListener('click', event => {
    if (!navbar.contains(event.target)) ouvrirMenu(false);
});

// ===== Active nav link on scroll =====
const sections = [...document.querySelectorAll('main section[id]')];
const liens = [...navLinks.querySelectorAll('a')];

function actualiserMenu() {
    let section = sections.filter(item => item.getBoundingClientRect().top <= 110).pop();
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        section = sections[sections.length - 1];
    }
    const id = section?.id === 'universite' ? 'projets' : section?.id;
    liens.forEach(lien => lien.classList.toggle('active', lien.hash === '#' + id));
}

window.addEventListener('scroll', actualiserMenu, { passive: true });
actualiserMenu();

// Démonstration locale, sans appel au serveur de Scanizy.
const bouton = document.getElementById('change');
const exemple = document.getElementById('example-link');
let instagram = false;
bouton.addEventListener('click', () => {
    instagram = !instagram;
    exemple.firstChild.textContent = instagram ? 'Instagram ' : 'Prendre rendez-vous ';
    bouton.textContent = instagram ? 'Rétablir la réservation' : 'Remplacer la réservation par Instagram';
});
