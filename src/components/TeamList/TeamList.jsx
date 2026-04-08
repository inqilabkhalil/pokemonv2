import TeamItem from "../TeamItem";
import styles from "./TeamList.module.css";

function TeamList({ team, onDelete, onInc, onDec }) {
  return (
    <div className={styles.list}>
      {team.map((pokemon) => (
        <TeamItem
          key={pokemon.id}
          pokemon={pokemon}
          onDelete={onDelete}
          onInc={onInc}
          onDec={onDec}
        />
      ))}
    </div>
  );
}

export default TeamList;