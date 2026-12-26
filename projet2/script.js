const $ = id => document.getElementById(id);
document.documentElement.classList.add('js');

function appliquerTheme(sombre) {
  document.body.classList.toggle('sombre', sombre);
  $('theme').textContent = sombre ? 'Mode clair' : 'Mode sombre';
}
appliquerTheme(localStorage.getItem('theme') === 'sombre');
$('theme').addEventListener('click', () => {
  const sombre = !document.body.classList.contains('sombre');
  appliquerTheme(sombre);
  localStorage.setItem('theme', sombre ? 'sombre' : 'clair');
});


$('burger').addEventListener('click', () => {
  const ouvert = $('nav').classList.toggle('ouvert');
  $('burger').setAttribute('aria-expanded', ouvert);
});
$('nav').addEventListener('click', () => {
  $('nav').classList.remove('ouvert');
  $('burger').setAttribute('aria-expanded', false);
});

// Retour en haut
window.addEventListener('scroll', () => $('haut').classList.toggle('visible', scrollY > 400));
$('haut').addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));


const observateur = new IntersectionObserver(entrees => {
  entrees.forEach(e => e.isIntersecting && e.target.classList.add('vu'));
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(s => observateur.observe(s));

$('form').addEventListener('submit', e => {
  e.preventDefault();
  const champs = [$('nom'), $('email'), $('message')];
  const erreurs = champs.filter(c => !c.value.trim());
  const email = $('email').value.trim();
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) erreurs.push($('email'));
  champs.forEach(c => c.classList.toggle('invalide', erreurs.includes(c)));
  if (erreurs.length) {
    $('retour').textContent = 'Remplissez tous les champs avec un email valide.';
    erreurs[0].focus();
    return;
  }
  $('retour').textContent = 'Formulaire validé. (Démonstration : aucun message n’est envoyé.)';
  e.target.reset();
});