---
name: automatizar-hu
description: Automatiza Historias de Usuario en Playwright + TypeScript + BDD (Gherkin) bajo Page Object Model inspeccionando el DOM real con Playwright MCP.
disable-model-invocation: true
---
Cuando el usuario entregue una Historia de Usuario o escenario Gherkin, sigue estrictamente estos pasos:
1. **Inspección real con Playwright MCP:** Navega a la `APP_URL` definida en `.env` usando las herramientas MCP de Playwright para mapear los selectores reales (priorizando `getByRole`, `getByLabel`, `getByPlaceholder` y `getByTestId`). Nunca inventes selectores.
2. **Organización en espejo por página (POM):** Identifica la página o vista principal donde se realiza la acción (ej. `login`, `inventory`, `checkout`). Si `pages/<Pagina>Page.ts` ya existe, agrega los nuevos locators y métodos allí; solo crea un nuevo archivo cuando se trate de una página distinta del sistema.
3. **Escenarios Gherkin y Multi-Perfil (`Regla:`):**
   - Escribe o amplía el archivo `features/<pagina>.feature` correspondiente en español (`# language: es`), etiquetando con `@smoke`, `@regresion` o planes específicos. No crees archivos `.feature` separados para acciones que pertenecen a una página ya existente.
   - Si un mismo `.feature` requiere escenarios ejecutados con distintos perfiles de usuario de `.env` (`APP_USER_1`, `APP_USER_2`, `APP_USER_3`, etc.), divide el archivo usando bloques `Regla:` (`Rule:`), asignando a cada bloque su propio `Antecedentes:` con el paso `Cuando inicia sesión con el perfil "N"`.
4. **Definición de Pasos (`steps/<pagina>.steps.ts`):** Implementa o amplía los steps en el archivo espejo de esa página, reutilizando los Page Objects y colocando todas las aserciones (`expect`) en los steps. Para login por perfil, lee `process.env[\`APP_USER_${numPerfil}\`]` y `process.env[\`APP_PASSWORD_${numPerfil}\`]`.
5. **Validación en verde (Con límite de reintentos):**
   - Ejecuta `npx bddgen && npx playwright test` en la terminal.
   - Si ocurre un fallo por un selector o error de sintaxis, realiza **máximo 2 intentos de autocorrección**.
   - Si tras 2 intentos sigue fallando (o si detectas un error de entorno/navegador como `Target crashed`), detente de inmediato e informa el error exacto al usuario sin seguir consumiendo consultas.

6. **Mejora continua (Opcional):** Si durante la automatización descubres un patrón técnico nuevo del sistema (modales, iframes, tiempos de espera especiales o archivos JSON en `data/`), pregúntame al finalizar si deseo incorporarlo como regla permanente en `.github/copilot-instructions.md` y en este `SKILL.md`.
