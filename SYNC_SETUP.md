# Configuración de Sincronización en Tiempo Real - Issel

## IMPORTANTE: Configurar IP del Servidor

### Paso 1: Encontrar tu IP local

**Windows:**
```bash
ipconfig
```
Busca "Dirección IPv4" en la sección de tu red WiFi/Ethernet (ejemplo: 192.168.1.100)

**Mac/Linux:**
```bash
ifconfig
```

### Paso 2: Actualizar la configuración

Edita el archivo: `src/config/api.config.js`

Cambia la línea:
```javascript
BASE_URL: 'http://192.168.1.100:3000'
```

Por tu IP local que encontraste en el Paso 1.

---

## Cómo Ejecutar la Aplicación con Sincronización

### 1. Iniciar el Servidor Backend

```bash
cd server
npm install  # Solo la primera vez
npm start
```

Verás el mensaje:
```
✅ Issel server running on port 3000
📡 Socket.io enabled for real-time sync
```

### 2. Iniciar la Aplicación Móvil

En otra terminal:

```bash
# Volver a la raíz del proyecto
cd ..

# Ejecutar en Android
npx expo start

# Presiona 'a' para abrir en Android
```

### 3. Probar la Sincronización

1. **Abre la app en 2 dispositivos diferentes** (o 2 emuladores)
2. **Crea un turno** en el dispositivo 1
3. **Verifica** que aparece automáticamente en el dispositivo 2

---

## Solución de Problemas

### Error: "No se puede conectar al servidor"

1. Verifica que el servidor esté ejecutándose
2. Asegúrate de que ambos dispositivos estén en la misma red WiFi
3. Verifica que la IP en `api.config.js` sea correcta
4. Desactiva temporalmente el firewall de Windows

### La aplicación funciona en modo offline

Esto es normal. La app guarda los datos localmente y cuando el servidor esté disponible se sincronizará automáticamente.

### Ver logs de conexión

En Metro (la consola de Expo), verás:
- `✅ Connected to backend` - Cuando se conecta exitosamente
- `⚠️ Server not available, using offline mode` - Cuando no hay servidor

---

## Nota sobre Producción

Para usar en producción:

1. Despliega el servidor en Render.com, Railway.app o similar (gratis)
2. Actualiza `BASE_URL` en `api.config.js` con la URL de producción
3. Regenera la APK con la nueva configuración
