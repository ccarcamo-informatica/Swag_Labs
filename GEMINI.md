# Estándares de Automatización QA - Playwright + TypeScript + BDD
## 1. Estándares Técnicos Permanentes
- Lenguaje: TypeScript estricto con `playwright-bdd` y Gherkin en español (`# language: es`).
- Patrón obligatorio: Page Object Model (POM). Los locators y métodos de interacción van en `pages/`, las aserciones `expect` van exclusivamente en `steps/`.
- Organización en espejo por página: Agrupa siempre `features/<pagina>.feature`, `pages/<Pagina>Page.ts` y `steps/<pagina>.steps.ts` según la vista principal donde ocurre la acción (ej. ordenamiento y carrito van en `inventory.*`, no en archivos sueltos). Si el archivo de esa página ya existe, extiende y reutiliza ese mismo archivo en lugar de crear uno nuevo.
- Credenciales: Nunca escribir URLs, usuarios ni contraseñas en código; leer siempre desde `process.env` (`APP_URL`, `APP_USER_1`, `APP_PASSWORD_1`, etc.).
- Multi-perfil: Utilizar bloques `Regla:` con `Antecedentes:` propios cuando distintos escenarios de un mismo `.feature` deban ejecutarse con diferentes perfiles (`Cuando inicia sesión con el perfil "N"`).
- Datos masivos: Almacenar listas de datos de prueba en archivos JSON dentro de `data/`.

## 2. Flujo de Trabajo al recibir una Historia de Usuario o Escenario
Cuando el usuario entregue una Historia de Usuario o escenario Gherkin, sigue estrictamente estos pasos:
1. **Inspección real con Playwright MCP:** Navega a la `APP_URL` definida en `.env` usando las herramientas MCP de Playwright para mapear los selectores reales (priorizando `getByRole`, `getByLabel`, `getByPlaceholder` y `getByTestId`). Nunca inventes selectores.
2. **Organización en espejo por página (POM):** Identifica la página o vista principal donde se realiza la acción (ej. `login`, `inventory`, `checkout`). Si `pages/<Pagina>Page.ts` ya existe, agrega los nuevos locators y métodos allí; solo crea un nuevo archivo cuando se trate de una página distinta del sistema.
3. **Escenarios Gherkin y Multi-Perfil (`Regla:`):**
   - Escribe o amplía el archivo `features/<pagina>.feature` correspondiente en español (`# language: es`), etiquetando con `@smoke`, `@regresion` o planes específicos. No crees archivos `.feature` separados para acciones que pertenecen a una página ya existente.
   - Si un mismo `.feature` requiere escenarios ejecutados con distintos perfiles de usuario de `.env` (`APP_USER_1`, `APP_USER_2`, `APP_USER_3`, etc.), divide el archivo usando bloques `Regla:` (`Rule:`), asignando a cada bloque su propio `Antecedentes:` con el paso `Cuando inicia sesión con el perfil "N"`.
4. **Definición de Pasos (`steps/<pagina>.steps.ts`):** Implementa o amplía los steps en el archivo espejo de esa página, reutilizando los Page Objects y colocando todas las aserciones (`expect`) en los steps. Para login por perfil, lee `process.env[\`APP_USER_${numPerfil}\`]` y `process.env[\`APP_PASSWORD_${numPerfil}\`]`.
5. **Validación en verde:** Ejecuta `npx bddgen; npx playwright test` en la terminal y corrige cualquier fallo hasta que todos los escenarios pasen.
6. **Mejora continua (Opcional):** Si durante la automatización descubres un patrón técnico nuevo del sistema (modales, iframes, tiempos de espera especiales o archivos JSON en `data/`), pregunta al finalizar si deseas incorporarlo como regla permanente en este archivo `GEMINI.md`.