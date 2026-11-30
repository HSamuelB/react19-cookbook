# CookBook — React 19

CookBook es una aplicación web para consultar, publicar, editar, eliminar y guardar recetas de cocina como favoritas. Fue desarrollada como actividad práctica del programa de Análisis y Desarrollo de Software (ADSO) del SENA, aplicando los fundamentos de React y la comunicación con una API REST.

## Tecnologías utilizadas

- React 19: construcción de interfaces mediante componentes reutilizables.
- Vite: servidor de desarrollo y herramienta de compilación.
- Tailwind CSS 4: diseño y estilos responsivos.
- React Router 7: navegación y gestión de rutas.
- JSON Server: simulación de una API REST.
- React Icons: iconos de la interfaz.
- React Toastify: notificaciones.
- React Spinners: indicadores de carga.
- ESLint: análisis estático del código.
- Git: control de versiones.

## Instalación y ejecución

### 1. Instalar las dependencias

```bash
npm install
```

### 2. Iniciar la API

En una terminal, ejecutar:

```bash
npm run server
```

La API estará disponible en:

http://localhost:5000/recipes

### 3. Iniciar la aplicación

En una segunda terminal, ejecutar:

```bash
npm run dev
```

La aplicación estará disponible en:

http://localhost:3000

Ambas terminales deben permanecer abiertas durante la ejecución.

## Funcionalidades implementadas

| Requisito | Funcionalidad | Estado |
|---|---|---|
| RF-01 | Layout y navegación | Implementado |
| RF-02 | Portada y recetas recientes | Implementado |
| RF-03 | Listado de recetas | Implementado |
| RF-04 | Detalle de una receta mediante loader | Implementado |
| RF-05 | Creación de recetas | Implementado |
| RF-06 | Edición de recetas | Implementado |
| RF-07 | Eliminación con confirmación | Implementado |
| RF-08 | Manejo de rutas y errores | Implementado |
| RF-09 | Diseño responsivo | Implementado |
| RF-10 | Búsqueda y filtros combinados | Implementado |
| RF-11 | Ingredientes y pasos dinámicos | Implementado |
| RF-12 | Sistema de favoritos | Implementado |
| RF-13 | Validaciones adicionales | Parcial |
| RF-14 | Paginación desde el servidor | Implementado |

Los formularios cuentan con validaciones básicas mediante HTML y JavaScript. No se implementaron los retos adicionales de React 19 (RT-01 a RT-06).

## Rutas de la aplicación

| Ruta | Descripción |
|---|---|
| `/` | Página de inicio |
| `/recipes` | Listado de recetas |
| `/recipes/:id` | Detalle de una receta |
| `/add-recipe` | Publicación de una receta |
| `/edit-recipe/:id` | Edición de una receta |
| `/favorites` | Listado de recetas favoritas |
| `*` | Página no encontrada |

## Estructura del proyecto

```text
react19-cookbook/
├── screenshots/
├── src/
│   ├── components/
│   ├── layouts/
│   ├── loaders/
│   ├── pages/
│   ├── services/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── db.json
├── package.json
├── vite.config.js
└── README.md
```

## Decisiones técnicas

### Componentes reutilizables

Se utilizaron componentes independientes para evitar la duplicación de código. RecipeForm permite crear y editar recetas, mientras que RecipeListing se reutiliza en la portada, el listado general y la página de favoritos.

### Comunicación con la API

Las peticiones HTTP se centralizaron en el archivo `recipesApi.js`, separando la comunicación con el servidor de la lógica de presentación.

Se configuró un proxy en Vite para redirigir las peticiones realizadas a `/api` hacia JSON Server.

### Gestión de favoritos

Los favoritos se almacenan directamente en `db.json` mediante peticiones PATCH. Esta decisión permite conservar los cambios después de recargar el navegador.

Como la aplicación no cuenta con autenticación, los favoritos son compartidos por los usuarios de la misma instancia de la API.

### Búsqueda y paginación

Inicialmente, los filtros se realizaban en el cliente mediante métodos de arreglos. Posteriormente, se trasladaron al servidor para permitir su combinación con la paginación.

Se muestran seis recetas por página y se reinicia la paginación cuando cambia un filtro.

### Manejo de peticiones asíncronas

Se utilizaron async/await, try/catch y estados de carga y error. También se implementó una función de limpieza en useEffect para evitar que respuestas antiguas sobrescriban resultados más recientes.

## Problemas encontrados y soluciones

### 1. Instalación de JSON Server

La instalación mediante la etiqueta `@beta` generó un error ETARGET porque dicha etiqueta no estaba disponible.

Se consultaron las versiones disponibles y se instaló explícitamente la versión `1.0.0-beta.15`.

### 2. Compatibilidad de React Router

Inicialmente se instaló una versión diferente de la solicitada en la actividad.

Se corrigió la dependencia instalando React Router 7.

### 3. Búsqueda y paginación

Al incorporar la paginación, realizar los filtros únicamente sobre las recetas descargadas podía excluir resultados de otras páginas.

Se solucionó enviando los filtros y los parámetros de paginación directamente a la API mediante URLSearchParams.

### 4. Error de ESLint relacionado con Fast Refresh

El archivo RecipePage.jsx exportaba un componente y una función loader, lo que generaba un error de la regla `react-refresh/only-export-components`.

Se solucionó trasladando el loader a un archivo independiente dentro de la carpeta loaders.

## Capturas de pantalla

### Página de inicio

![Página de inicio](screenshots/home.png)

### Listado de recetas

![Listado de recetas](screenshots/recipes.png)

### Detalle de una receta

![Detalle de receta](screenshots/detail.png)

### Formulario de recetas

![Formulario](screenshots/form.png)

## Verificación del código

```bash
npm run lint
npm run build
```

Ambos comandos finalizaron correctamente, sin errores de ESLint ni de compilación.

## Autor

Hernán Samuel Beltrán Benítez

Aprendiz de Análisis y Desarrollo de Software — SENA.

2026.