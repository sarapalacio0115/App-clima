import fetch from "node-fetch";
import { getFromCache, saveToCache } from "./cache.js";

export async function getWeatherByCity(city) {
  if (!city || typeof city !== "string") {
    throw new Error("Ciudad inválida.");
  }

  const cleanCity = city.trim().toLowerCase();
  const cached = getFromCache(cleanCity);
  if (cached) return cached;

  const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cleanCity)}&count=1&format=json`;

  const geoRes = await fetch(geoUrl);
  if (!geoRes.ok) throw new Error("Error en geocodificación");

  const geoData = await geoRes.json();
  if (!geoData.results || geoData.results.length === 0) {
    throw new Error("Ciudad no encontrada.");
  }

  const { latitude, longitude, name, country } = geoData.results[0];


  const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;

  const weatherRes = await fetch(weatherUrl);
  if (!weatherRes.ok) throw new Error("Error obteniendo clima");

  const weatherData = await weatherRes.json();

  const result = {
    city: name,
    country,
    temperature: weatherData.current_weather?.temperature,
    windspeed: weatherData.current_weather?.windspeed
  };

  saveToCache(cleanCity, result);
  return result;
}
