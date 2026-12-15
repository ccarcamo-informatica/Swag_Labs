# Estándares de Automatización QA - Playwright + TypeScript + BDD
## 1. Estándares Técnicos Permanentes
- Lenguaje: TypeScript estricto con `playwright-bdd` y Gherkin en español (`# language: es`).
- Patrón obligatorio: Page Object Model (POM). Los locators y métodos de interacción van en `pages/`, las aserciones `expect` van exclusivamente en `steps/`.
- Organización en espejo por página: Agrupa siempre `features/<pagina>.feature`, `pages/<Pagina>Page.ts` y `steps/<pagina>.steps.ts` según la vista principal donde ocurre la acción (ej. ordenamiento y carrito van en `inventory.*`, no en archivos sueltos). Si el archivo de esa página ya existe, extiende y reutiliza ese mismo archivo en lugar de crear uno nuevo.
- Credenciales: Nunca escribir URLs, usuarios ni contraseñas en código; leer siempre desde `process.env` (`APP_URL`, `APP_USER_1`, `APP_PASSWORD_1`, etc.).
- Multi-perfil: Utilizar bloques `Regla:` con `Antecedentes:` propios cuando distintos escenarios de un mismo `.feature` deban ejecutarse con diferentes perfiles (`Cuando inicia sesión con el perfil "N"`).
- Datos masivos: Almacenar listas de datos de prueba en archivos JSON dentro de `data/`.