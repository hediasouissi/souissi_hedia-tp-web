// Menu hamburger
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

function basculerMenu(ouvert) {
  nav.classList.toggle('ouvert', ouvert);
  burger.textContent = ouvert ? '✕' : '☰';
  burger.setAttribute('aria-expanded', ouvert);
  burger.setAttribute('aria-label', ouvert ? 'Fermer le menu' : 'Ouvrir le menu');
}
burger.addEventListener('click', () => basculerMenu(!nav.classList.contains('ouvert')));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => basculerMenu(false)));

// Réservation
const form = document.getElementById('formulaire');
const message = document.getElementById('message');
const champs = ['nom', 'date', 'heure', 'personnes'].map(id => document.getElementById(id));
const [nom, date, heure, personnes] = champs;

// Date du jour au format AAAA-MM-JJ (heure locale)
function aujourdhui() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}
date.min = aujourdhui();

function afficher(texte, classe, champ) {
  message.textContent = texte;
  message.className = classe;
  if (champ) {
    champ.classList.add('invalide');
    champ.focus();
  }
}

form.addEventListener('submit', e => {
  e.preventDefault();
  champs.forEach(c => c.classList.remove('invalide'));

  const vides = champs.filter(c => c.value.trim() === '');
  if (vides.length) {
    vides.forEach(c => c.classList.add('invalide'));
    return afficher('Veuillez remplir tous les champs.', 'erreur', vides[0]);
  }
  if (date.value < aujourdhui())
    return afficher('La date ne peut pas être passée.', 'erreur', date);
  if (new Date(date.value + 'T00:00').getDay() === 1)
    return afficher('Le restaurant est fermé le lundi.', 'erreur', date);
  if (heure.value < '12:00' || heure.value > '23:00')
    return afficher('Choisissez une heure entre 12:00 et 23:00.', 'erreur', heure);
  if (new Date(date.value + 'T' + heure.value) < new Date())
    return afficher('Cette heure est déjà passée.', 'erreur', heure);
  const n = Number(personnes.value);
  if (!Number.isInteger(n) || n < 1 || n > 12)
    return afficher('Indiquez entre 1 et 12 personnes.', 'erreur', personnes);

  const jour = date.value.split('-').reverse().join('/');
  afficher(`Merci ${nom.value.trim()} ! Table pour ${n} personne(s) le ${jour} à ${heure.value} confirmée.`, 'succes');
  form.reset();
});