// Facteurs par rapport à l'unité de base (mètre et kilogramme)
const unites = {
  longueur: { km: 1000, m: 1, cm: 0.01, mm: 0.001 },
  masse: { t: 1000, kg: 1, g: 0.001, mg: 0.000001 },
  temperature: { '°C': 1, '°F': 1, K: 1 }
};
const valeur = document.getElementById('valeur');
const de = document.getElementById('de');
const vers = document.getElementById('vers');
const resultat = document.getElementById('resultat');
let categorie = 'longueur';

function changerCategorie(cat) {
  categorie = cat;
  [de, vers].forEach((liste, i) => {
    liste.innerHTML = '';
    Object.keys(unites[cat]).forEach(u => liste.add(new Option(u, u)));
    liste.selectedIndex = i;
  });
  document.querySelectorAll('#onglets button').forEach(b => b.classList.toggle('actif', b.dataset.cat === cat));
  convertir();
}

// Températures : on passe par le Kelvin
function versKelvin(v, u) {
  if (u === '°C') return v + 273.15;
  if (u === '°F') return (v - 32) * 5 / 9 + 273.15;
  return v;
}
function depuisKelvin(k, u) {
  if (u === '°C') return k - 273.15;
  if (u === '°F') return (k - 273.15) * 9 / 5 + 32;
  return k;
}

function convertir() {
  const saisie = valeur.value.trim().replace(',', '.');
  if (!saisie) { resultat.textContent = 'Saisissez une valeur'; return; }
  const v = Number(saisie);
  if (!Number.isFinite(v)) { resultat.textContent = 'Valeur non numérique'; return; }
  let r;
  if (categorie === 'temperature') {
    const k = versKelvin(v, de.value);
    if (k < -1e-9) { resultat.textContent = 'Impossible : sous le zéro absolu (0 K)'; return; }
    r = depuisKelvin(k, vers.value);
  } else {
    if (v < 0) { resultat.textContent = 'La valeur doit être positive'; return; }
    r = v * unites[categorie][de.value] / unites[categorie][vers.value];
  }
  // Deux décimales maximum
  const texte = r !== 0 && Math.abs(r) < 0.005 ? '≈ 0 (inférieur à 0,01)' : r.toLocaleString('fr-FR', { maximumFractionDigits: 2 });
  resultat.textContent = `${texte} ${vers.value}`;
}

document.getElementById('onglets').addEventListener('click', e => {
  if (e.target.dataset.cat) changerCategorie(e.target.dataset.cat);
});
valeur.addEventListener('input', convertir);
de.addEventListener('change', convertir);
vers.addEventListener('change', convertir);
document.getElementById('inverser').addEventListener('click', () => {
  [de.value, vers.value] = [vers.value, de.value];
  convertir();
});
changerCategorie('longueur');
