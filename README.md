# AWS QuickSight Executive Dashboard

Caso práctico para definir un dataset ejecutivo sobre Redshift y KPIs de ventas/margen para QuickSight.

## Arquitectura

```mermaid
flowchart LR
  RS[Redshift fact_sales + dimensions] --> QS[QuickSight Dataset]
  QS --> SPICE[SPICE]
  SPICE --> DASH[Executive Dashboard]

```

## Qué incluye este repositorio

- Código y configuraciones versionables para reproducir el ejercicio.
- Datos de ejemplo cuando el material no incluía el dataset original.
- Checklist de ejecución y evidencias para documentar el laboratorio.
- Variables sensibles fuera del repositorio mediante `.env`/parámetros.

## Alcance

Este repositorio prepara la implementación, pero los recursos cloud deben crearse/ejecutarse en tu propia cuenta y pueden generar costos.



## Fuente académica

Sesión 5 — Data Delivery, Visualization & Machine Learning en AWS (caso práctico: dashboard ejecutivo).

> No se incluyen los PDFs/PPTX del curso. El código de este repositorio es una implementación propia basada en los requerimientos del material proporcionado.

## Evidencias sugeridas para la entrega

Consulta `evidence/README.md` y agrega allí tus capturas antes de entregar o publicar.
