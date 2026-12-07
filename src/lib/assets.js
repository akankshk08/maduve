/**
 * URL of a file in /public, relative to wherever the site is hosted
 * (domain root, a sub-folder, or a preview host).
 */
export function asset(path) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`
}
