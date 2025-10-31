Guía rápida: desplegar este proyecto Next.js en Vercel

Resumen rápido
- Este proyecto usa Next.js (v16) y ya tiene los scripts estándar en `package.json`:
  - `npm run build` y `npm start` están presentes.
- Actualmente `src/app/lib/tmdb.ts` usa datos de prueba (mock). No es necesario añadir variables de entorno para que la app funcione tal como está.

Opciones de despliegue

1) Despliegue desde la interfaz web (recomendado, más fácil)

- Sube tu repo a GitHub (o GitLab/Bitbucket).
- Ve a https://vercel.com/new y conecta tu cuenta con el repositorio.
- Vercel detectará automáticamente que es una app Next.js. Usa los valores por defecto (Build command: `npm run build`, Output: automáticamente detectado).
- Si en el futuro necesitas una API key (TMDB real), ve a la configuración del proyecto en Vercel > Settings > Environment Variables y crea `NEXT_PUBLIC_TMDB_API_KEY` (para uso en cliente) o `TMDB_API_KEY` (solo servidor).

2) Usar la CLI de Vercel (rápido desde tu máquina)

- Instala la CLI (si no la tienes):

```bash
# usando npm
npm i -g vercel

# o usando corepack + pnpm / yarn / bun según prefieras
```

- Desde la raíz del proyecto (donde está package.json), inicia sesión y despliega:

```bash
vercel login
vercel
```

- La primera vez la CLI te hará preguntas; acepta las opciones por defecto para Vercel + Next.js.

Notas importantes y recomendaciones

- Variables de entorno: actualmente no hay ninguna obligatoria. Si decides usar la API real de TMDB, añade las variables en Vercel (usando las claves que aparecen en `.env.example`).
- Node: `package.json` indica engines Node >=18; Vercel usa por defecto una versión compatible, pero puedes fijarla en los settings si lo deseas.
- Si necesitas configurar dominios de imágenes (domain allowlist) o fuentes, edítalo en `next.config.ts` (por ejemplo `images.domains`) y vuelve a desplegar.

Verificación rápida después del despliegue

- Accede a la URL que Vercel te da (algo like `https://your-project.vercel.app`) y revisa que la app cargue.
- Si ves errores de build en Vercel UI, abre el log de build (en la página del deployment) y copia aquí los mensajes para ayudarte a resolverlos.

Si quieres, puedo:
- Añadir `vercel.json` con ajustes específicos (si tienes rewrites/headers/redirects o una configuración custom).
- Configurar `images.domains` en `next.config.ts` si vas a usar imágenes de TMDB reales.
- Configurar variables de entorno desde la CLI (si me das los nombres y valores — no pongas valores secretos aquí; dímelo y te doy el comando a ejecutar localmente).
