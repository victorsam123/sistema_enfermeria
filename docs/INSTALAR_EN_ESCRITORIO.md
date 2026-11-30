# Actualización N.º 19 – Acceso desde el escritorio

El sistema sigue alojado en Railway y requiere internet y autenticación. Esta funcionalidad **no** crea otra base de datos, no trabaja offline y no realiza cambios a los datos de PostgreSQL.

## Instalación en Windows

1. Abrí la URL HTTPS habitual del sistema en Chrome o Edge.
2. En la pantalla de inicio de sesión, seleccioná **INSTALAR EN MI COMPUTADORA**.
3. Si aparece la confirmación nativa del navegador, aceptá. Según el navegador y el sistema operativo, puede aparecer un icono en el escritorio o en el menú Inicio; si no aparece en el escritorio, podés crear un acceso directo desde el menú Inicio.
4. Si el navegador no ofrece instalación automática, seguí las instrucciones desplegadas en la página. También se puede usar «Instalar este sitio como aplicación» desde el menú de Edge o «Instalar página como aplicación» desde el menú de Chrome.
5. El acceso directo debe abrir la aplicación sin el marco habitual del navegador cuando la instalación es compatible.

## Límites y privacidad

- No hay service worker ni caché offline. Toda consulta de datos sigue ocurriendo en el servidor.
- Las credenciales no se guardan en el acceso directo.
- Se conservan los permisos, el cierre de sesión, CSRF y el tiempo de expiración existentes.
- La instalación depende de HTTPS, compatibilidad del navegador y de su política institucional.
- Si cambia el dominio, será necesario reinstalar o actualizar el acceso directo.

## Para revisar antes del despliegue

- Confirmar que el commit de producción es el esperado; no desplegar directamente desde esta rama.
- Ejecutar `python -m pytest -q` usando solo `TEST_DATABASE_URL` de una base `_test` y `node --test tests/*.test.cjs`.
- Verificar visualmente Chrome/Edge y que el acceso a la sesión no cambia.
- Confirmar que el manifiesto y los iconos devuelven HTTP 200.
- No crear ni ejecutar migraciones de Alembic para esta actualización.
