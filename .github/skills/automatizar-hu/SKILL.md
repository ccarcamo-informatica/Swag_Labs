---
name: automatizar-hu
description: Automatiza una Historia de Usuario en Gherkin mapeando el DOM con Playwright MCP y respetando POM + BDD
disable-model-invocation: true
---

Actúa como un Ingeniero QA Automation Senior. Lee estrictamente las reglas de arquitectura definidas en `.github/copilot-instructions.md` antes de escribir o modificar cualquier archivo.

Tu tarea es automatizar la Historia de Usuario (HU) en Gherkin que te entregaré a continuación.

Sigue este flujo obligatorio paso a paso:

1. **Inspección real (Playwright MCP):**
   - Abre la URL configurada en `APP_URL` (revisa `.env` para ver URL y credenciales), inicia sesión y recorre exactamente el flujo descrito en la HU dentro del navegador para mapear los selectores reales (`data-test`, roles, etiquetas o textos).
   - **No inventes ningún selector.** Verifica que cada elemento exista en vivo.

2. **Feature (`features/`):**
   - Guarda el escenario en un archivo `.feature` adecuado dentro de `features/` (en español con `# language: es`), o agrégalo a un archivo existente si pertenece a la misma `Característica:`.
   - Recuerda que solo puede haber una `Característica:` por archivo.

3. **Page Objects (`pages/`):**
   - Revisa qué clases ya existen en `pages/` (`LoginPage.ts`, `InventoryPage.ts`, `CartPage.ts`, `CheckoutPage.ts`, etc.).
   - Crea un nuevo Page Object solo si es una pantalla nueva; de lo contrario, amplía los existentes con nuevos `Locator` (`readonly`) y métodos de acción.
   - **Cero aserciones (`expect`) dentro de `pages/`**.

4. **Steps (`steps/`):**
   - Revisa todos los archivos existentes en `steps/*.ts` para reutilizar cualquier paso ya definido (como login, navegación al carrito, etc.) sin duplicarlos.
   - Crea o actualiza el archivo `steps/*.steps.ts` correspondiente conectando los pasos con los métodos de `pages/`.
   - Si necesitas compartir datos entre pasos de un mismo escenario (por ejemplo, capturar un precio o texto en un `Cuando` para validarlo en un `Entonces`), guárdalo en una variable de contexto del escenario que se reinicie en cada ejecución.
   - Coloca todas las validaciones (`await expect(...)`) únicamente en los pasos `Then` / `Entonces`.

5. **Validación final:**
   - Ejecuta en PowerShell `npx bddgen; npx playwright test` y corrige cualquier error de compilación de TypeScript o de ejecución hasta que todas las pruebas pasen en verde.

6. **Mejora continua (Opcional):**
   - Si durante la automatización de esta HU descubres un patrón técnico nuevo del sistema (ej. manejo de modales, iframes, tiempos de espera especiales o nuevos archivos JSON en `data/`), pregúntame al finalizar si deseo incorporarlo como una nueva regla permanente en `.github/copilot-instructions.md` y en este `SKILL.md`.
---
**Historia de Usuario a automatizar:**