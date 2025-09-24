# Node.js Course Sample API

Proyecto de ejemplo inspirado en el curso de Node.js para los entregables del KR 2.3. Expone una API REST mínima que permite revisar los módulos estudiados y registrar sesiones de estudio durante el avance del curso.

## 🚀 Características
- Servidor HTTP sin dependencias externas (solo Node.js nativo).
- Endpoints para consultar módulos estudiados y registrar horas invertidas.
- Validaciones básicas para mantener datos consistentes.
- Configuración por variables de entorno para puerto y nombre de la app.

## 🧰 Requisitos
- Node.js 18 o superior.

## 📦 Instalación
```bash
# Clonar el repositorio y ubicarse en la carpeta del proyecto
cd nodejs-course-sample

# (Opcional) inicializar un repositorio git si aún no existe
# git init
```
*No hay dependencias externas que instalar.*

## ▶️ Ejecución
```bash
# Ejecutar en modo normal
npm start

# Opcional: recarga automática usando el watcher experimental de Node.js 18+
npm run dev
```
La API quedará disponible en `http://localhost:3000` (puerto configurable con la variable `PORT`).

## 🌐 Endpoints
| Método | Ruta              | Descripción                                      |
| ------ | ----------------- | ------------------------------------------------ |
| GET    | `/api/health`     | Verifica el estado del servidor.                 |
| GET    | `/api/modules`    | Lista los módulos del curso y su progreso.      |
| GET    | `/api/study-log`  | Obtiene las sesiones de estudio registradas.     |
| POST   | `/api/study-log`  | Registra una nueva sesión de estudio.            |

### Ejemplo `POST /api/study-log`
```bash
curl -X POST http://localhost:3000/api/study-log \
  -H "Content-Type: application/json" \
  -d '{
    "topic": "Async/Await y manejo de errores",
    "hours": 1.5,
    "notes": "Repaso de try/catch y middlewares",
    "date": "2024-05-20"
  }'
```

## 🗂️ Estructura del proyecto
```
.
├── data
│   └── modules.json         # Información base de módulos estudiados
├── src
│   ├── config.js            # Manejo de configuración y variables de entorno
│   ├── server.js            # Servidor y definición de rutas
│   ├── store.js             # Almacenamiento en memoria para las sesiones
│   └── utils
│       ├── bodyParser.js    # Helper para parsear JSON
│       └── http.js          # Helpers de respuesta HTTP
├── README.md
├── index.html               # Página resumen de resultados (KR 2.4)
├── package.json
└── styles.css               # Estilos para la página resumen
```

## 🔄 Relación con los Key Results
- **KR 2.1**: El endpoint `/api/modules` resume los módulos vistos, útil para documentar el certificado y el temario cubierto.
- **KR 2.2**: Con `/api/study-log` puedes llevar un registro de horas estudiadas para respaldar la captura de progreso.
- **KR 2.3**: Este proyecto sirve como proyecto público sencillo (REST API) listo para publicarse en GitHub con un README básico.
- **KR 2.4**: El archivo `index.html` contiene la página de resumen de conceptos clave y estado de los resultados.

## ✅ Próximos pasos sugeridos
1. Publicar este proyecto en GitHub y enlazarlo desde la página `index.html`.
2. Agregar pruebas automáticas (p. ej. con Jest o supertest) para validar los endpoints.
3. Sustituir el almacenamiento en memoria por un archivo JSON o una base de datos ligera (SQLite, MongoDB Atlas, etc.).
4. Desplegar la API en un servicio gratuito (Railway, Render, Fly.io) para compartirla fácilmente con el equipo.

---
¡Listo! Con esto tienes un demo funcional que puedes adaptar y ampliar mientras avanzas en el curso.
