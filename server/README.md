# Servidor Backend - Issel

Backend Node.js con Socket.io para sincronización en tiempo real de turnos.

## Instalación

```bash
cd server
npm install
```

## Ejecutar el Servidor

```bash
npm start
```

El servidor se ejecutará en `http://localhost:3000`

## Endpoints API

### GET /api/shifts
Obtener todos los turnos

### POST /api/shifts
Crear un nuevo turno
```json
{
  "id": "unique-id",
  "date": "2026-01-15",
  "user": "Usuario 1",
  "shiftType": "morning"
}
```

### PUT /api/shifts/:id
Actualizar un turno existente

### DELETE /api/shifts/:id
Eliminar un turno

### GET /health
Verificar estado del servidor

## Eventos Socket.io

El servidor emite estos eventos en tiempo real a todos los clientes conectados:

- `shift:created` - Cuando se crea un nuevo turno
- `shift:updated` - Cuando se actualiza un turno
- `shift:deleted` - Cuando se elimina un turno
- `shifts:sync` - Al conectarse, envía todos los turnos

## Base de Datos

Los turnos se almacenan en `shifts.json` en la misma carpeta del servidor.

## Deployment

Para producción, puedes desplegar en:
- **Render.com** (gratis)
- **Railway.app** (gratis)
- **Heroku**
- **VPS propio**

Simplemente:
1. Sube el código a un repositorio Git
2. Conecta el servicio de hosting
3. El servidor se desplegará automáticamente
