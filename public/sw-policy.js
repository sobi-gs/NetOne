export function isImmutableAsset(pathname) {
  return pathname.startsWith('/_nuxt/') || /\.(?:png|svg|webp|ico|woff2)$/.test(pathname)
}

export function canStore(response) {
  return Boolean(response && response.ok && response.type === 'basic' && !response.redirected)
}
