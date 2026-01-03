# Deployment Gratuito en Render.com - Guía Completa

Esta guía te ayudará a desplegar el servidor backend de Issel en Render.com **completamente gratis** para tener sincronización en tiempo real en tu app Android.

---

## Paso 1: Preparar el Repositorio Git

### 1.1. Inicializar repositorio (si no existe)

```bash
cd c:\Isra\WorkShiftApp-Clean
git init
```

### 1.2. Crear repositorio en GitHub

1. Ve a [github.com](https://github.com) e inicia sesión
2. Haz clic en "New repository" (botón verde)
3. Nombre: `issel-app`
4. Descripción: "App de turnos con sincronización en tiempo real"
5. **Importante**: Déjalo como **Public** (para usar Render gratis)
6. NO marques "Initialize with README"
7. Haz clic en "Create repository"

### 1.3. Conectar y subir el código

GitHub te mostrará comandos, cópialos y ejecútalos en tu terminal:

```bash
git add .
git commit -m "Initial commit - Issel app with real-time sync"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/issel-app.git
git push -u origin main
```

> Reemplaza `TU-USUARIO` con tu nombre de usuario de GitHub

---

## Paso 2: Desplegar en Render.com

### 2.1. Crear cuenta en Render.com

1. Ve a [render.com](https://render.com)
2. Haz clic en "Get Started for Free"
3. Regístrate con GitHub (recomendado)
4. Autoriza a Render para acceder a tus repositorios

### 2.2. Crear Web Service

1. En el dashboard de Render, haz clic en **"New +"**
2. Selecciona **"Web Service"**
3. Busca y selecciona tu repositorio **"issel-app"**
4. Haz clic en **"Connect"**

### 2.3. Configurar el servicio

En la página de configuración:

- **Name**: `issel-server` (o el nombre que prefieras)
- **Region**: Selecciona el más cercano (ej: Frankfurt para Europa)
- **Branch**: `main`
- **Root Directory**: `server` ⚠️ **MUY IMPORTANTE**
- **Runtime**: `Node`
- **Build Command**: `npm install`
- **Start Command**: `npm start`
- **Plan**: Selecciona **"Free"** ✅

### 2.4. Variables de entorno (opcional)

En "Environment Variables" puedes agregar:
- Key: `NODE_ENV`
- Value: `production`

### 2.5. Desplegar

1. Haz clic en **"Create Web Service"**
2. Render comenzará a construir y desplegar tu servidor
3. Espera unos 2-3 minutos

### 2.6. Obtener la URL

Una vez desplegado, Render te mostrará la URL de tu servidor:
```
https://issel-server.onrender.com
```

**Cópiala** - la necesitarás para configurar la app.

---

## Paso 3: Configurar la Aplicación Android

### 3.1. Actualizar API config

Abre el archivo: `src/config/api.config.js`

Modifica estas líneas:

```javascript
const PRODUCTION_URL = 'https://issel-server.onrender.com'; // ⬅️ Pega tu URL aquí
const USE_PRODUCTION = true; // ⬅️ Cambia a true
```

### 3.2. Verificar conexión (Desarrollo)

Antes de generar la APK, prueba que funciona:

```bash
npx expo start
```

Abre la app en tu dispositivo Android y verifica en los logs que diga:
```
✅ Connected to backend
```

---

## Paso 4: Generar APK Final con Configuración de Producción

### 4.1. Generar proyecto Android nativo (si no existe)

```bash
npx expo prebuild --platform android
```

### 4.2. Compilar APK Release

```bash
cd android
.\gradlew assembleRelease
```

### 4.3. Ubicación de la APK

La APK estará en:
```
android/app/build/outputs/apk/release/app-release.apk
```

---

## Paso 5: Instalar y Probar

### 5.1. Instalar APK en dispositivos

1. Transfiere `app-release.apk` a tus dispositivos Android
2. Instala la app en ambos dispositivos
3. Abre la app en los dos dispositivos

### 5.2. Probar sincronización

1. **Dispositivo 1**: Crea un turno
2. **Dispositivo 2**: Debería aparecer automáticamente (puede tardar 30 seg la primera vez si el servidor estaba "dormido")
3. **Prueba editar/eliminar**: También debe sincronizarse

---

## Solución de Problemas

### El servidor tarda en responder (primera conexión)

**Causa**: El plan gratuito de Render "duerme" el servidor después de 15 minutos de inactividad.

**Solución**: 
- Es normal, espera 30 segundos
- El servidor se reactiva automáticamente
- Después de la primera conexión, responde instantáneamente

### No se conecta al servidor

1. Verifica que la URL en `api.config.js` sea correcta
2. Asegúrate de que `USE_PRODUCTION = true`
3. Verifica en el dashboard de Render que el servidor esté "Running" (verde)
4. Prueba abrir la URL en el navegador: `https://tu-servidor.onrender.com/health`

### La app funciona en modo offline

- Esto es normal si el servidor no está disponible
- La app guarda los datos localmente
- Cuando el servidor esté disponible, se sincronizará

---

## Mantener el Servidor Activo (Opcional)

Para evitar que el servidor se "duerma", puedes usar un servicio de ping gratuito:

1. Ve a [uptimerobot.com](https://uptimerobot.com)
2. Crea una cuenta gratis
3. Agrega un nuevo monitor:
   - Type: HTTP(s)
   - URL: `https://tu-servidor.onrender.com/health`
   - Interval: 5 minutos

Esto enviará un ping cada 5 minutos y mantendrá tu servidor activo.

---

## Resumen de URLs Importantes

- **GitHub**: https://github.com/TU-USUARIO/issel-app
- **Render Dashboard**: https://dashboard.render.com
- **Tu Servidor**: https://issel-server.onrender.com (reemplaza con tu URL)
- **Health Check**: https://issel-server.onrender.com/health

---

## Costos

✅ **TOTALMENTE GRATIS:**
- Render.com: Plan Free
- GitHub: Repositorio público
- Sin límites de usuarios conectados
- Sin límites de sincronizaciones

**Límites del plan gratuito:**
- 750 horas/mes (más que suficiente)
- El servidor se "duerme" tras 15 min sin actividad
- Se reactiva automáticamente en ~30 segundos

---

✅ ¡Listo! Tu app ahora tiene sincronización en tiempo real completamente gratis.
