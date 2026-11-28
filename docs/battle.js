// Static classroom edition. Original core idea: random opposing Pokémon,
// choose a move, then receive an automatic enemy counterattack.
class Pokemon {
  constructor(name, sprite, hp, moves) {
    this.name = name;
    this.sprite = sprite;
    this.hp = hp;
    this.fullhp = hp;
    this.moves = moves;
  }
}
const aiPkmList = [
  ['charizard',6,360,['flamethrower','dragon-claw','air-slash','slash']],
  ['blastoise',9,362,['surf','crunch','ice-punch','flash-cannon']],
  ['venusaur',3,364,['petal-blizzard','sludge-bomb','earthquake','body-slam']],
  ['alakazam',65,375,['mega-kick','psychic','psybeam','kinesis']],
  ['electabuzz',125,375,['thunder-punch','thunderbolt','quick-attack','swift']],
  ['dragonite',149,364,['hyper-beam','dragon-claw','fire-blast','body-slam']],
  ['wartortle',8,364,['surf','hydro-pump','bite','tackle']],
  ['charmeleon',5,364,['flamethrower','slash','fire-blast','rage']],
  ['ivysaur',2,364,['solar-beam','razor-leaf','poison-powder','leech-seed']],
  ['butterfree',12,364,['confusion','swift','sleep-powder','stun-spore']],
  ['beedrill',15,364,['pin-missile','fury-attack','string-shot','swords-dance']],
  ['pidgeot',18,364,['razor-wind','gust','sand-attack','whirlwind']]
];
const saved = JSON.parse(localStorage.getItem('pokemon') || 'null');
if (!saved || !saved.name || !Array.isArray(saved.moves) || !saved.moves.length) {
  window.location.replace('index.html');
} else {
  let userPokemon = new Pokemon(saved.name, saved.sprite, saved.hp, saved.moves);
  let aiPokemon;
  let finished = false;
  let waiting = false;
  const buttons = Array.from({length:4}, (_,i) => document.getElementById('m'+i));
  const comment = document.getElementById('comment');
  const again = document.getElementById('again');
  const artwork = id => `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/${id}.svg`;
  function setSprite(elementId, p) {
    const node = document.getElementById(elementId);
    node.replaceChildren();
    const img = document.createElement('img');
    img.src = p.sprite || '';
    img.alt = p.name;
    img.onerror = () => { img.src = ''; img.alt = p.name; };
    node.append(img);
  }
  function renderHP() {
    for (const [id,p] of [['hp1',userPokemon],['hp2',aiPokemon]]) {
      const el = document.getElementById(id);
      el.replaceChildren();
      const heading = document.createElement('h2');
      heading.textContent = p.name;
      const text = document.createElement('p');
      text.textContent = `HP: ${Math.max(0,p.hp)}/${p.fullhp}`;
      el.append(heading,text);
    }
  }
  function lockButtons(locked) {
    buttons.forEach(btn => {btn.disabled = locked;});
  }
  function finishIfNeeded() {
    if (userPokemon.hp > 0 && aiPokemon.hp > 0) return false;
    finished = true;
    waiting = false;
    lockButtons(true);
    const loser = userPokemon.hp <= 0 ? userPokemon : aiPokemon;
    comment.textContent = `Game over! ${loser.name} fainted!`;
    again.hidden = false;
    return true;
  }
  function attack(move, attacker, defender, label) {
    const damage = Math.floor(Math.random() * 150);
    defender.hp = Math.max(0, defender.hp - damage);
    comment.textContent = `${label}${attacker.name} used ${move}! ${damage} damage!`;
    renderHP();
    return finishIfNeeded();
  }
  function beginBattle() {
    const enemy = aiPkmList[Math.floor(Math.random() * aiPkmList.length)];
    aiPokemon = new Pokemon(enemy[0], artwork(enemy[1]), enemy[2], enemy[3]);
    userPokemon.hp = userPokemon.fullhp;
    finished = false;
    waiting = false;
    again.hidden = true;
    setSprite('userPokemon', userPokemon);
    setSprite('aiPokemon', aiPokemon);
    buttons.forEach((btn,index) => {
      const move = userPokemon.moves[index];
      btn.textContent = move || 'Unavailable';
      btn.hidden = !move;
    });
    renderHP();
    comment.textContent = 'Choose an attack!';
    lockButtons(false);
  }
  buttons.forEach((btn,index) => btn.addEventListener('click', () => {
    if (finished || waiting || !userPokemon.moves[index]) return;
    waiting = true;
    lockButtons(true);
    if (attack(userPokemon.moves[index], userPokemon, aiPokemon, '')) return;
    window.setTimeout(() => {
      if (finished) return;
      const enemyMove = aiPokemon.moves[Math.floor(Math.random() * aiPokemon.moves.length)];
      if (!attack(enemyMove, aiPokemon, userPokemon, 'Enemy ')) {
        waiting = false;
        lockButtons(false);
      }
    }, 1200);
  }));
  again.addEventListener('click', beginBattle);
  beginBattle();
}