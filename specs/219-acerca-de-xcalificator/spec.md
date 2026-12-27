# Especificación de la página «Acerca de»

**Rama** `codex/219-acerca-de-xcalificator` · **Creada** 2026-12-27 · **Estado** Aprobada · **Issue** [#1](https://github.com/Andres-back/xcalificator-codigo-fuente/issues/1)

## Escenarios de usuario y pruebas

### Historia 1 — Consultar el origen y los créditos del proyecto (P1)

Como visitante de XCalificator, quiero saber por qué se creó la plataforma, cuál es su vínculo académico y quiénes hicieron y asesoraron el trabajo de grado.

**Prueba independiente**. Abrir la portada sin sesión, activar «Acerca de» para entrar a `/acerca-de` y reconocer la institución, el grupo de investigación y el equipo.

1. **Dada** la portada pública, **cuando** activo «Acerca de» en el encabezado, **entonces** llego a una página propia con un enlace para volver al inicio.
2. **Dada** la sección, **cuando** leo el contexto académico, **entonces** veo el propósito del trabajo de grado, el vínculo con UniPutumayo y VirtuaLab, los dos logos y un enlace a cada sitio.
3. **Dada** la sección, **cuando** consulto el equipo, **entonces** veo los dos autores y el asesor de grado bajo sus respectivos roles.

### Casos límite

- En un celular estrecho, el enlace sigue visible y el texto se puede leer sin desplazamiento horizontal.
- Cuando una imagen no carga, su texto alternativo identifica el logo y el nombre de la organización también aparece en el contenido.
- Los enlaces compartidos con `/#acerca-de` abren la nueva página.

## Requisitos

- **FR-001**. La portada pública muestra en el encabezado el enlace a la página independiente «Acerca de». La página se puede abrir directamente sin iniciar sesión y ofrece un regreso al inicio.
- **FR-002**. La sección explica el propósito de XCalificator y su relación con la Institución Universitaria del Putumayo y el Grupo de Investigación VirtuaLab. Identifica a cada organización con su logo, texto alternativo y enlace a su sitio.
- **FR-003**. La página y el README acreditan a Daniel Felipe Mora Rosas y Samir Andrés Ardila como autores y a Jhoni Ricardo Cerón Chaves como asesor del trabajo de grado.
- **FR-004**. La sección y su enlace se pueden consultar con teclado y en escritorio o celular, con el tema claro u oscuro.
- **FR-005**. La portada reserva el contexto académico y los créditos para la nueva página. Los visitantes que abran `/#acerca-de` llegan a `/acerca-de`.
- **FR-006**. La entrega incluye la corrección oficial de Pillow para CVE-2026-137940. La compilación verifica la integridad del código fuente y las pruebas comprueban el procesamiento de imágenes y la corrección junto a la auditoría de dependencias.

## Criterios de éxito

- **SC-001**. El visitante llega al contenido institucional en una activación desde el encabezado.
- **SC-002**. Se muestran las dos organizaciones y los tres créditos con su rol correspondiente.
- **SC-003**. En una pantalla de 384 px y en escritorio, se puede leer la sección completa y activar sus enlaces sin desplazamiento horizontal.

## Supuestos

- Los créditos usan los nombres solicitados y el nombre completo del asesor que figura en la fuente institucional.
- El sitio del grupo publica los dos logos y se usa como fuente de los archivos. La información institucional se resume a partir de los sitios públicos. [VirtuaLab](https://virtualabitp.wordpress.com/) · [UniPutumayo](https://itp.edu.co/ITP2022/?p=1250)

## Añade, reutiliza y retira

| Área | Qué añade | Qué reutiliza | Qué texto o control retira o reubica |
| --- | --- | --- | --- |
| Portada pública | Enlace a `/acerca-de` y compatibilidad con el enlace anterior | Encabezado y control de tema | Los enlaces de código apuntan al repositorio de la entrega. |
| Acerca de | Propósito del proyecto, contexto académico y equipo | Identidad visual, logos y nombres aprobados | Los créditos quedan agrupados en su propia página. |

## Evidencia visual requerida

- Revisar la portada y la página independiente en escritorio y en 384 px, en claro y oscuro. Verificar el recorrido con teclado, la entrada directa, la redirección anterior y la carga de los dos logos.
- La entrega pública incorpora la página independiente sobre el commit original de la tesis, `f0b2fc4`. Los enlaces al código llevan a este repositorio.

## Inventario técnico

- [Ruta pública `/acerca-de`](./inventory.md).
