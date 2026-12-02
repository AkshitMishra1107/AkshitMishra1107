const filterGroup = document.querySelector('.filters');
const filterButtons = [...filterGroup.querySelectorAll('button')];
const projects = [...document.querySelectorAll('[data-categories]')];
const filterStatus = document.querySelector('#filter-status');
filterGroup.hidden = false;
filterGroup.addEventListener('click', ({ target }) => {
  const button = target.closest('button[data-filter]');
  if (!button) return;
  const { filter } = button.dataset;
  for (const choice of filterButtons) choice.setAttribute('aria-pressed', String(choice === button));
  for (const project of projects) {
    project.hidden = filter !== 'all' && !project.dataset.categories.split(' ').includes(filter);
  }
  const count = projects.filter(project => !project.hidden).length;
  filterStatus.textContent = `${count} ${count === 1 ? 'project' : 'projects'} shown.`;
});
