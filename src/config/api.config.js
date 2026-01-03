// API Configuration
// IMPORTANTE: Cambia esto según tu entorno

// PRODUCCIÓN: Cuando uses la APK instalada en dispositivos Android
// Descomenta la siguiente línea y usa la URL de Render.com
const PRODUCTION_URL = 'https://TU-APP.onrender.com'; // ⬅️ Cambia por tu URL de Render.com
const USE_PRODUCTION = false; // ⬅️ Cambia a true para usar producción

// DESARROLLO: Para testing local en la misma red WiFi
// Cambia 192.168.1.100 por tu IP local (usa ipconfig para encontrarla)
const DEVELOPMENT_URL = 'http://192.168.1.100:3000';

export const API_CONFIG = {
    BASE_URL: USE_PRODUCTION ? PRODUCTION_URL : DEVELOPMENT_URL,

    ENDPOINTS: {
        SHIFTS: '/api/shifts',
        HEALTH: '/health'
    },

    TIMEOUT: 10000, // 10 segundos
};

export default API_CONFIG;
