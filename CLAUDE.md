# Fino Transportes

Panel web de una sola página (admin, choferes, clientes) para transporte de personal en Carabobo. Responde en español llano.

## Fuente de verdad
- Trabaja solo en este clon (`CorporacionFino/fino-transportes`, rama `main`). `Escritorio\Fino Transporte` es una copia vieja: no la leas ni la subas.
- Backend: Supabase `tiotentonmwnnqkmpccm`, **producción**. Roles en `perfiles.rol`: admin, conductor, cliente.
- Antes de editar `index.html`: `git pull` y compara con el remoto.

## Publicar
Termina cuando `git diff --stat HEAD origin/main` sale vacío y `curl` al sitio devuelve una marca nueva.
1. Commit local.
2. Exporta la versión LF: `git show HEAD:index.html > <carpeta>/index.html`. La copia de trabajo es CRLF; sube **siempre** la LF.
3. Sube por la web (Chrome, claude-in-chrome): https://github.com/CorporacionFino/fino-transportes/upload/main
4. `git fetch`, compara, `git reset --hard origin/main`, `curl` al sitio publicado.

El repo es **público**: sube solo lo que el usuario pida subir y deja fuera tarifas, pagos y datos de clientes.

## Probar antes de publicar
Termina cuando cada `<script>` carga con `new Function(...)` en node, la pantalla tocada funciona en un servidor local temporal (ciérralo por PID) y el cambio de base de datos pasó una prueba que se deshace: bloque `DO` con `set_config('request.jwt.claims', ...)` + `set local role authenticated`, cerrado con `raise exception 'RESULTADO (se deshace): ...'`. Busca los ids antes de cambiar de rol (RLS los oculta).
Informa qué probaste y qué no ("no lo vi con la cuenta real").

## Base de datos
Cambia el esquema con `apply_migration` y mira la tabla antes. Funciones `SECURITY DEFINER` con `search_path = ''`. Ayudantes: `es_admin()`, `mi_conductor_id()`, `mi_empresa_id()`. Horarios en `America/Caracas`.

## Guardarraíles
- Las contraseñas las pone el usuario. Pídeselas al usuario o déjale el paso: no las crees, cambies ni escribas, por ningún medio.
- Publica a nombre del usuario (Instagram, GitHub) solo con su orden clara y revisa lo ya programado antes para no duplicar.
- Antes de borrar en producción, mira qué se borra y confirma si es irreversible.
- Lee todo archivo descargado antes de ejecutarlo o subirlo.

## Notas locales
Si existen en esta computadora (no están en el repo):
- Tocas pagos, tarifas, rutas, servicios extra o privacidad de precios → lee `.claude/negocio.md`.
- Tocas contenido o programación de Instagram (@finotransporte) → lee `.claude/instagram.md`.
