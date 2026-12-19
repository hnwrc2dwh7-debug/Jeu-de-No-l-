const form = document.querySelector('#add-form');
const input = document.querySelector('#name');
const peopleList = document.querySelector('#people');
const count = document.querySelector('#count');
const empty = document.querySelector('#empty');
const error = document.querySelector('#error');
const draw = document.querySelector('#draw');
const resultEmpty = document.querySelector('#result-empty');
const resultContent = document.querySelector('#result-content');
const pairs = document.querySelector('#pairs');
const copy = document.querySelector('#copy');
let people = [];
let results = [];
function resetResults() { results = []; resultEmpty.hidden = false; resultEmpty.style.display = ''; resultContent.hidden = true; }
function render() {
  peopleList.replaceChildren();
  people.forEach((name, index) => {
    const li = document.createElement('li'); li.className = 'person';
    const avatar = document.createElement('span'); avatar.className = 'avatar'; avatar.textContent = name.charAt(0).toUpperCase();
    const label = document.createElement('span'); label.textContent = name;
    const remove = document.createElement('button'); remove.type = 'button'; remove.textContent = '×'; remove.setAttribute('aria-label', `Retirer ${name}`);
    remove.addEventListener('click', () => { people.splice(index, 1); resetResults(); render(); });
    li.append(avatar, label, remove); peopleList.append(li);
  });
  count.textContent = `${people.length} ${people.length > 1 ? 'PERSONNES' : 'PERSONNE'}`;
  empty.style.display = people.length ? 'none' : 'flex';
  draw.disabled = people.length < 2;
}
form.addEventListener('submit', event => {
  event.preventDefault(); const name = input.value.trim().replace(/\s+/g, ' ');
  if (!name) { error.textContent = 'Ajoutez un prénom pour continuer.'; return; }
  if (people.some(person => person.toLocaleLowerCase('fr') === name.toLocaleLowerCase('fr'))) { error.textContent = 'Ce prénom est déjà dans la liste. Ajoutez une initiale pour distinguer deux personnes.'; return; }
  people.push(name); input.value = ''; error.textContent = ''; resetResults(); render(); input.focus();
});
draw.addEventListener('click', () => {
  if (people.length < 2) return;
  const shuffled = [...people];
  for (let i = shuffled.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]; }
  results = shuffled.map((name, i) => [name, shuffled[(i + 1) % shuffled.length]]);
  pairs.replaceChildren();
  results.forEach(([giver, receiver]) => {
    const row = document.createElement('div'); row.className = 'pair';
    function makeName(name, recipient) { const wrap = document.createElement('div'); wrap.className = 'pair-name'; const icon = document.createElement('span'); icon.className = `avatar${recipient ? ' recipient' : ''}`; icon.textContent = name.charAt(0).toUpperCase(); const text = document.createElement('span'); text.textContent = name; wrap.append(icon, text); return wrap; }
    const arrow = document.createElement('span'); arrow.className = 'pair-arrow'; arrow.textContent = '→';
    row.append(makeName(giver, false), arrow, makeName(receiver, true)); pairs.append(row);
  });
  resultEmpty.style.display = 'none'; resultContent.hidden = false; draw.innerHTML = 'Refaire le tirage <span>✦</span>';
});
copy.addEventListener('click', async () => {
  const text = results.map(([giver, receiver]) => `${giver} offre à ${receiver}`).join('\n');
  try { await navigator.clipboard.writeText(text); copy.textContent = 'Résultats copiés !'; setTimeout(() => { copy.textContent = 'Copier les résultats ↗'; }, 2000); }
  catch { copy.textContent = 'Copie impossible sur ce navigateur'; }
});
render();
