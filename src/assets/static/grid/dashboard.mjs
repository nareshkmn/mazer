import { result, selectRuns, averages } from './app.mjs';
const byId = id => document.getElementById(id);
const scenario = byId('scenario');
const outcome = byId('result');
let runs = [];
function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}
function render() {
  const shown = selectRuns(runs, scenario.value, outcome.value);
  const passing = shown.filter(run => result(run) === 'Pass').length;
  byId('metrics').replaceChildren(...[['Selected runs', shown.length], ['Within target', passing], ['For review', shown.length - passing]].map(([label, value]) => {
    const card = element('div', label, 'metric');
    card.append(element('strong', value));
    return card;
  }));
  const scale = Math.max(1, ...runs.map(run => run.settlingMs));
  byId('chart').replaceChildren(...averages(shown).map(([name, mean]) => {
    const row = element('div', undefined, 'barrow');
    const track = element('div', undefined, 'track');
    const bar = element('div', undefined, 'fill');
    bar.style.width = (100 * mean / scale) + '%';
    track.append(bar);
    row.append(element('span', name), track, element('strong', mean.toFixed(1)));
    return row;
  }));
  byId('runs').replaceChildren(...shown.map(run => {
    const row = element('tr');
    for (const value of [run.id, run.scenario, run.controller, run.settlingMs + ' ms', run.targetMs + ' ms']) row.append(element('td', value));
    const status = element('td');
    status.append(element('span', result(run), result(run).toLowerCase()));
    row.append(status);
    return row;
  }));
  byId('notice').textContent = shown.length ? 'Showing ' + shown.length + ' of ' + runs.length + ' runs.' : 'No matching runs. Reset the filters to see all runs.';
}
async function load() {
  try {
    const response = await fetch(new URL('./assets/static/grid/data.json', document.baseURI));
    if (!response.ok) throw new Error('Data unavailable');
    runs = await response.json();
    for (const name of new Set(runs.map(run => run.scenario))) scenario.add(new Option(name, name));
    render();
    scenario.onchange = outcome.onchange = render;
    byId('clear').onclick = () => { scenario.value = outcome.value = ''; render(); };
  } catch {
    byId('notice').textContent = 'Could not load the test runs. Check data.json and reload the page.';
  }
}
load();
