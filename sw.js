// Versioned static asset cache for the game.
// The page registers this worker as `sw.js?v=<build hash>`; that hash is also
// the cache name, so every build gets an isolated cache. Asset filenames are
// content-hashed by Vite, which makes cache-first safe. The HTML entry is
// network-first only for the temporary update query, cache-first otherwise.
const version = new URL(self.location.href).searchParams.get('v');
if (!version) throw new Error('sw.js requires ?v=<build hash>');

const cachePrefix = 'rbnr-';
const cacheName = cachePrefix + version;
const scope = self.registration.scope;
const appIndex = new URL('./index.html', scope).href;
const manifestUrl = new URL('./asset-manifest.json', scope).href;
const versionJsonPath = new URL('./version.json', scope).pathname;
const swPath = new URL('./sw.js', scope).pathname;
const appRootPath = new URL('./', scope).pathname;
const appIndexPath = new URL('./index.html', scope).pathname;
const updateParam = '__rbnr_v';

async function fetchFresh(url, cacheBust = true) {
	const target = new URL(url);
	if (cacheBust) target.searchParams.set('__rbnr_fetch', Date.now().toString(36));
	return fetch(target.href, { cache: 'no-store', credentials: 'same-origin' });
}

function readBuildVersion(html) {
	const tag = /<meta\b[^>]*name=["']rbnr-build["'][^>]*>/i.exec(html)?.[0];
	return tag ? /content=["']([^"']+)["']/i.exec(tag)?.[1] : undefined;
}

self.addEventListener('install', (event) => {
	event.waitUntil(
		(async () => {
			const cache = await caches.open(cacheName);
			const manifest = await (await fetch(new URL(`${manifestUrl}?v=${encodeURIComponent(version)}`))).json();
			if (manifest.version !== version) throw new Error('asset manifest version mismatch');

			const assetFetches = (manifest.assets || []).map(async (asset) => {
				try {
					const url = new URL(asset, scope).href;
					const response = await fetch(url);
					if (response.ok) await cache.put(url, response);
				} catch (error) {
					console.warn('[rbnr-sw] precache failed', error);
				}
			});

			// Fetch the entry fresh (cannot rely on the HTTP cache here: the
			// HTML filename is not content-hashed). Verify it belongs to this SW
			// version before storing it.
			const indexResponse = await fetchFresh(appIndex);
			if (indexResponse.ok) {
				const html = await indexResponse.clone().text();
				if (readBuildVersion(html) === version) await cache.put(appIndex, indexResponse);
				else console.warn('[rbnr-sw] index.html version mismatch, not caching');
			}

			await Promise.all(assetFetches);
			await self.skipWaiting();
		})(),
	);
});

self.addEventListener('activate', (event) => {
	event.waitUntil(
		(async () => {
			const keys = await caches.keys();
			await Promise.all(
				keys
					.filter((key) => key.startsWith(cachePrefix) && key !== cacheName)
					.map((key) => caches.delete(key)),
			);
			await self.clients.claim();
		})(),
	);
});

async function cacheFirst(request) {
	const cache = await caches.open(cacheName);
	const cached = await cache.match(request);
	if (cached) return cached;
	const response = await fetch(request);
	if (response.ok) await cache.put(request, response.clone());
	return response;
}

async function handleNavigation(request) {
	const cache = await caches.open(cacheName);
	const url = new URL(request.url);

	// Only the version-check redirect must force a fresh HTML fetch. A normal
	// navigation uses the cached shell when one is available.
	if (url.searchParams.has(updateParam)) {
		try {
			const fresh = await fetchFresh(request.url);
			if (fresh.ok) {
				const html = await fresh.clone().text();
				const requestedVersion = url.searchParams.get(updateParam);
				const freshVersion = readBuildVersion(html);
				// This navigation may be asking for a *newer* build, so compare
				// against the requested hash instead of this worker's own hash.
				if (freshVersion && (!requestedVersion || freshVersion === requestedVersion)) {
					await cache.put(appIndex, fresh.clone());
					return fresh;
				}
			}
		} catch (error) {
			console.warn('[rbnr-sw] fresh navigation failed', error);
		}
	}

	const cached = await cache.match(appIndex);
	if (cached) return cached;

	const fresh = await fetchFresh(request.url);
	if (fresh.ok) {
		const html = await fresh.clone().text();
		if (readBuildVersion(html) === version) await cache.put(appIndex, fresh.clone());
	}
	return fresh;
}

self.addEventListener('fetch', (event) => {
	const request = event.request;
	if (request.method !== 'GET') return;

	const url = new URL(request.url);
	if (url.origin !== self.location.origin) return;
	if (url.pathname === versionJsonPath || url.pathname === swPath) return;

	if (request.mode === 'navigate') {
		// Other pages in the same scope (for example the benchmark seed page)
		// are not the game shell and should follow the browser's normal path.
		if (url.pathname !== appRootPath && url.pathname !== appIndexPath) return;
		event.respondWith(handleNavigation(request));
		return;
	}

	// timeCheck() fetches the root URL just to read its Date header; it is not
	// an asset request and must not receive the cached HTML shell.
	if (url.pathname === appRootPath || url.pathname === appIndexPath) return;

	event.respondWith(cacheFirst(request));
});
