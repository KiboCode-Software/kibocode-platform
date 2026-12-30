import { useCallback, useEffect, useState } from 'react';

import { apiBaseUrl } from '../../config/site.config.js';

const TIMEOUT_MS = 8000;

/**
 * Comprueba si el backend está activo antes de mostrar la plataforma.
 *
 * No basta con un 200: un hosting estático puede responder a `/api/...` con
 * el HTML de la landing. Solo cuenta como activo el JSON del chequeo de salud.
 *
 * Estados: 'checking' | 'online' | 'offline'
 */
export function usePlatformStatus() {
  const [status, setStatus] = useState('checking');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let cancelled = false;
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

    isBackendOnline(controller.signal).then((online) => {
      clearTimeout(timer);
      if (!cancelled) setStatus(online ? 'online' : 'offline');
    });

    return () => {
      cancelled = true;
      clearTimeout(timer);
      controller.abort();
    };
  }, [attempt]);

  const retry = useCallback(() => {
    setStatus('checking');
    setAttempt((prev) => prev + 1);
  }, []);

  return { status, retry };
}

async function isBackendOnline(signal) {
  try {
    const response = await fetch(`${apiBaseUrl}/api/auth/health/`, { signal, cache: 'no-store' });
    if (!response.ok) return false;
    const payload = await response.json();
    return payload?.status === 'ok';
  } catch {
    // Sin red, tiempo agotado o una respuesta que no es JSON.
    return false;
  }
}
