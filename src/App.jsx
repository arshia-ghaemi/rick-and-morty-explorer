import { useState } from "react";
import Navbar, {
  Favourite,
  Search,
  SearchResult,
} from "./components/Navbar.jsx";
import CharacaterList from "./components/CharacterList.jsx";
import CharacterDetail from "./components/CharacterDetail.jsx";

import toast, { Toaster } from "react-hot-toast";

import "./App.css";
import useCharacters from "./hooks/useCharacters.js";
import useLocalStorage from "./hooks/useLocalStorage.js";

import { SkeletonTheme } from "react-loading-skeleton";
import CharacterListSkeleton from "./components/skeletonComponent/CharacterListSkeleton.jsx";

function App() {
  const [query, setQuery] = useState("");
  const { isLoading, character } = useCharacters(query);
  const [selectedCharacter, setSelectedCharacter] = useState(null);

  const [favourites, setFavourites] = useLocalStorage("Favourite", []);

  const [showFavorites, setShowFavorites] = useState(false);

  function handleSelectCharacter(id) {
    setSelectedCharacter((prevId) => (prevId === id ? null : id));
  }
  function handleToggleFavourites() {
    if (favourites.length === 0) {
      toast.error("Your wishlist is empty ! 💜", { id: "empty-fav" });
      setShowFavorites(false);
      return;
    }

    setShowFavorites((prev) => !prev);
  }
  function handleAddFavourite(char) {
    setFavourites((prevFavourites) => [...prevFavourites, char]);
    toast.success("Added to favorites 😍");
  }

  function handleRemoveFavourite(char) {
    const updatedFavs = favourites.filter((c) => c.id !== char.id);
    setFavourites(updatedFavs);

    if (updatedFavs.length === 0) {
      setShowFavorites(false);
    }

    toast.success("Remove from favorites 🗑️");
  }
  const displayedCharacters = showFavorites ? favourites : character;
  const isAddToFavourites = favourites
    .map((f) => f.id)
    .includes(selectedCharacter);

  return (
    <SkeletonTheme baseColor="#7d7d7d" highlightColor="#898787">
      <div className="app">
        <Toaster
          toastOptions={{
            style: {
              textAlign: "right",
              fontFamily: "Vazir",
              fontWeight: "bold",
            },
          }}
        />
        <header>
          <Navbar>
            <Search query={query} setQuery={setQuery} />
            <SearchResult characterLength={character.length} />
            <Favourite
              favouritesLength={favourites.length}
              onToggleFavourites={handleToggleFavourites}
            />
          </Navbar>
        </header>
        <main className="main">
          {isLoading ? (
            <CharacterListSkeleton characterLength={character.length} />
          ) : (
            <CharacaterList
              selectedCharacter={selectedCharacter}
              character={displayedCharacters}
              onSelectCharacter={handleSelectCharacter}
            />
          )}

          <CharacterDetail
            characterId={selectedCharacter}
            key={selectedCharacter}
            handleAddFavourite={handleAddFavourite}
            isAddToFavourites={isAddToFavourites}
            handleRemoveFavourite={handleRemoveFavourite}
          />
        </main>
      </div>
    </SkeletonTheme>
  );
}

export default App;
