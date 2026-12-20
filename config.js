/**
 * Bean & Go OS v3.5.5 — Конфигурация PROD Mini App (Cloudflare Pages & GitHub Pages cold-standby).
 * 0 секретов, 0 GAS_EXEC_URL (только публичный адрес Cloudflare Edge Worker).
 * Для переключения на резерв достаточно обновить только этот файл или ALLOWED_ORIGIN_BACKUP.
 */
window.BEANGO_CONFIG = Object.freeze({
  API_BASE: 'https://beango-dept01-tg-edge.beango322.workers.dev',
  ENV: 'PROD',
  VERSION: 'v2.1-PROD-Enterprise',
  MAX_PHOTO_BYTES: 400 * 1024
});
