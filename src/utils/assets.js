// Resolves original 'img/...' paths against Vite-bundled assets in src/assets/images/
const imageModules = import.meta.glob('../assets/images/**/*', {
    eager: true,
    import: 'default',
});

const imageMap = {};
Object.entries(imageModules).forEach(([modulePath, resolvedUrl]) => {
    const normalized = modulePath.replace('../assets/images/', '');
    imageMap[`img/${normalized}`] = resolvedUrl;
    imageMap[`img/${normalized.toLowerCase()}`] = resolvedUrl;
});

/**
 * Resolve an original relative image path (e.g. 'img/sb-logo.png') to its bundled asset URL.
 */
export function resolveAsset(path) {
    if (!path) return '';
    if (imageMap[path]) return imageMap[path];
    const lower = path.toLowerCase();
    return imageMap[lower] || path;
}

