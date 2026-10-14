import JSZip from 'jszip';
import { parseJavaProperties } from './properties';
import type { HostOscarEFormTemplate } from '../host/types';

const MAX_ZIP_BYTES = 20 * 1024 * 1024;
const MAX_EXPANDED_BYTES = 50 * 1024 * 1024;
const IMAGE_TYPES: Record<string, string> = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp' };
const safePath = (path: string) => !!path && !path.startsWith('/') && !path.includes('\\') && !path.split('/').includes('..') && !path.includes('\0');

/** Keep the exported body/runtime intact; this is not a builder conversion. */
export async function importOscarHostPackage(file: File): Promise<HostOscarEFormTemplate> {
  if (!file.size || file.size > MAX_ZIP_BYTES) throw new Error('Choose an eForm ZIP smaller than 20 MB.');
  // Inspect declared expansion before inflating entries; JSZip's CRC option
  // would inflate the entire archive during load, before these size limits.
  const zip = await JSZip.loadAsync(await file.arrayBuffer(), { checkCRC32: false });
  const entries = Object.values(zip.files).filter(entry => !entry.dir);
  let expanded = 0;
  for (const entry of entries) {
    const raw = entry as typeof entry & { unsafeOriginalName?: string; _data?: { uncompressedSize?: number } };
    if (!safePath(raw.unsafeOriginalName ?? entry.name)) throw new Error('The ZIP contains an invalid file path.');
    expanded += raw._data?.uncompressedSize ?? 0;
  }
  if (expanded > MAX_EXPANDED_BYTES || entries.length > 256) throw new Error('The eForm package is too large to open in this host.');
  const propertiesEntry = zip.file('eform.properties');
  if (!propertiesEntry) throw new Error('The ZIP is missing eform.properties. Export an OSCAR eForm ZIP from Webforms.');
  const properties = parseJavaProperties(await propertiesEntry.async('text'));
  const name = properties['form.name']?.trim();
  const htmlFilename = properties['form.htmlFilename']?.trim();
  if (!name || !htmlFilename || !safePath(htmlFilename)) throw new Error('The eForm name or HTML filename is missing or invalid.');
  const htmlEntry = zip.file(htmlFilename);
  if (!htmlEntry) throw new Error(`The ZIP is missing ${htmlFilename}.`);
  const html = await htmlEntry.async('text');
  const document = new DOMParser().parseFromString(html, 'text/html');
  if (document.querySelector('meta[name="webforms-oscar-runtime"]')?.getAttribute('content') !== '2'
    || !document.querySelector('form#inputForm #wf-state') || !html.includes('WebformsOscar.start(')
    || document.querySelector('script[src]')) {
    throw new Error('This host supports OSCAR ZIPs exported by Webforms. Legacy eForms need the real OSCAR server.');
  }
  // CARLOS installs these images into oscar_image_path. The local frame has
  // no server or network; embed the same bytes instead, without object URLs.
  for (const image of document.querySelectorAll('img[src]')) {
    const source = image.getAttribute('src')!;
    if (source.startsWith('data:')) continue;
    const path = source.replace(/^\$\{oscar_image_path\}/, '');
    const entry = safePath(path) ? zip.file(path) : null;
    const mediaType = IMAGE_TYPES[path.split('.').at(-1)?.toLowerCase() ?? ''];
    if (!entry || !mediaType) throw new Error(`The eForm image ${path} is missing or unsupported.`);
    image.setAttribute('src', `data:${mediaType};base64,${await entry.async('base64')}`);
  }
  return { name, htmlFilename, html: `<!doctype html>${document.documentElement.outerHTML}` };
}
