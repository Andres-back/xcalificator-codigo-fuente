# Verificación de la página «Acerca de»

1. Desde `frontend`, ejecutar `npm ci`, `npm run build` y `npm run preview`.
2. Abrir la portada sin sesión. Activar «Acerca de» con el teclado y comprobar que el título de `/acerca-de` recibe el foco.
3. Verificar los dos logos, los roles del equipo, los enlaces institucionales y el enlace al repositorio de entrega. Repetir en móvil y escritorio con ambos temas.
4. Comprobar el retorno al inicio y las entradas directas `/acerca-de`, `/acerca-de/` y `/#acerca-de`.
5. Ejecutar las pruebas de portada, página, rutas y metadatos del frontend. Desde la raíz, ejecutar `python -m pytest tests/spec_governance -q` y `python scripts/build_system_inventory.py --check`.

## Resultado local

- La compilación, el lint de los archivos modificados, las 49 pruebas del frontend y las 88 pruebas de gobernanza pasaron. El inventario registra 700 superficies.
- En Edge, a 384 y 1280 px, se comprobó la navegación con teclado, el acceso sin sesión y la carga de los dos logos. Los créditos y los enlaces a la copia pública se verificaron en la página y la portada. Se revisaron ambos temas.
- La auditoría de npm registró cero vulnerabilidades en producción y en el conjunto completo de dependencias del frontend. Se actualizaron Axios a 1.23.0, KaTeX a 0.19.3, parse5 a 8.1.1 y React Router a 7.18.8.
- Se verificó el renderizado de fórmulas en línea y en bloque con React Markdown y KaTeX. Las herramientas de desarrollo usan jsdom 27.4.0, Vite 8.4.6 y Vitest 4.1.12.
- Con jsdom 27, la prueba móvil de calificaciones detectó que el nombre accesible del botón unía dos palabras. Se añadió el espacio entre la acción y «materia o evaluación». Pasaron las 13 pruebas de `CalificacionesWorkspace.mobile.test.tsx`.
- La suite de frontend pasó las 1.735 pruebas. La prueba de matrícula de una cuenta existente espera la confirmación de la interfaz antes de comprobar el envío. Pasó tres veces en Edge.
- La corrección de Pillow para CVE-2026-137940 se verificó en la compilación de Docker y en las dos pruebas de `test_pillow_security.py`. La auditoría de PyPI cubrió los paquetes publicados. La revisión de Pillow 13.1.0.dev0 se verificó por commit, SHA-256 y prueba de regresión.
