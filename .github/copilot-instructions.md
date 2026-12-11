# Reglas de Arquitectura del Proyecto (Playwright + TypeScript + BDD Gherkin + POM)

Este proyecto utiliza estrictamente **Behavior-Driven Development (BDD)** con `playwright-bdd` y el patrón **Page Object Model (POM)**. Todo código generado o modificado debe cumplir con estas reglas:

1. **Separación de responsabilidades**:
   - **Carpeta `features/`**: Archivos `.feature` escritos en Gherkin (usar `# language: es`). Describen el comportamiento de negocio desde la perspectiva del usuario, sin detalles técnicos ni selectores.
   - **Carpeta `steps/`**: Archivos `*.steps.ts` que usan `createBdd()` de `playwright-bdd`. Conectan los pasos de Gherkin (`Given`, `When`, `Then`) con los métodos de los Page Objects. Nunca deben contener selectores directos (`page.locator`, `page.getByRole`, etc.).
   - **Carpeta `pages/`**: Clases `NombrePage.ts` que encapsulan los `Locator` como propiedades `readonly` y exponen métodos de acción.

2. **Aserciones (`expect`)**:
   - Todas las validaciones (`await expect(...)`) deben ir exclusivamente en los pasos `Then` dentro de `steps/*.steps.ts`, nunca dentro de `pages/`.

3. **Prioridad de selectores**:
   - En `pages/`, usar selectores resilientes en este orden: `getByRole`, `getByLabel`, `getByPlaceholder`, `getByText`, `getByTestId`. Evitar XPath o CSS frágiles.

4. **Variables de entorno**:
   - Nunca escribir credenciales ni URLs fijas en `.feature`, `.steps.ts` ni `pages/`. Usar `process.env.NOMBRE_VARIABLE!` configuradas mediante `dotenv`.

5. **Mapeo del DOM real**:
   - Nunca inventes ni supongas selectores (`id`, `class`, `getByRole`, etc.).
   - Ante una nueva Historia de Usuario o `.feature`, utiliza primero las herramientas de Playwright (Playwright MCP o CLI) para abrir la página en vivo, inspeccionar el DOM real y verificar que cada selector exista antes de escribir el código en `pages/`.