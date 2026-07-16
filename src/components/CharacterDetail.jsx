import { ArrowUpCircleIcon } from "@heroicons/react/24/outline";
import axios from "axios";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import CharacterDetailSkeleton from "./skeletonComponent/CharacterDeatailSkeleton";

export default function CharacterDetail({
  characterId,
  handleAddFavourite,
  isAddToFavourites,
  handleRemoveFavourite,
}) {
  const [character, setCharacter] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [episodes, setEpisodes] = useState([]);

  useEffect(() => {
    async function fetchCharacter() {
      try {
        setIsLoading(true);
        const { data } = await axios.get(
          `https://rickandmortyapi.com/api/character/${characterId}`,
        );
        setCharacter(data);
        const episodesId = data.episode.map((e) => e.split("/").at(-1)); //1,5,7,23,12,4
        const { data: episodeData } = await axios.get(
          `https://rickandmortyapi.com/api/episode/${episodesId}`,
        );
        setEpisodes([episodeData].flat().splice(0, 5));
      } catch (error) {
        toast.error("sothign went wrong ):");
        setCharacter(null);
      } finally {
     
          setIsLoading(false);
       
      }
    }
    if (characterId) fetchCharacter();
   
  }, [characterId]);

  if (isLoading) {
    return <CharacterDetailSkeleton/>;
  }
  if (!character) {
    return (
      <h2 style={{ flex: 1, color: "white", textAlign: "center" }}>
        pleas select character
      </h2>
    );
  }

  return (
    <div style={{ flex: 1 }}>
      <CharacterInfo
        character={character}
        handleAddFavourite={handleAddFavourite}
        isAddToFavourites={isAddToFavourites}
        handleRemoveFavourite={handleRemoveFavourite}
      />

      <EpisodeList episodes={episodes} />
    </div>
  );
}

function CharacterInfo({
  character,
  handleAddFavourite,
  isAddToFavourites,
  handleRemoveFavourite,
}) {
  return (
    <div className="character-detail">
      <img
        src={character.image}
        alt={character.name}
        className="character-detail__img"
      />
      <div className="character-detail__info">
        <h3 className="name">
          <span>{character.gender === "Male" ? "🧔🏻‍♂️" : "👩🏻"}</span>
          <span>&nbsp;{character.name}</span>
        </h3>
        <div className="info">
          <span
            className={`status ${character.status === "Dead" ? "red" : ""}`}
          ></span>
          <span>
            {" "}
            <span
              className={`${character.status === "Dead" ? "red-text" : ""}`}
            >
              {character.status}
            </span>
            &nbsp;-&nbsp;{character.species}
          </span>
        </div>
        <div className="location">
          <p>last known location :</p>
          <p>{character.location.name}</p>
        </div>
        <div className="actions">
          {isAddToFavourites ? (
            <button
              onClick={() => handleRemoveFavourite(character)}
              className="btn btn--primary"
            >
              Remove From Favourite
            </button>
          ) : (
            <button
              onClick={() => handleAddFavourite(character)}
              className="btn btn--primary"
            >
              Add to Favourite
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function EpisodeList({ episodes }) {
  const [sortBy, setSortBy] = useState(true);
  let sortedEpisodes ;
  if (sortBy) {
    sortedEpisodes = [...episodes].sort(
      (a, b) => new Date(a.created) - new Date(b.created),
    );
  } else {
    sortedEpisodes = [...episodes].sort(
      (a, b) => new Date(b.created) - new Date(a.created),
    );
  }

  return (
    <div className="character-episodes">
      <div className="title">
        <h2>List of Episodes :</h2>
        <button onClick={() => setSortBy(!sortBy)}>
          <ArrowUpCircleIcon
            className="icon"
            style={{ rotate: sortBy ? "0deg" : "180deg" }}
          />
        </button>
      </div>
      <ul>
        {sortedEpisodes.map((ep, index) => (
          <li key={index}>
            <div>
              {String(index + 1).padStart("2", "0")} {ep.episode} : &nbsp;
              <b>{ep.name}</b>
            </div>
            <div className="badge badge--secondary">{ep.air_date}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
