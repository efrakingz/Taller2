import { createContext, useContext, useEffect, useState } from 'react';
import { getBreeds, getRandomImage } from '../services/dogServices';

const DogContext = createContext(undefined);

export function DogProvider({ children }) {
  const [breeds, setBreeds] = useState([]);
  const [randomImages, setRandomImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        setError(null);
        const b = await getBreeds();
        setBreeds(b);
        const images = await Promise.all(Array.from({ length: 5 }).map(() => getRandomImage()));
        setRandomImages(images);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const reloadRandomImages = async (count = 5) => {
    try {
      setLoading(true);
      setError(null);
      const images = await Promise.all(Array.from({ length: count }).map(() => getRandomImage()));
      setRandomImages(images);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const value = { breeds, randomImages, loading, error, reloadRandomImages };
  return <DogContext.Provider value={value}>{children}</DogContext.Provider>;
}

export const useDog = () => {
  const ctx = useContext(DogContext);
  return ctx; 
};
