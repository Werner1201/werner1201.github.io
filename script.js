// Links diretos para estudos de caso, inclusive ao navegar com Voltar e Avançar.
const projects = document.querySelectorAll('.work details');
const ids = ['notasfree', 'hybrid-harness', 'bancada'];
projects.forEach((project, i) => {
  project.id = ids[i];
  project.addEventListener('keydown', event => {
    if (event.key === 'Escape' && project.open) {
      project.open = false;
      project.querySelector('summary').focus();
    }
  });
});
function openFromHash() {
  const selected = Array.from(projects).find(el => el.id === location.hash.slice(1));
  if (selected) {
    selected.open = true;
    selected.scrollIntoView({block:'start'});
  }
}
window.addEventListener('hashchange', openFromHash);
openFromHash();
