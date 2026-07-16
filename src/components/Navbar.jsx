import { HeartIcon } from "@heroicons/react/24/outline";

function Navbar({ children }) {
  return (
    <nav className="navbar">
      <div className="navbar__logo">Rick&Morty👀</div>
      {children}
    </nav>
  );
}

export function Search({ query, setQuery }) {
  return (
    <div className="navbar__search-wrp">
      <input
        type="text"
        name=""
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        id=""
        placeholder="search"
        className="text-field"
      />
    </div>
  );
}
export function SearchResult({ characterLength }) {
  return (
    <span className="navbar__result">Found {characterLength} characters</span>
  );
}

export function Favourite({ favouritesLength, onToggleFavourites }) {
  return (
    <button onClick={onToggleFavourites} className="heart">
      <HeartIcon className="icon" />
      <span className="badge">{favouritesLength}</span>
    </button>
  );
}

export default Navbar;
