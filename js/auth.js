/**
 * SIGELIC Web - Módulo de Autenticación, Validación Segura y Sincronización
 * - Mapea usuarios cortos (sin dominio) a Supabase Auth
 * - Bloquea entrada de código o caracteres peligrosos en usuario y clave
 * - Registra accesos y copias de JSON guardados en Supabase
 */
(function () {
    "use strict";

    const cfg = window.SIGELIC_CONFIG || {};
    if (!window.supabase || !cfg.SUPABASE_URL || !cfg.SUPABASE_PUBLISHABLE_KEY) {
        console.error("Configuración de Supabase no disponible.");
        return;
    }

    const sb = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_PUBLISHABLE_KEY, {
        auth: {
            persistSession: true,
            autoRefreshToken: true,
            detectSessionInUrl: false,
            storageKey: "sigelic_web_session"
        }
    });

    const USERNAME_REGEX = /^[a-z0-9._-]{3,40}$/;
    const CODE_PATTERN = /[<>`"'\\;]|--|\/\*|\*\/|\b(script|javascript|onerror|onload|onclick|eval|function|SELECT|INSERT|UPDATE|DELETE|DROP|UNION|OR\s+1\s*=\s*1)\b/i;

    function sanitizeUsernameInput(raw) {
        return String(raw || "")
            .toLowerCase()
            .replace(/[^a-z0-9._-]/g, "")
            .slice(0, 40);
    }

    function containsForbiddenCode(value) {
        return CODE_PATTERN.test(String(value || ""));
    }

    function validateUsername(raw) {
        const original = String(raw || "").trim();
        if (!original) {
            return { ok: false, error: "Ingrese su nombre de usuario." };
        }
        if (containsForbiddenCode(original) || !/^[a-zA-Z0-9._-]+$/.test(original)) {
            return { ok: false, error: "Caracteres no permitidos en el campo de usuario." };
        }
        const normalized = original.toLowerCase();
        if (!USERNAME_REGEX.test(normalized)) {
            return { ok: false, error: "El usuario debe tener entre 3 y 40 caracteres válidos." };
        }
        return { ok: true, value: normalized };
    }

    function validatePassword(raw) {
        const pwd = String(raw || "");
        if (!pwd) {
            return { ok: false, error: "Ingrese su contraseña." };
        }
        if (pwd.length < 6 || pwd.length > 72) {
            return { ok: false, error: "La contraseña debe tener entre 6 y 72 caracteres." };
        }
        if (/[<>`\0]/.test(pwd)) {
            return { ok: false, error: "La contraseña contiene caracteres no permitidos." };
        }
        if (/\b(script|javascript|onerror|onload)\b/i.test(pwd)) {
            return { ok: false, error: "Entrada no permitida en el campo de contraseña." };
        }
        return { ok: true, value: pwd };
    }

    function getShortUserAgent() {
        const ua = navigator.userAgent || "Navegador desconocido";
        return ua.slice(0, 220);
    }

    async function fetchProfile(userId) {
        const { data, error } = await sb
            .from("profiles")
            .select("id, username, full_name, role, is_active, created_at, updated_at")
            .eq("id", userId)
            .single();
        if (error || !data) {
            throw new Error("No se pudo verificar el perfil del usuario.");
        }
        return data;
    }

    async function logEvent(userId, username, eventType) {
        try {
            await sb.from("login_logs").insert({
                user_id: userId,
                username: username,
                event_type: eventType,
                user_agent: getShortUserAgent()
            });
        } catch (err) {
            console.warn("No se pudo registrar evento:", err);
        }
    }

    async function login(rawUsername, rawPassword) {
        const uCheck = validateUsername(rawUsername);
        if (!uCheck.ok) return { ok: false, error: uCheck.error };

        const pCheck = validatePassword(rawPassword);
        if (!pCheck.ok) return { ok: false, error: pCheck.error };

        const email = `${uCheck.value}@${cfg.AUTH_EMAIL_DOMAIN}`;
        const { data, error } = await sb.auth.signInWithPassword({
            email,
            password: pCheck.value
        });

        if (error || !data?.user) {
            return { ok: false, error: "Credenciales inválidas o acceso restringido." };
        }

        try {
            const profile = await fetchProfile(data.user.id);
            if (!profile.is_active) {
                await sb.auth.signOut();
                return { ok: false, error: "Su acceso se encuentra restringido por el administrador." };
            }
            await logEvent(profile.id, profile.username, "login");
            return { ok: true, profile };
        } catch (err) {
            await sb.auth.signOut();
            return { ok: false, error: "No fue posible validar su acceso." };
        }
    }

    async function requireSession(options = {}) {
        const { requireSuperadmin = false } = options;
        const { data, error } = await sb.auth.getSession();
        if (error || !data?.session?.user) {
            window.location.replace("index.html");
            return null;
        }
        try {
            const profile = await fetchProfile(data.session.user.id);
            if (!profile.is_active) {
                await sb.auth.signOut();
                window.location.replace("index.html");
                return null;
            }
            if (requireSuperadmin && profile.role !== "superadmin") {
                window.location.replace("app.html");
                return null;
            }
            window.SIGELIC_USER = profile;
            return { session: data.session, profile };
        } catch (err) {
            await sb.auth.signOut();
            window.location.replace("index.html");
            return null;
        }
    }

    async function redirectIfAuthenticated() {
        const { data } = await sb.auth.getSession();
        if (!data?.session?.user) return null;
        try {
            const profile = await fetchProfile(data.session.user.id);
            if (!profile.is_active) {
                await sb.auth.signOut();
                return null;
            }
            window.location.replace(profile.role === "superadmin" ? "admin.html" : "app.html");
            return profile;
        } catch {
            return null;
        }
    }

    async function logout() {
        try {
            if (window.SIGELIC_USER?.id) {
                await logEvent(window.SIGELIC_USER.id, window.SIGELIC_USER.username, "logout");
            }
        } catch {
            // ignorar
        }
        await sb.auth.signOut();
        window.location.replace("index.html");
    }

    async function syncSavedCase(stateObj) {
        const profile = window.SIGELIC_USER;
        if (!profile || !stateObj) return { ok: false, error: "Sin sesión activa" };

        const proc = stateObj.proceso || {};
        const caseCode = String(proc.numero_requisicion || stateObj.metadata?.caso_id || "SIN-NUM").trim().slice(0, 120);
        const caseTitle = String(proc.objeto || stateObj.metadata?.nombre_caso || "").trim().slice(0, 500);

        const { data, error } = await sb
            .from("saved_cases")
            .insert({
                user_id: profile.id,
                case_code: caseCode,
                case_title: caseTitle,
                case_json: stateObj
            })
            .select("id, saved_at")
            .single();

        if (error) {
            console.warn("Error al respaldar copia en Supabase:", error);
            return { ok: false, error: error.message };
        }

        await logEvent(profile.id, profile.username, "save_json");
        return { ok: true, id: data.id, saved_at: data.saved_at };
    }

    window.sigelicAuth = {
        client: sb,
        sanitizeUsernameInput,
        containsForbiddenCode,
        validateUsername,
        validatePassword,
        login,
        requireSession,
        redirectIfAuthenticated,
        logout,
        syncSavedCase,
        logEvent
    };
})();

