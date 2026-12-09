// Версия адресов статических картинок.
// Меняется, когда файлы переименованы или исправлены: браузер получает новый адрес
// и не отдаёт устаревший ответ из кэша.
export const ASSET_VERSION = '3';

export function assetUrl(path: string): string {
  if (!path) return path;
  if (path.startsWith('/portfolio/') || path.startsWith('/cases/')) {
    return `${path}?v=${ASSET_VERSION}`;
  }
  return path;
}
