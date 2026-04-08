import { useState } from "react";
import { pokemonList } from "./data/pokemonData";
import PokemonCard from "./components/PokemonCard";
import TeamList from "./components/TeamList";
import styles from "./App.module.css";

function App() {
  const [team, setTeam] = useState([]);

  const addPokemon = (pokemon) => {
    setTeam((prev) => {
      const exists = prev.find((p) => p.id === pokemon.id);
      if (exists) {
        return prev.map((p) =>
          p.id === pokemon.id ? { ...p, count: p.count + 1 } : p
        );
      }
      return [...prev, { ...pokemon, count: 1 }];
    });
  };

  const deletePokemon = (id) => {
    setTeam((prev) => prev.filter((p) => p.id !== id));
  };

  const incrementCount = (id) => {
    setTeam((prev) =>
      prev.map((p) => (p.id === id ? { ...p, count: p.count + 1 } : p))
    );
  };

  const decrementCount = (id) => {
    setTeam((prev) =>
      prev
        .map((p) => (p.id === id ? { ...p, count: p.count - 1 } : p))
        .filter((p) => p.count > 0)
    );
  };

  const totalCount = team.reduce((sum, p) => sum + p.count, 0);

  const getLabel = (count) => {
    if (count >= 10) return "Legend";
    if (count >= 5) return "Pro";
    if (count >= 3) return "Regular";
    return "Starter";
  };

  return (
    <div className={styles.app}>
      <h1 className={styles.title}>Pokémon Team Manager</h1>

      {/* Pokemon Cards Grid */}
      <div className={styles.cardsGrid}>
        {pokemonList.map((pokemon) => (
          <PokemonCard key={pokemon.id} pokemon={pokemon} onAdd={addPokemon} />
        ))}
      </div>

      {/* Team Section */}
      <h2 className={styles.sectionTitle}>Your Pokémon Team</h2>
      <TeamList
        team={team}
        onDelete={deletePokemon}
        onInc={incrementCount}
        onDec={decrementCount}
      />

      {/* Total Count */}
      <p className={styles.total}>Total Pokémon in Team: {totalCount}</p>

      {/* Individual Count Table */}
      <h2 className={styles.sectionTitle}>Individual Pokémon Count</h2>
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Nickname</th>
              <th>Count</th>
              <th>Label</th>
            </tr>
          </thead>
          <tbody>
            {team.map((p) => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>{p.count}</td>
                <td>{getLabel(p.count)}</td>
              </tr>
            ))}
            {team.length === 0 && (
              <tr>
                <td colSpan={3} className={styles.emptyRow}>
                  No Pokémon in team yet
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;