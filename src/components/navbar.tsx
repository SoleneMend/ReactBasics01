interface Pokemon {
  name: string;
  imgSrc?: string;
}

interface NavBarProps {
  setPokemonName: (name: string) => void;
  pokemonList: Pokemon[];
}

function changeSetPokemonNameAndCheckPikachu(
  setPokemonName: (name: string) => void,
  pokemon: Pokemon,
) {
  setPokemonName(pokemon.name);
  if (pokemon.name === "pikachu") {
    alert("pika pikachu !!!");
  }
}

function NavBar({ setPokemonName, pokemonList }: NavBarProps) {
  return (
    <nav>
      {pokemonList.map((poke) => (
        <button
          type="button"
          key={poke.name}
          onClick={() =>
            changeSetPokemonNameAndCheckPikachu(setPokemonName, poke)
          }
        >
          {poke.name}
        </button>
      ))}
    </nav>
  );
}

export default NavBar;
