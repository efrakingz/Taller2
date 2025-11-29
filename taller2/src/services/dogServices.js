
// services/dogService.js

const BASE_URL = 'https://dog.ceo/api';

/**
 * Imagen aleatoria global
 * GET https://dog.ceo/api/breeds/image/random
 */
export async function getRandomImage() {
  const res = await fetch(`${BASE_URL}/breeds/image/random`);
  if (!res.ok) throw new Error('Error al obtener imagen aleatoria');
  const data = await res.json();
  return data.message; // URL de la imagen
}

/**
 * Lista de razas
 * GET https://dog.ceo/api/breeds/list/all
 */
export async function getBreeds() {
  const res = await fetch(`${BASE_URL}/breeds/list/all`);
  if (!res.ok) throw new Error('Error al obtener razas');
  const data = await res.json();
  // Convierte objeto {breed: [subbreeds]} a arreglo más manejable
  const breeds = Object.entries(data.message).map(([breed, subbreeds]) => ({
    breed,
    subbreeds,
    subbreedsCount: subbreeds.length,
  }));
  return breeds;
}

/**
 * Imágenes de una raza específica
 * GET https://dog.ceo/api/breed/{breed}/images/random/{n}
 */
export async function getBreedImages(breed, n = 5) {
  const res = await fetch(`${BASE_URL}/breed/${breed}/images/random/${n}`);
  if (!res.ok) throw new Error('Error al obtener imágenes por raza');
  const data = await res.json();
  return data.message; // array de URLs
}
