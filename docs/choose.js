// Static classroom edition of the original Pokémon chooser.
// No Flask routes, database, or account required.
const baseUrl = 'https://pokeapi.co/api/v2';
const photoContainer = document.getElementById('photo-container');
const moveList = document.getElementById('move-list');
const typeList = document.getElementById('types');
const showButton = document.getElementById('show');
const removeButton = document.getElementById('remove');
const battleLink = document.getElementById('battle-link');
const input = document.getElementById('text');
const error = document.getElementById('error');
const fallbackMoves = ['tackle', 'quick-attack', 'scratch', 'slam'];

function clearSelection() {
  localStorage.removeItem('pokemon');
  photoContainer.replaceChildren();
  moveList.replaceChildren();
  typeList.replaceChildren();
  battleLink.hidden = true;
  error.textContent = '';
}

async function getPokemonData() {
  const name = input.value.trim().toLowerCase();
  if (!/^[a-z0-9-]{1,30}$/.test(name)) {
    error.textContent = 'Enter a Pokémon name (like pikachu) or number.';
    return;
  }
  showButton.disabled = true;
  clearSelection();
  error.textContent = 'Finding Pokémon...';
  try {
    const response = await fetch(`${baseUrl}/pokemon/${encodeURIComponent(name)}`);
    if (!response.ok) throw new Error('That Pokémon was not found.');
    const data = await response.json();
    const sprite = data.sprites?.other?.dream_world?.front_default ||
      data.sprites?.other?.['official-artwork']?.front_default ||
      data.sprites?.front_default;
    // Original code spliced moves twice, which changed the list on the second call.
    // Take a single slice and reuse the exact same moves for display and battle.
    const moves = data.moves.slice(0, 4).map(item => item.move.name);
    for (const move of fallbackMoves) {
      if (moves.length >= 4) break;
      if (!moves.includes(move)) moves.push(move);
    }
    const hp = Math.floor(Math.random() * 11) + 358;
    const selected = {name: data.name, sprite, hp, moves};
    localStorage.setItem('pokemon', JSON.stringify(selected));

    const heading = document.createElement('h2');
    heading.textContent = data.name;
    photoContainer.append(heading);
    if (sprite) {
      const image = document.createElement('img');
      image.src = sprite;
      image.alt = data.name;
      photoContainer.append(image);
    }
    const types = document.createElement('p');
    types.textContent = 'Type: ' + data.types.map(t => t.type.name).join(', ');
    typeList.append(types);
    const moveHeading = document.createElement('p');
    moveHeading.textContent = 'Moves: ' + moves.join(' • ');
    moveList.append(moveHeading);
    battleLink.hidden = false;
    error.textContent = '';
  } catch (err) {
    error.textContent = err.message || 'Could not load Pokémon. Check your connection.';
  } finally {
    showButton.disabled = false;
  }
}
showButton.addEventListener('click', getPokemonData);
input.addEventListener('keydown', event => {
  if (event.key === 'Enter') getPokemonData();
});
removeButton.addEventListener('click', () => { clearSelection(); input.value = ''; input.focus(); });
clearSelection();