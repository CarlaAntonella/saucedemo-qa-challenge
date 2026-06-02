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

## Arquitectura del Framework
Arquitectura del Framework
Se implementó un framework basado en Playwright + TypeScript utilizando el patrón Page Object Model (POM).

## Decisiones de diseño
Uso de Page Objects para separar lógica de negocio y selectores.
Uso de Fixtures para reutilizar configuración y páginas.
Separación de helpers reutilizables.
Configuración centralizada de Playwright.
Reportes automáticos.
Integración continua mediante GitHub Actions.

  
## Problemas Encontrados en la Aplicación 

Durante las pruebas exploratorias se detectaron los siguientes defectos:
Checkout permite continuar sin productos.
Usuario error_user presenta comportamientos inconsistentes.
Productos que no pueden agregarse correctamente al carrito.
Productos que no pueden removerse correctamente.
Inconsistencias entre detalle y listado.
Validaciones insuficientes en formularios.
Mensajes de error poco descriptivos.
Navegación inconsistente en algunos flujos.
Problemas de persistencia del estado.
Experiencia de usuario inconsistente entre perfiles de prueba.
 
## Riesgos Detectados para Producción 

Riesgo Alto
Flujo de compra inconsistente
El usuario puede avanzar en el checkout sin una validación robusta del contenido del carrito.
Impacto:
Compras inválidas
Errores de negocio
Mala experiencia de usuario
Gestión inconsistente de productos
Se detectaron comportamientos donde los productos no responden correctamente a acciones de agregar o remover.
Impacto:
Pérdida de ventas
Inconsistencias de inventario
Reclamos de usuarios
Usuario con comportamiento inestable
El perfil error_user evidencia fallas de estabilidad del sistema.
Impacto:
Flujos impredecibles
Difícil diagnóstico
Mayor tasa de incidentes

## Mejoras Propuestas

Prioridad 1
Corregir el flujo de carrito y checkout.
Motivo:
Es el proceso más crítico para el negocio.
Prioridad 2
Corregir inconsistencias de productos.
Motivo:
Impacta directamente en la conversión de ventas.
Prioridad 3
Fortalecer validaciones de formularios.
Motivo:
Mejora calidad de datos y experiencia de usuario.
Prioridad 4
Mejorar mensajes de error.
Motivo:
Reduce fricción y soporte operativo.
 
## Preguntas Obligatorias
 
## ¿Qué problemas encontraste en la aplicación? 

Se detectaron inconsistencias funcionales en el flujo de carrito y checkout, comportamientos inestables asociados al usuario error_user, problemas de interacción sobre productos y oportunidades de mejora en validaciones y experiencia de usuario.

## ¿Qué riesgos ves para producción? 

Los principales riesgos son errores en el flujo de compra, pérdida de consistencia de datos, comportamientos impredecibles y degradación de la experiencia del usuario.
 
## ¿Qué mejorarías primero y por qué? 

Priorizaría la corrección del flujo de carrito y checkout ya que representa el proceso de negocio más crítico y tiene impacto directo sobre la conversión y satisfacción del cliente.
 
## ¿Qué partes del framework refactorizarías si el proyecto creciera?

Centralización de datos de prueba.
Implementación de Data Factory.
Separación por capas de negocio.
Mayor reutilización de fixtures.
Estrategia de tags para ejecución selectiva.
Integración con métricas y observabilidad.
 
## ¿Cómo reducirías execution time?

Reutilización de sesiones autenticadas.
Ejecución por tags.
Eliminación de dependencias entre pruebas.
Optimización de fixtures compartidos.

## CI/CD
Se implementó GitHub Actions con:
Ejecución automática por push.
Ejecución headless.
Retries configurados.
Publicación de artifacts.
Generación de reportes Playwright.
Resultado validado mediante ejecución exitosa en GitHub Actions.
