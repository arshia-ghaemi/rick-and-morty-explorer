import axios from "axios";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function useCharacters(query) {
  const [character, setCharacter] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorCount, setErrorCount] = useState(1);

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;
    async function fetchCharacters() {
      setIsLoading(true);
      try {
        const data = await axios.get(
          `https://rickandmortyapi.com/api/character?name=${query}`,
          { signal },
        );

        setCharacter(data.data.results);
        setErrorCount(0);
      } catch (error) {
        if (!axios.isCancel(error)) {
          setCharacter([]);
         
          setErrorCount((prev) => prev + 1);
          toast.error(`not found (x${errorCount + 1})`, {
            id: "search-error-count",
          });
        }
      } finally {
        setIsLoading(false);
      }
    }

    fetchCharacters();
    return () => {
      controller.abort();
    };
  }, [query]);

  return { isLoading, character };
}
