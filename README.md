# SICCP Web — Sistema Integral de Contratación Por Consulta de Precios

Versión web depurada (sin dependencia de PHP ni XAMPP) lista para publicar en GitHub Pages / Netlify / Vercel y respaldada con **Supabase** (Auth + PostgreSQL con RLS + Edge Functions).

## Estructura del proyecto

- `index.html` — Pantalla de inicio de sesión institucional (con validación contra entrada de código y sin exponer credenciales).
- `app.html` — Herramienta principal (los 10 pasos legales y financieros). Requiere sesión activa.
- `admin.html` — Panel de superusuario (control de usuarios, permitir/restringir acceso, cambiar claves, registro de accesos y copias de los JSON guardados por usuario).
- `js/config.js` — Configuración pública de Supabase (URL + clave `publishable`).
- `js/auth.js` — Autenticación, validación segura de entradas, registro de accesos y sincronización de copias JSON.
- `js/data_state.js`, `js/app.js`, `js/doc_templates.js`, `js/excel_exporter.js`, `js/exporter.js`, `js/number_to_words.js` — Lógica de la herramienta.
- `assets/` — Librerías cliente (`jszip`, `html2pdf`, `xlsx`) y logos institucionales en Base64.
- `documentos/word/` — Plantillas oficiales `.docx`.

## Seguridad implementada

- **Row Level Security (RLS)** habilitado en `public.profiles`, `public.login_logs` y `public.saved_cases`.
- Sin acceso para el rol `anon` (ningún dato es visible sin iniciar sesión).
- Los usuarios estándar solo pueden insertar sus propios registros y casos, y ver únicamente lo suyo.
- El rol `superadmin` puede auditar todos los accesos, ver/descargar copias de los JSON de cada usuario, permitir o restringir acceso y cambiar contraseñas mediante la Edge Function `admin-users` (sin exponer nunca `service_role` en el navegador).
- Validación y saneamiento estricto en los campos de usuario y contraseña en frontend y backend.

## Guardado de casos

Cada vez que un usuario pulsa **Guardar Caso**:
1. El sistema descarga un archivo `.json` directamente al dispositivo del usuario.
2. Guarda caché local en el navegador para reapertura rápida.
3. Envía una copia de respaldo del JSON a Supabase (`public.saved_cases`) para que el superusuario pueda consultar la cantidad de casos y descargar una copia desde `admin.html`.

