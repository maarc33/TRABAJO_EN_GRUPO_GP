# Calendario del proyecto - Moda Circular BCN

Estado a **12 de diciembre de 2026**. La exposición es el **17 de diciembre**.

- **Hecho:** todo salvo lo siguiente.
- **Pendiente:** el prototipo web y, cuando esté hecho, su revisión y la presentación.

```mermaid
gantt
    title Moda Circular BCN - Calendario de Proyecto (actualizado 12/12/2026)
    dateFormat  YYYY-MM-DD
    axisFormat  %d/%m
    todayMarker off

    section 1. Definición
    Definición del problema, objetivos y alcance :done, f1, 2026-10-20, 3d
    Configuración de GitHub, Kanban y Gantt      :done, f1b, 2026-10-20, 3d

    section 2. Investigación
    Análisis del contexto de Gràcia              :done, f2a, 2026-10-23, 2026-12-12
    Mapeo de usuarios, colaboradores y encuesta  :done, f2b, 2026-10-23, 2026-12-12

    section 3. Diseño
    Diseño del sistema (recogida/intercambio)    :done, f3a, 2026-11-02, 2026-12-12
    Requisitos del prototipo web                 :done, f3b, 2026-11-08, 2026-12-12

    section 4. Desarrollo
    Desarrollo del prototipo web (HTML, CSS, JS) :crit, f4, 2026-12-13, 3d

    section 5. Gestión
    Stakeholders, recursos, presupuesto, riesgos e indicadores :done, f5, 2026-11-12, 2026-12-12

    section 6. Cierre
    Revisión y evaluación de resultados          :f6a, 2026-12-16, 1d
    Preparación de la presentación final         :f6b, 2026-12-16, 1d
    Exposición                                   :milestone, crit, m1, 2026-12-17, 0d
```

## Notas

- Las fechas de **inicio** de las tareas hechas son las del plan inicial y todas terminan o están pendientes tal y como se visualiza.
- El desarrollo del prototipo está **comprimido** a 3-4 días (el PERT estimaba 14) para llegar a la exposición. Por eso será una versión básica pero funcional y navegable.
- La presentación se prepara cuando el prototipo esté hecho, así que depende directamente de él.
- Los calendarios cuentan días naturales, incluidos fines de semana.
