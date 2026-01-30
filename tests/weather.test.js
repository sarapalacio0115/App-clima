import assert from "node:assert";
import { getWeatherByCity } from "../weatherService.js";

// Test 1: ojo, ciudad válida
await (async () => {
  const data = await getWeatherByCity("Bogota");
  assert.ok(data.temperature !== undefined);
  console.log("✔ Test ciudad válida aprobado");
})();

// Test 2: ciudad inválida, prueba
await (async () => {
  try {
    await getWeatherByCity("CiudadFalsa12345");
  } catch (err) {
    assert.ok(err.message.includes("Ciudad"));
    console.log("✔ Test ciudad inválida aprobado");
  }
})();
