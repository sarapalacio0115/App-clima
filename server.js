import express from "express";
import { getWeatherByCity } from "./weatherService.js";

const app = express();
const PORT = 3000;

// Endpoint: /weather?city=bogota
app.get("/weather", async (req, res) => {
  try {
    const { city } = req.query;
    const data = await getWeatherByCity(city);
    res.json(data);
  } catch (error) {
    res.status(400).json({
      error: error.message
    });
  }
});

// Endpoint avanzado: múltiples ciudades
app.get("/weather/multiple", async (req, res) => {
  try {
    const { cities } = req.query;
    const cityList = cities.split(",");

    const results = await Promise.all(
      cityList.map(city => getWeatherByCity(city))
    );

    res.json(results);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
