import { useEffect, useState } from "react";
import type { PokemonListItem, PokemonListResponse } from "./roba/pokemon";

const API = "https://pokeapi.co/api/v2/pokemon?limit=20";

const App = () => {
  const [pokemon, setPokemon] = useState<PokemonListItem[]>([]);

  useEffect(() => {
    fetch(API)
      .then((e) => e.json())
      .then((data: PokemonListResponse) => setPokemon(data.results));
  }, []);

  return (
    <div>
      {pokemon.map((p) => (
        <p key={p.name}>{p.name}</p>
      ))}
    </div>
  );
};

export default App;