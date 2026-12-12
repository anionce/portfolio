/**
 * Freelance mode: shows the Services section and the projects as case studies.
 * Off by default, so the published site stays as it is.
 * Turn it on with VITE_SHOW_SERVICES=true (e.g. `VITE_SHOW_SERVICES=true npm run dev`).
 */
export const SHOW_SERVICES = import.meta.env.VITE_SHOW_SERVICES === 'true';
