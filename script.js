const menuButton = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
const navLinks = [...document.querySelectorAll('.main-nav a')];

menuButton?.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

navLinks.forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));

const sections = [...document.querySelectorAll('main section[id]')];
const observerNav = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
  });
}, { rootMargin: '-45% 0px -48% 0px', threshold: 0 });
sections.forEach(section => observerNav.observe(section));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: .12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

const modalData = {
  'project-novacare': {
    title: 'NovaCare — Système de Gestion Médicale Zero-Trust',
    subtitle: 'Santé numérique — sécurité, données patients et workflow hospitalier',
    tags: ['React 19', 'TypeScript', 'Vite', 'Node.js 22', 'Express 5', 'Prisma 6', 'PostgreSQL 16', 'Redis 7', 'Docker', 'JWT', 'AES-256'],
    text: 'NovaCare est une plateforme de gestion médicale hospitalière conçue autour d’une approche Zero-Trust. Elle combine cinq espaces métiers, la protection des données sensibles, la traçabilité des accès et un workflow de triage et de consultation.',
    points: [
      'Contrôle d’accès RBAC avec 5 rôles : administrateur, secrétaire, médecin, infirmière et patient.',
      'Chiffrement AES-256 des données médicales sensibles stockées en PostgreSQL.',
      'Authentification JWT Dual-Token avec access token court et refresh token géré via Redis.',
      'Audit logs avec traçabilité des accès, modifications, adresse IP et horodatage.',
      'Workflow de triage : constantes vitales, évaluation de l’urgence, file d’attente et affectation des médecins.',
      'Frontend React 19 + TypeScript + Vite et backend Node.js / Express 5 / Prisma.',
      'Orchestration Docker Compose de quatre services : frontend, backend, PostgreSQL et Redis.',
      'Documentation technique dédiée aux endpoints REST, au modèle Prisma et à la sécurité.'
    ],
    github: 'https://github.com/AriKode/NOVA-CARE',
    attribution: 'Dépôt actuel : AriKode/NOVA-CARE. Le README référence également Fokam07/NovaCare comme source d’origine.'
  },
  'project-ai': {
    title: 'Plateforme IA de recrutement & optimisation de CV',
    subtitle: 'Projet Fullstack — IA, produit et recrutement',
    tags: ['Next.js', 'React', 'Prisma', 'IA générative', 'Docker', 'GitHub Actions'],
    text: 'Plateforme conçue pour centraliser plusieurs usages liés au CV et au recrutement : création de profils, analyse de CV, adaptation à des offres, quiz et fonctionnalités assistées par IA.',
    points: [
      'Analyse des besoins métier et rédaction de User Stories.',
      'Architecture frontend/backend et conception de routes API.',
      'Intégration d’un LLM via API pour plusieurs scénarios métier.',
      'Modélisation et persistance des données avec Prisma.',
      'Authentification et gestion d’utilisateurs.',
      'Dockerisation et mise en place d’une pipeline CI/CD.',
      'Stratégie de tests initiée ; couverture à poursuivre et fiabiliser.'
    ]
  },
  'project-api': {
    title: 'API REST sécurisée de gestion de bibliothèque',
    subtitle: 'Backend — architecture, sécurité et données',
    tags: ['Node.js', 'Express', 'Prisma', 'JWT', 'bcrypt', 'Zod', 'Swagger/OpenAPI', 'SQLite'],
    text: 'API REST destinée à gérer les utilisateurs, livres et emprunts avec une architecture séparant routes, contrôleurs, services et accès aux données.',
    points: [
      'Authentification JWT avec refresh tokens et mots de passe hachés.',
      'Rôles utilisateur/admin et middleware d’autorisation.',
      'Validation des entrées avec Zod.',
      'Sécurisation avec Helmet, CORS, rate limiting et cookies HttpOnly.',
      'Gestion centralisée des erreurs.',
      'Documentation OpenAPI / Swagger initiée.'
    ]
  },
  'project-mobile': {
    title: 'Application mobile Android avec Capacitor',
    subtitle: 'Web-to-mobile — build et automatisation',
    tags: ['Next.js', 'Capacitor', 'Android SDK', 'Gradle', 'Docker', 'GitHub Actions'],
    text: 'Projet de transformation d’une application Next.js en application Android, avec mise en place des outils nécessaires à la génération et à l’automatisation des builds mobiles.',
    points: [
      'Intégration de Capacitor à une application web.',
      'Configuration Android SDK et Gradle.',
      'Génération d’APK Android.',
      'Automatisation du processus de build.',
      'Utilisation de Docker et GitHub Actions dans le workflow.'
    ]
  },
  'project-food': {
    title: 'Foodtruck Paradise',
    subtitle: 'Frontend — React, TypeScript et composants',
    tags: ['React', 'TypeScript', 'Vite', 'CSS'],
    text: 'Application frontend permettant de mettre en pratique une architecture React composée de plusieurs composants et fonctionnalités interactives.',
    points: [
      'Création de composants réutilisables.',
      'Manipulation de l’état et des interactions utilisateur.',
      'Organisation du code sous React et TypeScript.',
      'Environnement de développement Vite.'
    ]
  },
  'project-moustass': {
    title: 'Missié Moustass — Architecture N-Tiers & Microservices',
    subtitle: 'MCCI Business School — architecture logicielle et modernisation',
    tags: ['Java', 'Spring Boot', 'React / Vue.js', 'MySQL', 'REST API', 'JWT / OAuth2', 'Docker', 'Kubernetes'],
    text: 'Projet académique réalisé pendant la Licence CSI à MCCI Business School à l’île Maurice. Le travail consistait à repenser l’application initiale Missié Moustass : d’abord par un portage Web en architecture N-Tiers, puis par l’étude d’une évolution vers des microservices plus scalables et résilients.',
    points: [
      'Analyse de l’architecture existante et représentation UML.',
      'Séparation en couches présentation, métier et persistance.',
      'Frontend Web en React/Vue.js, API REST Spring Boot/Java et MySQL.',
      'Étude de l’authentification sécurisée via JWT ou OAuth2.',
      'Découpage envisagé en services : authentification, stockage vocal, chiffrement/intégrité, paiement et API Gateway.',
      'Réflexion sur Docker, Kubernetes, monitoring, logs, scalabilité et communications interservices.',
      'Projet réalisé dans le cadre de l’enseignement de Dr Didier Samfat.'
    ]
  },
  'project-java': {
    title: 'Système de gestion de restaurant en Java',
    subtitle: 'Programmation orientée objet',
    tags: ['Java 17', 'Maven', 'POO', 'Interfaces', 'Polymorphisme'],
    text: 'Projet académique Java consacré à la modélisation d’un restaurant, de ses éléments de menu, clients, commandes et règles de calcul.',
    points: [
      'Organisation en packages et projet Maven.',
      'Interface MenuItem et classes spécialisées.',
      'Encapsulation, héritage et polymorphisme.',
      'Gestion de commandes et logique de calcul : montant, rabais, taxes et facturation.',
      'Utilisation d’énumérations pour certaines règles métier.'
    ]
  }
};

