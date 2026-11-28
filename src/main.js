import { simulate } from './simulator.js';
import { getOfflineModuleStatus } from './offline.js';

const $ = id => document.getElementById(id);
const scenario = $('scenario');
const severity = $('severity');
const timeline = $('timeline');

function log(title, msg) {
  const li = document.createElement('li');
  const span = document.createElement('span');
  span.textContent = title;
  li.append(span, document.createTextNode(msg));
  timeline.prepend(li);
}

$('runBtn').addEventListener('click', () => {
  const result = simulate(scenario.value, severity.value);

  $('impact').textContent = result.affected.toLocaleString();
  $('resourceTotal').textContent = result.resources;
  $('kits').textContent = Math.max(10, 60 - result.level * 8);
  $('water').textContent = Math.max(8, 40 - result.level * 5);
  $('medical').textContent = Math.max(5, 20 - result.level * 3);

  $('status').textContent = 'Simulated';
  $('statusNote').textContent = 'Demo result · not a real forecast';

  const circles = document.querySelectorAll('.impact-circle');

  circles.forEach((c, i) => {
    c.setAttribute('r', String(30 + result.level * 10 + i * 4));
    c.style.opacity = String(.45 + result.level * .18);
  });

  log(
    result.name,
    result.summary + ' Estimated impact: ' +
    result.affected + ' demo units.'
  );
});

$('resetBtn').addEventListener('click', () => {
  scenario.value = 'flood';
  severity.value = '2';

  $('impact').textContent = '—';
  $('resourceTotal').textContent = '120';
  $('kits').textContent = '60';
  $('water').textContent = '40';
  $('medical').textContent = '20';

  $('status').textContent = 'Ready';
  $('statusNote').textContent = 'Run to update';

  document.querySelectorAll('.impact-circle').forEach((c, i) => {
    c.setAttribute('r', i ? '34' : '44');
    c.style.opacity = i ? '.7' : '1';
  });

  timeline.innerHTML =
    '<li><span>System</span>Simulation reset.</li>';
});

$('offlineBtn').addEventListener('click', () => {
  const s = getOfflineModuleStatus();

  $('offlineStatus').hidden = false;
  $('offlineStatus').textContent = s.message;

  log('Offline Connect', s.label + ' module status displayed.');
});

log('System', 'Dashboard modules loaded.');
