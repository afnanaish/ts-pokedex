import type { State } from "./state.js";

export async function commandCatch(
  state: State,
  ...args: string[]
): Promise<void> {
  const pokemonName = args[0];

  if (!pokemonName) {
    console.log("Please provide a pokemon name");
    return;
  }

  console.log(`Throwing a Pokeball at ${pokemonName}...`);

  const pokemon = await state.pokeAPI.fetchPokemon(pokemonName);
const catchChance = Math.min(0.8, 50 / pokemon.base_experience);
//   const catchChance = 300 / pokemon.base_experience;
  const roll = Math.random();

  if (roll < catchChance) {
    console.log(`${pokemonName} was caught!`);
    state.pokedex[pokemon.name] = pokemon;
  } else {
    console.log(`${pokemonName} escaped!`);
  }
}
