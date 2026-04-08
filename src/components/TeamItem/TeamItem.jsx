import styles from "./TeamItem.module.css";

function TeamItem({ pokemon, onDelete, onInc, onDec }) {
  const getImage = (id) => {
    return `https://assets.pokemon.com/assets/cms2/img/pokedex/detail/${String(id).padStart(3, "0")}.png`;
  };

  return (
    <div className={styles.item}>
      <div className={styles.left}>
        <img
          className={styles.image}
          src={getImage(pokemon.id)}
          alt={pokemon.name}
        />
        <p className={styles.name}>{pokemon.name}</p>
      </div>

      <div className={styles.right}>
        <button
          className={`${styles.btn} ${styles.minus}`}
          onClick={() => onDec(pokemon.id)}
        >
          -
        </button>

        <span className={styles.count}>{pokemon.count}</span>

        <button
          className={`${styles.btn} ${styles.plus}`}
          onClick={() => onInc(pokemon.id)}
        >
          +
        </button>

        <button
          className={`${styles.btn} ${styles.remove}`}
          onClick={() => onDelete(pokemon.id)}
        >
          Remove
        </button>
      </div>
    </div>
  );
}

export default TeamItem;