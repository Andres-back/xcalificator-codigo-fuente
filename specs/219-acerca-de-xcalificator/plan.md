# Plan para el «Acerca de» de XCalificator

**Rama** `codex/219-acerca-de-xcalificator` · **Fecha** 2026-12-27 · **Spec** [spec.md](./spec.md) · **Issue** [#1](https://github.com/Andres-back/xcalificator-codigo-fuente/issues/1)

## Resumen

Incorporar el contexto académico en `/acerca-de` y añadir el enlace a la portada. La página incluye propósito, logos, descripciones institucionales y créditos por rol. El enlace anterior redirige a la página nueva.

## Contexto técnico

| Área | Implementación |
| --- | --- |
| Interfaz | React, TypeScript y clases de Tailwind existentes en la portada. |
| Recursos | Dos PNG con dimensiones y texto alternativo, servidos por la misma aplicación y cargados al acercarse a la sección. |
| Persistencia | Contenido estático del frontend. |
| Dependencias | Actualizar Axios, KaTeX, parse5 y React Router para resolver los hallazgos de producción. Usar una sola versión de KaTeX en el renderizado de Markdown y actualizar jsdom, Vite y Vitest para corregir los hallazgos de desarrollo. |
| Backend | Compilar la revisión oficial de Pillow [f1d7ae1](https://github.com/python-pillow/Pillow/commit/f1d7ae17507a9131ee5f7599dd045a6ef4d40e08) y fijar el SHA-256 del archivo fuente. Instalar las bibliotecas de imagen antes de compilar y usar los paquetes construidos en la imagen final. |
| Pruebas | Prueba de regresión en Vitest, compilación, lint de los archivos afectados y navegación en navegador. |
| Plataforma | Rutas públicas en navegador. La entrada de la aplicación instalada conserva su redirección a `/app`. |

## Verificación de la constitución

- Roles y datos. La sección es pública y contiene únicamente créditos académicos solicitados e información institucional pública.
- Integridad. La intervención se limita a la presentación de la portada. La revisión docente y la publicación de calificaciones conservan su flujo.
- Accesibilidad. Encabezado compartido, secciones con nombre, foco inicial en el título de la página nueva y logos sobre fondo blanco.
- Gobernanza. Issue, rama `codex/`, revisión de especificación y plan, pruebas y PR antes de integrar en `main`.

## Estructura del proyecto

- `frontend/src/modules/auth/AboutPage.tsx` contiene la página y `PublicSiteHeader.tsx` comparte la navegación con la portada.
- `frontend/src/modules/auth/LandingPage.tsx` redirige el ancla anterior. El router, el arranque de sesión y los metadatos reconocen la nueva ruta pública. Los enlaces al código usan la URL pública definida en `frontend/src/config/seo.ts`.
- `frontend/public/branding/` contiene los dos logos.
- Las pruebas de portada, página independiente, arranque de sesión y metadatos cubren la navegación y el contenido público.
- `specs/README.md` y `tests/spec_governance/test_spec_baseline.py` incorporan la especificación al índice y a la línea base.

## Validación visual y reversión

- Comprobar «Acerca de» con teclado, medir el enlace en 384 px, confirmar que ambos logos cargan y revisar claro/oscuro en 384 px y escritorio. Probar el enlace directo y el anterior.
- Verificar que «Ingresar» y «Crear cuenta» sigan visibles y que las rutas de entrada instalada y pública pasen sus pruebas.
- Ejecutar `npm audit` con y sin dependencias de desarrollo. Comprobar el renderizado de fórmulas en línea y en bloque.
- Ejecutar `pip-audit` y las pruebas del backend. La revisión de desarrollo de Pillow carece de metadatos en PyPI. Validar su versión y la corrección de ImageMath con una prueba de regresión. Sustituir la referencia al código fuente por Pillow 13.1.0 estable cuando esté disponible y pase la auditoría.
- Para retirar la página, revertir el commit del PR en este repositorio.
