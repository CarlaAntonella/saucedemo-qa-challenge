# SauceDemo QA Automation Challenge

Proyecto de automatización E2E para SauceDemo con Playwright + TypeScript.

## Alcance cubierto

### Login
- Login válido
- Login inválido
- Validaciones obligatorias

### Inventory
- Listado de productos
- Validación de nombres
- Validación de precios
- Sorting

### Cart
- Agregar productos
- Remover productos
- Validar contador
- Validar persistencia

### Checkout
- Flujo completo
- Validaciones obligatorias
- Cancelación de checkout
- Validación final

### Error Handling
- Detección de comportamiento inconsistente
- Waits adecuados
- Manejo de errores intermitentes
- Reducción de flaky behavior

## Requerimientos técnicos implementados

- Page Objects
- Fixtures
- Reporting HTML/JUnit
- Screenshots on failure
- Traces/videos on failure
- Configuración por environment
- Parallel execution
- Retries
- GitHub Actions
- Headless execution
- Artifacts de reportes

## Instalación

```bash
npm install
npx playwright install
```

## Ejecución

```bash
npm test
```

## Ejecutar por browser

```bash
BROWSER=chromium npm test
BROWSER=firefox npm test
BROWSER=webkit npm test
```

## Variables de entorno

```bash
BASE_URL=https://www.saucedemo.com
STANDARD_USER=standard_user
LOCKED_USER=locked_out_user
ERROR_USER=error_user
PASSWORD=secret_sauce
BROWSER=chromium
```

## Reporte

```powershell
npx playwright show-report
```
## Corrida. 

npx playright test
 
