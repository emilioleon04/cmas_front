# CMAS Frontend

Proyecto frontend para la aplicación CMAS. Contiene la interfaz de usuario, configuraciones y scripts para desarrollo y despliegue.

## Tabla de contenidos
- Descripción
- Requisitos
- Instalación
- Scripts útiles
- Estructura del proyecto
- Variables de entorno
- Contribuir
- Licencia

## Descripción
Interfaz de cliente (SPA) construida con tecnologías web modernas. Este repositorio contiene la configuración, componentes y assets necesarios para desarrollar y desplegar la aplicación.

## Requisitos
- Node.js >= 16
- npm >= 8 o yarn >= 1.22
- Git

## Instalación
1. Clonar el repositorio:
    git clone <URL-del-repositorio>
2. Entrar al directorio:
    cd cmas_front
3. Instalar dependencias:
    npm install
    # o
    yarn install

## Scripts (ejemplos)
- npm run dev — Ejecuta servidor de desarrollo con recarga en caliente.
- npm run build — Genera artefactos de producción en /dist o /build.
- npm run start — Sirve la versión construida (usualmente usada en producción).
- npm run lint — Ejecuta linters (ESLint, stylelint).
- npm run test — Ejecuta pruebas unitarias.

Ajusta los comandos según el framework usado (Vite, Create React App, Next.js, Vue CLI, etc).

## Estructura sugerida
- src/ — código fuente (components, pages, styles, hooks, utils)
- public/ — assets estáticos
- config/ — configuraciones de build y despliegue
- tests/ — pruebas
- .env.example — variables de entorno de ejemplo
- README.md — documentación (este archivo)

## Variables de entorno
Crear un archivo `.env` (no subir al repositorio) con las variables necesarias. Ejemplo:
VITE_API_URL=https://api.example.com
VITE_GOOGLE_ANALYTICS_ID=

Ajustar prefijos según el bundler (VITE_, NEXT_PUBLIC_, REACT_APP_).

## Buenas prácticas
- Mantener componentes pequeños y reutilizables.
- Documentar props y contratos de API.
- Añadir pruebas para lógica crítica.
- Usar linter y formateador (ESLint + Prettier).

## Contribuir
1. Crear una rama con prefijo feature/ o fix/
2. Hacer commits atómicos y descriptivos
3. Abrir Pull Request hacia main/master con descripción y checklist

## Licencia
Agregar la licencia apropiada en LICENSE. Si no se ha decidido, usar una licencia permissiva (p. ej. MIT).

Si quieres, adapto este README al framework específico (React/Vue/Angular) o añado comandos concretos.