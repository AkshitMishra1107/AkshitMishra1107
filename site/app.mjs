import { examples } from './lab-data.mjs';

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

const form = document.querySelector('#query-form');
const editor = document.querySelector('#query');
const runButton = document.querySelector('#run-query');
const status = document.querySelector('#query-status');
const description = document.querySelector('#query-description');
const results = document.querySelector('#results');
const examplesGroup = document.querySelector('.examples');
const exampleButtons = [...examplesGroup.querySelectorAll('button')];
const queryTimeout = 3500;
let worker;
let ready = false;
let busy = false;
let timer;
let submittedQuery;

function setStatus(message, isError = false) {
  status.textContent = message;
  status.classList.toggle('error', isError);
}

function setBusy(isBusy) {
  busy = isBusy;
  runButton.disabled = busy || !ready;
  results.setAttribute('aria-busy', String(busy));
}

function showResults({ columns, rows, limited }) {
  setStatus(rows.length === 0 ? 'No rows matched.' :
    `${limited ? 'Showing the first ' : ''}${rows.length} ${rows.length === 1 ? 'row' : 'rows'}`);
  if (!rows.length) return;

  const scroller = document.createElement('div');
  scroller.className = 'result-table';
  scroller.tabIndex = 0;
  scroller.setAttribute('role', 'region');
  scroller.setAttribute('aria-label', 'Query result table');
  const table = document.createElement('table');
  const caption = table.createCaption();
  caption.className = 'sr-only';
  caption.textContent = 'SQLite query results';
  const headings = table.createTHead().insertRow();
  for (const column of columns) {
    const header = document.createElement('th');
    header.textContent = column;
    header.scope = 'col';
    headings.append(header);
  }
  const body = table.createTBody();
  for (const row of rows) {
    const output = body.insertRow();
    for (const value of row) {
      output.insertCell().textContent = value instanceof Uint8Array ?
        `BLOB (${value.length} bytes)` : String(value ?? 'NULL');
    }
  }
  scroller.append(table);
  results.replaceChildren(scroller);
}

function startWorker(runStarter = false) {
  ready = false;
  setBusy(false);
  worker = new Worker(new URL('./sql-worker.js', import.meta.url));
  worker.addEventListener('message', ({ data }) => {
    if ('ready' in data) {
      ready = data.ready;
      setBusy(false);
      if (data.error) setStatus(data.error, true);
      else if (runStarter) submitQuery();
      return;
    }
    clearTimeout(timer);
    setBusy(false);
    if (editor.value.trim() !== submittedQuery) {
      setStatus('Run the edited query to see results.');
      return;
    }
    if (data.error) setStatus(data.error, true);
    else showResults(data.result);
  });
  worker.addEventListener('error', () => {
    clearTimeout(timer);
    ready = false;
    setBusy(false);
    setStatus('The SQLite engine could not load. Refresh to try again.', true);
  });
}

function submitQuery() {
  if (!ready || busy) return;
  submittedQuery = editor.value.trim();
  if (!submittedQuery) {
    setStatus('Enter a SQL query to run.', true);
    editor.focus();
    return;
  }
  results.replaceChildren();
  setBusy(true);
  setStatus('Running query…');
  timer = setTimeout(() => {
    worker.terminate();
    setStatus('This query took too long. Try using fewer rows or a smaller join.', true);
    startWorker();
  }, queryTimeout);
  worker.postMessage({ query: submittedQuery });
}

function loadExample(button) {
  const example = examples[button.dataset.example];
  editor.value = example.query;
  description.textContent = example.explanation;
  for (const choice of exampleButtons) choice.setAttribute('aria-pressed', String(choice === button));
}

examplesGroup.addEventListener('click', ({ target }) => {
  const button = target.closest('button[data-example]');
  if (!button) return;
  loadExample(button);
  submitQuery();
});

form.addEventListener('submit', event => {
  event.preventDefault();
  submitQuery();
});
editor.addEventListener('keydown', event => {
  if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
    event.preventDefault();
    submitQuery();
  }
});
editor.addEventListener('input', () => {
  for (const choice of exampleButtons) choice.setAttribute('aria-pressed', 'false');
  description.textContent = 'Edited query';
  results.replaceChildren();
  if (ready) setStatus('Run the edited query to see results.');
});

loadExample(exampleButtons[0]);
if ('Worker' in window) startWorker(true);
else setStatus('This browser cannot start SQLite. Open the lab in a browser with Web Worker support.', true);
