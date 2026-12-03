export function getFileNameFromUrl(url: string, fallback = 'attachment-file'): string {
  try {
    const pathname = new URL(url).pathname;
    const fileName = pathname.substring(pathname.lastIndexOf('/') + 1);
    return decodeURIComponent(fileName) || fallback;
  } catch {
    return fallback;
  }
}
