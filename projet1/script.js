const form = document.getElementById('form');
const champ = document.getElementById('champ');
const liste = document.getElementById('liste');
const erreur = document.getElementById('erreur');
let filtre = 'toutes';

// Chargement des tâches sauvegardées
let taches = [];
try { taches = JSON.parse(localStorage.getItem('taches')) || []; } catch (e) { taches = []; }

// Sauvegarde puis mise à jour de l'affichage
function actualiser() {
  localStorage.setItem('taches', JSON.stringify(taches));
  liste.innerHTML = '';
  taches
    .filter(t => filtre === 'toutes' || (filtre === 'terminees') === t.finie)
    .forEach(afficher);
  document.getElementById('compteur').textContent = `${taches.filter(t => !t.finie).length} tâche(s) restante(s)`;
}

// Création d'une ligne
function afficher(tache) {
  const li = document.createElement('li');
  li.classList.toggle('finie', tache.finie);
  const case_ = document.createElement('input');
  case_.type = 'checkbox';
  case_.checked = tache.finie;
  case_.addEventListener('change', () => { tache.finie = case_.checked; actualiser(); });
  const texte = document.createElement('span');
  texte.textContent = tache.texte; // textContent évite l'injection de code HTML
  li.append(case_, texte, bouton('✏️', 'Modifier', () => {
    const nouveau = prompt('Modifier la tâche :', tache.texte);
    if (nouveau === null) return;
    if (!nouveau.trim()) { erreur.textContent = 'Une tâche ne peut pas être vide.'; return; }
    tache.texte = nouveau.trim();
    actualiser();
  }), bouton('🗑️', 'Supprimer', () => {
    taches = taches.filter(t => t !== tache);
    actualiser();
  }));
  liste.append(li);
}

function bouton(icone, nom, action) {
  const b = document.createElement('button');
  b.textContent = icone;
  b.setAttribute('aria-label', nom);
  b.addEventListener('click', action);
  return b;
}

// Ajout : le formulaire gère le clic et la touche Entrée
form.addEventListener('submit', e => {
  e.preventDefault();
  const texte = champ.value.trim();
  erreur.textContent = texte ? '' : 'Veuillez saisir une tâche.';
  if (!texte) return;
  taches.push({ texte, finie: false });
  champ.value = '';
  actualiser();
});

document.getElementById('filtres').addEventListener('click', e => {
  if (!e.target.dataset.filtre) return;
  filtre = e.target.dataset.filtre;
  document.querySelectorAll('#filtres button').forEach(b => b.classList.toggle('actif', b === e.target));
  actualiser();
});

document.getElementById('vider').addEventListener('click', () => {
  taches = taches.filter(t => !t.finie);
  actualiser();
});

actualiser();