const modal = document.getElementById('project-modal');
const modalContent = document.getElementById('modal-content');
let lastFocused = null;

function openModal(key) {
  const data = modalData[key];
  if (!data) return;
  lastFocused = document.activeElement;
  modalContent.innerHTML = `
    <div class="section-kicker">${data.subtitle}</div>
    <h2 id="modal-title">${data.title}</h2>
    <div class="tags">${data.tags.map(tag => `<span>${tag}</span>`).join('')}</div>
    <p>${data.text}</p>
    <h3>Ce que ce projet démontre</h3>
    <ul>${data.points.map(point => `<li>${point}</li>`).join('')}</ul>
    <p class="github-project-link"><a href="${data.github || 'https://github.com/AriKode'}" target="_blank" rel="noopener noreferrer">Voir lien GITHUB <span>→</span></a></p>
    ${data.attribution ? `<p class="project-attribution">${data.attribution}</p>` : ''}`;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  modal.querySelector('.modal-close').focus();
}

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  lastFocused?.focus();
}

document.querySelectorAll('[data-modal]').forEach(button => {
  button.addEventListener('click', () => openModal(button.dataset.modal));
});
document.querySelectorAll('[data-close-modal]').forEach(el => el.addEventListener('click', closeModal));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && modal.classList.contains('open')) closeModal();
});

document.getElementById('year').textContent = new Date().getFullYear();
