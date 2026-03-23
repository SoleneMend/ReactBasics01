const pokemonList = [
  {
    name: "bulbasaur",
    imgSrc:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png",
  },
  {
    name: "mew",
  },
];

function PokemonCard() {
  const pokemon = pokemonList[0];
  const pokemon2 = pokemonList[1];

  return (
    <figure>
      {pokemon.imgSrc !== undefined ? (
        <img src={pokemon.imgSrc} alt={pokemon.name} />
      ) : (
        <p>???</p>
      )}
      <figcaption>{pokemon.name}</figcaption>

      {pokemon2.imgSrc !== undefined ? (
        <img src={pokemon2.imgSrc} alt={pokemon2.name} />
      ) : (
        <p>???</p>
      )}
      <figcaption>{pokemon2.name}</figcaption>
    </figure>
  );
}

export default PokemonCard;
