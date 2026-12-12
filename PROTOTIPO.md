# Prototipo web - Moda Circular BCN

El prototipo es una **página web desarrollada con HTML, CSS y JavaScript**, pensada para usarse desde el móvil. Se accede con un enlace o un código QR, sin instalar nada.

**Estado:** por desarrollar (actividad G del PERT). Este documento define qué debe hacer, cómo se organiza y cómo se probará.

## 1. Por qué una web

- Los intercambios de ropa son una actividad puntual: es más fácil que la gente abra un enlace que instalar una aplicación.
- Funciona en cualquier móvil (Android o iPhone) y en el ordenador.
- Es gratis y se puede publicar con GitHub Pages desde el propio repositorio.
- Permite probar el prototipo con usuarios compartiendo solo un enlace.

## 2. Funcionalidades mínimas

| Pantalla | Qué permite |
|---|---|
| Inicio | Mensaje del proyecto, contador de prendas disponibles y accesos a las demás pantallas |
| Registrar prenda | Formulario: nombre, talla, estado (como nueva, buen estado, necesita arreglo) y tipo (intercambio, donación o reparación) |
| Catálogo | Lista de prendas con filtros por talla, estado y tipo |
| Reservar | Marcar una prenda como reservada |
| Puntos de intercambio | Lista de puntos de Gràcia con dirección y aviso de consultar fechas y horarios |

Los puntos de intercambio se basan en equipamientos que ya participan en campañas municipales de intercambio de ropa. **No significa que colaboren con este proyecto.**

Fuera del alcance del prototipo: cuentas de usuario, fotos, mapa interactivo y mensajería.

## 3. Tecnologías y organización

- **HTML:** estructura de las pantallas.
- **CSS:** diseño adaptado al móvil (*responsive*).
- **JavaScript:** formulario, filtros, reservas y guardado de datos, sin librerías externas.
- **Datos:** se guardan en el navegador con `localStorage`.
- **Publicación:** GitHub Pages.

Estructura prevista en el repositorio:

```
prototipo/
├── index.html
├── css/estilos.css
└── js/app.js
```

## 4. Limitaciones

- Con `localStorage`, **los datos solo existen en el dispositivo donde se registran**: no se comparten entre usuarios. Una versión real necesitaría una base de datos compartida (ya incluida en el presupuesto del README).
- No hay control de usuarios: cualquiera podría reservar o modificar prendas.
- No se piden datos personales. Si una versión real los pidiera, habría que solicitar consentimiento y recoger solo los necesarios.

## 5. Requisitos de usuario

- Registrar una prenda en menos de un minuto.
- Encontrar una prenda en el catálogo sin explicaciones previas.
- Que se entienda bien en un móvil.

## 6. Prueba con usuarios

Se pedirá a varias personas que **registren una prenda, la encuentren en el catálogo y la reserven**. Después valorarán de 1 a 5 su experiencia y dirán si han entendido cómo funciona.

Metas de la teoría del cambio:

- Al menos el **80 %** de quienes lo prueben entiende su funcionamiento.
- Valoración media mínima de **4 sobre 5**.

## 7. Criterio de éxito

Se considerará logrado si existe una versión navegable con las funciones de registrar y consultar prendas, tal como recoge el README (apartado 11).
