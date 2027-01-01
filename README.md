# Lumbrera

App web para leer la Biblia según el tiempo disponible: lecturas sorpresa de 3, 10 o 20 minutos, investigaciones por pistas, mapa de capítulos leídos y notas.

- `index.html`: la app. `contenido.js`: investigaciones y lecturas. `libros.json`: capítulos, versículos y palabras por libro.
- `rvg/`: Santa Biblia Reina Valera Gómez, copyright © 2004, 2010, 2023 Dr. Humberto Gómez Caballero, tomada de eBible.org sin cambiar ninguna palabra. Su titular permite distribuirla gratis; está prohibido usarla con fines de lucro. `titulos.json`: títulos de los Salmos de esa misma versión.
- La Reina-Valera 1960 tiene derechos reservados: no se incluye aquí, solo se enlaza en YouVersion.
- Pausa: antes de abrir redes se lee un trozo y se ganan minutos. El aviso lo hace una automatización de Atajos en el iPhone (pasos en `#guia`), que consulta la hora guardada en `lumbrera.txt`. Lumbrera no bloquea apps.
- Las lecturas y notas de cada persona se guardan en su propio equipo.
