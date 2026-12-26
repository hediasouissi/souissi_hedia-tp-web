const options = ['Pierre', 'Feuille', 'Ciseaux'];
const bat = { Pierre: 'Ciseaux', Feuille: 'Pierre', Ciseaux: 'Feuille' }; // ce que bat chaque choix
const boutons = document.querySelectorAll('#choix button');
const resultat = document.getElementById('resultat');
const historique = document.getElementById('historique');
let joueur = 0, ordi = 0;

function afficherScores() {
  document.getElementById('sj').textContent = joueur;
  document.getElementById('so').textContent = ordi;
}

function jouer(choix) {
  const choixOrdi = options[Math.floor(Math.random() * 3)];
  let message;
  if (choix === choixOrdi) message = 'Égalité';
  else if (bat[choix] === choixOrdi) { message = 'Vous avez gagné'; joueur++; }
  else { message = 'Vous avez perdu'; ordi++; }
  afficherScores();

  const detail = `Vous : ${choix}, ordinateur : ${choixOrdi}. ${message}`;
  resultat.textContent = detail;
  const li = document.createElement('li');
  li.textContent = detail;
  historique.prepend(li);

  if (joueur === 5 || ordi === 5) {
    resultat.textContent += joueur === 5 ? ' 🏆 Victoire finale !' : ' 💻 Défaite finale !';
    boutons.forEach(b => b.disabled = true);
    document.getElementById('reset').textContent = 'Nouvelle partie';
  }
  // Relance l'animation
  resultat.classList.remove('anim');
  void resultat.offsetWidth;
  resultat.classList.add('anim');
}

boutons.forEach(b => b.addEventListener('click', () => jouer(b.dataset.c)));
document.getElementById('reset').addEventListener('click', e => {
  joueur = ordi = 0;
  afficherScores();
  historique.innerHTML = '';
  resultat.textContent = 'Choisissez votre coup.';
  boutons.forEach(b => b.disabled = false);
  e.target.textContent = 'Réinitialiser';
});
