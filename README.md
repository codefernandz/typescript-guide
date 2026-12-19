# TypeScript Guide

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Prettier](https://img.shields.io/badge/Prettier-F7B93E?style=for-the-badge&logo=prettier&logoColor=white)

Guía práctica para aprender TypeScript mediante ejemplos, ejercicios y pequeñas aplicaciones. El proyecto utiliza Vite para el entorno de desarrollo y Prettier para mantener un formato consistente.

## Contenido

- [Requisitos](#requisitos)
- [Instalación](#instalación)
- [Comandos disponibles](#comandos-disponibles)
- [Cómo ejecutar los ejemplos](#cómo-ejecutar-los-ejemplos)
- [Temas y proyectos](#temas-y-proyectos)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Formato del código](#formato-del-código)

## Requisitos

- Node.js `^20.19.0` o `>=22.12.0`
- npm

## Instalación

Clona el repositorio y accede al directorio del proyecto. Después, instala las dependencias:

```bash
npm install
```

## Comandos disponibles

| Comando                | Descripción                                                                     |
| ---------------------- | ------------------------------------------------------------------------------- |
| `npm run dev`          | Inicia el servidor de desarrollo de Vite.                                       |
| `npm run build`        | Comprueba los tipos de TypeScript y genera la versión de producción en `dist/`. |
| `npm run preview`      | Sirve localmente la compilación de producción.                                  |
| `npm run format`       | Formatea los archivos compatibles con Prettier.                                 |
| `npm run format:check` | Comprueba el formato sin modificar los archivos.                                |

Para iniciar el entorno de desarrollo:

```bash
npm run dev
```

## Cómo ejecutar los ejemplos

Por defecto, `src/main.ts` muestra una página de bienvenida e importa `src/typescript/index.ts`, que funciona como índice para activar las lecciones.

Para ejecutar una lección:

1. Abre `src/typescript/index.ts`.
2. Añade un import del ejemplo que quieras probar. Por ejemplo:

   ```ts
   import './fundamentals/05-loops';
   ```

3. Inicia el servidor con `npm run dev`. Los ejemplos que usan `console.log` muestran sus resultados en la consola del navegador.

Para ejecutar una de las aplicaciones de interfaz:

1. En `src/main.ts`, cambia `import './typescript';` por `import './app';`.
2. En `src/app/index.ts`, deja activa la aplicación que quieras probar. Actualmente está seleccionado Color Flipper; también puedes activar CRUD Tasks.

## Temas y proyectos

- **Fundamentos:** tipos de datos, objetos, arrays, condicionales, bucles y funciones.
- **DOM:** selección y creación de elementos, eventos, clases, plantillas y renderizado.
- **ES6+:** destructuring, spread, rest, métodos de arrays, promesas, `async`/`await` y Fetch API.
- **Fechas:** ejemplos de fechas y tiempo.
- **Ejercicios:** problemas de lógica y práctica con arrays y funciones.
- **Componentes:** componentes reutilizables para interfaces.
- **Almacenamiento:** operaciones CRUD usando `localStorage`.
- **Aplicaciones:** Color Flipper y un gestor de tareas CRUD.

## Estructura del proyecto

```text
typescript-guide/
├── public/                 # Recursos públicos
├── src/
│   ├── app/                # Aplicaciones interactivas
│   ├── assets/             # Recursos importados por la aplicación
│   ├── typescript/         # Lecciones, ejercicios y utilidades
│   ├── main.ts             # Punto de entrada de Vite
│   └── style.css           # Estilos globales
├── index.html
├── package.json
├── tsconfig.json
├── .prettierrc
└── .prettierignore
```

## Formato del código

La configuración de Prettier se encuentra en `.prettierrc`. Para formatear el proyecto, ejecuta:

```bash
npm run format
```

Para comprobar el formato sin realizar cambios:

```bash
npm run format:check
```
