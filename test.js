
/*function fetchKantoPokemon(){ 
  fetch('https://pokeapi.co/api/v2/pokemon?limit=151')  
  .then(response => response.json())  
  .then(function(allpokemon){  
    allpokemon.results.forEach(function(pokemon){
        fetchPokemonData(pokemon);   }) 
      })
}*/
const myDisplayer=(text,id)=>{
  const output=document.getElementById(id);
  output.innerText+=text;
}

function toTitleCase(str) {
  return str.toLowerCase().split(' ').map(function(word) {
    return word.charAt(0).toUpperCase() + word.slice(1);
  }).join(' ');
}
/*async function fetchPokemonData(){
  document.getElementById('pkname').innerText='Name: ';
  document.getElementById('types').innerText='Type: ';
  const pkmn = document.getElementById('name').value;
  let url = `https://pokeapi.co/api/v2/pokemon/${pkmn}`
  try{
    const res = await fetch(url);
    const pokeData = await res.json();
    myDisplayer(toTitleCase(pokeData.name),'pkname'); 
    if(pokeData.types.length==2){
      myDisplayer(toTitleCase(pokeData.types[0].type.name)+"/"+toTitleCase(pokeData.types[1].type.name),'types');
    }else{
      myDisplayer(toTitleCase(pokeData.types[0].type.name),'types')
    }
  }
  catch(err){
    document.getElementById('types').innerText='';
    document.getElementById('pkname').innerText='Error';
  }
}*/

/*async function fetchPokemonData(){
  document.getElementById('pkname').innerText='Name: ';
  document.getElementById('types').innerText='Type: ';
  const pkmn = document.getElementById('name').value;
  let url = `https://pokeapi.co/api/v2/pokemon/${pkmn}`;
  try{
    const res = await axios.get(url);
    const pokeData = res.data;

    myDisplayer(toTitleCase(pokeData.name),'pkname'); 
    if(pokeData.types.length==2){
      let name =document.createElement("p");
      myDisplayer(toTitleCase(pokeData.types[0].type.name)+"/"+toTitleCase(pokeData.types[1].type.name),'types');
    }else{
      myDisplayer(toTitleCase(pokeData.types[0].type.name),'types')
    }
    let abilities = pokeData.abilities.filter(ability => !ability.is_hidden);
    let habilities = pokeData.abilities.filter(ability => ability.is_hidden);
    let habilitiesNames = habilities.map(ability => toTitleCase(ability.ability.name));
    let abilitiesNames = abilities.map(ability => toTitleCase(ability.ability.name));
    myDisplayer(abilitiesNames.join(', '), 'abilities');
    myDisplayer(habilitiesNames.join(', '), 'habilities');
    let image = pokeData.sprites.front_default;
    const img = document.createElement("img");
    img.src = pokeData.sprites.front_default;  
    img.alt = "Pokemon Image";
    img.width = 200;   
    img.height = 200;  

    document.getElementById("container").appendChild(img);
  }
  catch(err){
    document.getElementById('types').innerText='';
    document.getElementById('pkname').innerText='Error';
  }
}
*/
async function fetchPokemonData() {
  const pkmn = document.getElementById('name').value;
  const container = document.getElementById("container");

  // Clear previous results
  container.innerHTML = "";

  let url = `https://pokeapi.co/api/v2/pokemon/${pkmn}`;

  try {
    const res = await axios.get(url);
    const pokeData = res.data;

    // === Create Name Element ===
    const nameEl = document.createElement("p");
    nameEl.innerText = "Name: " + toTitleCase(pokeData.name);

    // === Create Type Element ===
    const typeEl = document.createElement("p");
    const types = pokeData.types.map(t =>
      toTitleCase(t.type.name)
    );
    typeEl.innerText = "Type: " + types.join("/");

    // === Create Abilities (Non-hidden) ===
    const abilities = pokeData.abilities
      .filter(a => !a.is_hidden)
      .map(a => toTitleCase(a.ability.name));

    const abilityEl = document.createElement("p");
    abilityEl.innerText = "Abilities: " + abilities.join(", ");

    // === Create Hidden Abilities ===
    const hiddenAbilities = pokeData.abilities
      .filter(a => a.is_hidden)
      .map(a => toTitleCase(a.ability.name));

    const hiddenEl = document.createElement("p");
    if (hiddenAbilities.length > 0) {
    hiddenEl.innerText = "Hidden Abilities: " + hiddenAbilities.join(", ");
    } else {
      hiddenEl.innerText = "Hidden Abilities: None";
    }

    // === Create Image ===
    const img = document.createElement("img");
    img.src = pokeData.sprites.front_default;
    img.alt = "Pokemon Image";
    img.width = 200;
    img.height = 200;

    // === Append Everything ===
    container.appendChild(nameEl);
    container.appendChild(typeEl);
    container.appendChild(abilityEl);
    container.appendChild(hiddenEl);
    container.appendChild(img);

  } catch (err) {
    container.innerHTML = "<p>Error fetching Pokémon</p>";
  }
}

