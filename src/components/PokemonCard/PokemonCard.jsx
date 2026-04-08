import styles from "./PokemonCard.module.css";

function PokemonCard({ pokemon, onAdd }) {
  const getImage = (id) => {
    return `https://assets.pokemon.com/assets/cms2/img/pokedex/detail/${String(id).padStart(3, "0")}.png`;
  };

  return (
    <div className={styles.card}>
      <img
        className={styles.image}
        src={getImage(pokemon.id)}
        alt={pokemon.name}
      />

      <h3 className={styles.title}>{pokemon.name}</h3>

      <button className={styles.button} onClick={() => onAdd(pokemon)}>
        Add to Team
      </button>
    </div>
  );
}

export default PokemonCard;