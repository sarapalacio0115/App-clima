const cache = new Map();
const CACHE_DURATION = 10 * 60 * 1000; // 10 minutos

export function getFromCache(key) {
  const entry = cache.get(key);
  if (!entry) return null;

  if (Date.now() > entry.expiry) {
    cache.delete(key);
    return null;
  }

  return entry.data;
}

export function saveToCache(key, data) {
  cache.set(key, {
    data,
    expiry: Date.now() + CACHE_DURATION
  });
}
