# PERT - Moda Circular BCN

Actualitzat el 12/12/2026 segons el README i l'estat de l'equip: el prototipo pasa a ser una **web (HTML, CSS y JavaScript)** y la gestión incluye ahora stakeholders, gobernanza y comunicación.

## Activitats i duracions

| Codi | Activitat | Predecessora | a | m | b | te | Variància | Estat |
|------|-----------|--------------|---|---|---|----|----------|-------|
| A | Definició del problema, objectius i abast | - | 2 | 3 | 4 | 3 | 0,11 | Acabada |
| B | Configuració de GitHub, Kanban i Gantt | - | 2 | 3 | 4 | 3 | 0,11 | Acabada |
| C | Anàlisi del context de Gràcia | A | 3 | 5 | 7 | 5 | 0,44 | Acabada |
| D | Mapeig d'usuaris, col·laboradors i enquesta | C | 3 | 5 | 7 | 5 | 0,44 | Acabada |
| E | Disseny del sistema (recollida/intercanvi) | D | 4 | 6 | 8 | 6 | 0,44 | Acabada |
| F | Requisits del prototip web | E | 3 | 4 | 5 | 4 | 0,11 | Acabada |
| G | Desenvolupament del prototip web (HTML, CSS i JS) | F | 10 | 14 | 18 | 14 | 1,78 | Pendent |
| H | Stakeholders, governança, comunicació, recursos, pressupost, riscos i indicadors | F | 5 | 7 | 9 | 7 | 0,44 | Acabada |
| I | Revisió i avaluació de resultats | G, H | 3 | 4 | 5 | 4 | 0,11 | Pendent |
| J | Preparació de la presentació final | I | 2 | 3 | 4 | 3 | 0,11 | Pendent |

Canvis respecte a la versió anterior: G ja no és App Inventor sinó una web; F passa a ser «prototip web»; D inclou l'enquesta; H amplia el seu nom amb els elements que ara recull el README. **Les estimacions a, m i b no s'han modificat.**

## Fórmules utilitzades

Duració esperada:

te = (a + 4m + b) / 6

Variància:

σ² = ((b - a) / 6)²

## Camí crític

Dies comptats des de l'inici del projecte (dia 0).

| Codi | Inici més aviat | Final més aviat | Inici més tard | Final més tard | Folgança |
|------|---:|---:|---:|---:|---:|
| A | 0 | 3 | 0 | 3 | 0 |
| B | 0 | 3 | 41 | 44 | 41 |
| C | 3 | 8 | 3 | 8 | 0 |
| D | 8 | 13 | 8 | 13 | 0 |
| E | 13 | 19 | 13 | 19 | 0 |
| F | 19 | 23 | 19 | 23 | 0 |
| G | 23 | 37 | 23 | 37 | 0 |
| H | 23 | 30 | 30 | 37 | 7 |
| I | 37 | 41 | 37 | 41 | 0 |
| J | 41 | 44 | 41 | 44 | 0 |

- **Camí crític:** A → C → D → E → F → G → I → J.
- **Durada esperada del projecte:** 3 + 5 + 5 + 6 + 4 + 14 + 4 + 3 = **44 dies**.
- **Variància del camí crític:** 0,11 + 0,44 + 0,44 + 0,44 + 0,11 + 1,78 + 0,11 + 0,11 = 3,54, és a dir, una desviació típica de **1,9 dies**.
- **H** té 7 dies de folgança: pot endarrerir-se fins a una setmana sense retardar el projecte.
- **B** no té cap activitat successora (és independent), per això té tanta folgança.

## Ajust al termini real

L'equip confirma (12/12/2026) que **només queden el prototip web i la presentació**. El projecte va començar el 20/10/2026 i l'exposició és el **17/12/2026**.

- Pendents: G (14 dies), I (4) i J (3), tots al camí crític: **21 dies** segons les estimacions.
- Fins a l'exposició només n'hi ha **5**, de manera que el `GANTT.md` comprimeix G, I i J. El prototip web ha de ser una versió bàsica.
- La presentació (J) es farà quan el prototip estigui acabat, així que qualsevol retard en G retarda directament J.
