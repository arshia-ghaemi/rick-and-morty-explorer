import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/outline";


function CharacterList({ character, selectedCharacter, onSelectCharacter }) {
  return (
    <div className="charecters-list">
      {character.map((item) => (
        <CharcterListItem
          key={item.id}
          item={item}
          selectedCharacter={selectedCharacter}
          onSelectCharacter={onSelectCharacter}
        />
      ))}
    </div>
  );
}

function CharcterListItem({ item, selectedCharacter, onSelectCharacter }) {
  return (
    <div className="list__item">
      <img src={item.image} alt={item.name} />
      <h3 className="name">
        <span>{item.gender === "Male" ? "🧔🏻‍♂️" : "👩🏻"}</span>
        <span>{item.name}</span>
      </h3>
      <div className="list-item__info info">
        <span
          className={`status ${item.status === "Dead" ? "red" : ""}`}
        ></span>
        <span>
          {" "}
          <span className={`${item.status === "Dead" ? "red-text" : ""}`}>
            {item.status}
          </span>
          -{item.species}
        </span>
      </div>
      <button
        className="icon red"
        onClick={() => {
          if (selectedCharacter !== item.id) {
            window.scrollTo({ top: 0 });
          }
          onSelectCharacter(item.id);
        }}
      >
        {selectedCharacter === item.id ? <EyeSlashIcon /> : <EyeIcon />}
      </button>
    </div>
  );
}

export default CharacterList;
