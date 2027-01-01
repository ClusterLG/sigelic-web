/**
 * SIGELIC Web - Configuración pública de Supabase
 * Solo contiene la URL y la clave publishable (segura para frontend con RLS activo).
 * NUNCA incluir claves service_role ni contraseñas en este archivo.
 */
window.SIGELIC_CONFIG = Object.freeze({
    SUPABASE_URL: "https://pgxelvecudddbaqdyfzz.supabase.co",
    SUPABASE_PUBLISHABLE_KEY: "sb_publishable_kTeteUcunjnwhZ8W2ouTOw_tQ54I6Tu",
    AUTH_EMAIL_DOMAIN: "sigelic.local"
});

