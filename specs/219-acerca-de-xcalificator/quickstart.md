# Verificación de la página «Acerca de»

1. Desde `frontend`, ejecutar `npm ci`, `npm run build` y `npm run preview`.
2. Abrir la portada sin sesión. Activar «Acerca de» con el teclado y comprobar que el título de `/acerca-de` recibe el foco.
3. Verificar los dos logos, los roles del equipo, los enlaces institucionales y el enlace al repositorio de entrega. Repetir en móvil y escritorio con ambos temas.
4. Comprobar el retorno al inicio y las entradas directas `/acerca-de`, `/acerca-de/` y `/#acerca-de`.
5. Ejecutar las pruebas de portada, página, rutas y metadatos del frontend. Desde la raíz, ejecutar `python -m pytest tests/spec_governance -q` y `python scripts/build_system_inventory.py --check`.

## Resultado local

- La compilación, el lint de los archivos modificados, las 49 pruebas del frontend y las 88 pruebas de gobernanza pasaron. El inventario registra 700 superficies.
- En Edge, a 384 y 1280 px, se comprobó la navegación con teclado, el acceso sin sesión y la carga de los dos logos. Los créditos y los enlaces a la copia pública se verificaron en la página y la portada. Se revisaron ambos temas.
- La auditoría de dependencias de producción de la versión de entrega detectó hallazgos en Axios, KaTeX, parse5 y React Router. El cambio de la página conserva el archivo de dependencias de la entrega.
