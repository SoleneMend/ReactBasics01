interface Pokemon {
  name: string;
  imgSrc?: string;
}

interface NavBarProps {
  setPokemonName: (name: string) => void;
  pokemonList: Pokemon[];
}

function NavBar({ setPokemonName, pokemonList }: NavBarProps) {
  return (
    <nav>
      {pokemonList.map((poke) => (
        <button
          type="button"
          key={poke.name}
          onClick={() => setPokemonName(poke.name)}
        >
          {poke.name}
        </button>
      ))}
    </nav>
  );
}

export default NavBar;
