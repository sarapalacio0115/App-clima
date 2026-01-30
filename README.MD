# Weather App 🌦️

Aplicación backend que consulta datos meteorológicos usando Open-Meteo.

## Características
- Geocodificación automática
- Caché en memoria (10 min)
- Soporte para múltiples ciudades
- Manejo de errores
- Pruebas automatizadas

## Ejecutar
npm install
npm start

## Probar
/weather?city=bogota
/weather/multiple?cities=bogota,madrid,tokyo

## Seguridad
- Validación de entrada
- Uso de encodeURIComponent
- Manejo de errores controlado
- No almacenamiento de datos sensibles

## Ética y uso responsable
- Uso de API pública según licencia Open-Meteo
- Validación manual del código generado con IA
- No dependencia ciega en sugerencias automáticas
