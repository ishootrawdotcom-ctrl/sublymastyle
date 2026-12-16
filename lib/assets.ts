export const BASE_PATH = '/sublymastyle'

export function assetPath(path: string): string {
  const cleanPath = path.startsWith('/') ? path : `/${path}`
  return `${BASE_PATH}${cleanPath}`
}
