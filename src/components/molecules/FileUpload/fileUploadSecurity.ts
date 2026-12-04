/**
 * Client-side file validation helpers. Browser checks can be bypassed — always re-validate on the server.
 */

export interface FileUploadSecurityOptions {
  /** Lowercase extensions with dot, e.g. [".pdf", ".png"] */
  allowedExtensions?: string[];
  /** e.g. ["application/pdf", "image/png"] */
  allowedMimeTypes?: string[];
  /**
   * When true, file content (magic bytes) must match the declared type.
   * Defaults to true if any allowlist or `accept` is used.
   */
  verifyMagicBytes?: boolean;
  /**
   * Best-effort scan of PDF (and optional text-like) payloads for SQL-injection-like ASCII patterns.
   * Can false-positive on legitimate PDFs with technical text — disable if needed.
   */
  scanPdfForSqlInjection?: boolean;
  /** Bytes read for magic + content scan (default 256 KiB) */
  maxScanBytes?: number;
  /**
   * Refuse files whose content is a program or server-side script (Windows/Linux/macOS
   * executables, `#!` scripts, PHP / JSP / ASP pages) whatever their extension or allow-list.
   * @default true
   */
  blockExecutableContent?: boolean;
}

const DEFAULT_SCAN_BYTES = 256 * 1024;

/** SQLi-like patterns in decoded scan window (best-effort; may false-positive on technical PDFs). */
const SQL_INJECTION_LIKE = [
  /\bUNION\s+(ALL\s+)?SELECT\b/i,
  /\bDROP\s+TABLE\b/i,
  /\bOR\s+['"]?\d+['"]?\s*=\s*['"]?\d+/i,
  /\bEXEC(\s+|\()\s*(xp_|sp_)/i,
  /;\s*--/,
  /('|"|`)\s*;\s*(DROP|DELETE|TRUNCATE|ALTER|EXEC)\b/i,
];

const SCRIPT_LIKE = [/<script\b/i, /javascript\s*:/i, /on\w+\s*=\s*["'][^"']*["']/i];

function normalizeExt(ext: string): string {
  const t = ext.trim().toLowerCase();
  return t.startsWith(".") ? t : `.${t}`;
}

export function parseAcceptString(accept: string | undefined): { extensions: string[]; mimes: string[] } {
  if (!accept || !accept.trim()) return { extensions: [], mimes: [] };
  const extensions: string[] = [];
  const mimes: string[] = [];
  for (const raw of accept.split(",")) {
    const p = raw.trim().toLowerCase();
    if (!p) continue;
    if (p.startsWith(".")) extensions.push(normalizeExt(p));
    else if (p.includes("/")) mimes.push(p);
  }
  return { extensions, mimes };
}

/**
 * Extensions of programs, scripts and active web content. A file name may not carry one of these
 * anywhere — as its last extension (when there is no allow-list) or hidden before the real one
 * (`invoice.php.xlsx`, `report.exe.csv`).
 */
export const DANGEROUS_EXTENSIONS: readonly string[] = [
  ".php", ".php3", ".php4", ".php5", ".php7", ".phtml", ".phar", ".pht", ".phps",
  ".jsp", ".jspx", ".jsw", ".jsv", ".asp", ".aspx", ".ascx", ".ashx", ".asmx", ".asa", ".cer", ".cshtml", ".vbhtml",
  ".cgi", ".pl", ".py", ".pyc", ".rb", ".sh", ".bash", ".zsh", ".ksh", ".csh",
  ".exe", ".dll", ".com", ".scr", ".msi", ".msp", ".bat", ".cmd", ".ps1", ".psm1", ".vbs", ".vbe",
  ".js", ".jse", ".mjs", ".wsf", ".wsh", ".hta", ".jar", ".war", ".lnk", ".reg", ".cpl", ".so", ".dylib", ".elf", ".bin",
  ".html", ".htm", ".xhtml", ".shtml", ".svgz",
];

export function validateFilename(name: string): string | null {
  if (!name || !name.trim()) return "Invalid file name.";
  const base = name.replace(/^.*[/\\]/, "");
  if (base !== name) return "File name cannot contain path segments.";
  if (/[\0\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(name)) return "File name contains invalid characters.";
  if (name.includes("..")) return "Invalid file name.";
  if (name.length > 240) return "File name is too long.";
  // Windows drops a trailing dot or space, so `shell.php.` is stored as `shell.php`.
  if (/[. ]$/.test(name)) return "File name cannot end with a dot or a space.";
  // Double extension: a dangerous extension before the last one (`invoice.php.xlsx`).
  const segments = name.toLowerCase().split(".").slice(1, -1);
  if (segments.some((seg) => DANGEROUS_EXTENSIONS.includes(`.${seg.trim()}`))) {
    return `“${name}” has a hidden program or script extension.`;
  }
  return null;
}

function getExtension(filename: string): string {
  const base = filename.replace(/^.*[/\\]/, "");
  const i = base.lastIndexOf(".");
  if (i <= 0) return "";
  return normalizeExt(base.slice(i));
}

export type DetectedKind =
  | "pdf"
  | "png"
  | "jpeg"
  | "gif"
  | "webp"
  | "svg"
  | "zip"
  /** Microsoft compound file (legacy .xls / .doc / .ppt / .msg). */
  | "ole"
  /** TrueType / OpenType / WOFF fonts. */
  | "font"
  /** Plain text (CSV, TXT, TSV, DAT, JSON, XML …): no binary bytes. */
  | "text"
  /** A program or server-side script — never a business document. */
  | "executable"
  | "unknown";

export function detectFileKindFromBuffer(buffer: ArrayBuffer): DetectedKind {
  const u = new Uint8Array(buffer.slice(0, Math.min(32, buffer.byteLength)));
  if (u.length < 4) return "unknown";

  // PDF
  if (u[0] === 0x25 && u[1] === 0x50 && u[2] === 0x44 && u[3] === 0x46) return "pdf";

  // PNG
  if (
    u.length >= 8 &&
    u[0] === 0x89 &&
    u[1] === 0x50 &&
    u[2] === 0x4e &&
    u[3] === 0x47 &&
    u[4] === 0x0d &&
    u[5] === 0x0a &&
    u[6] === 0x1a &&
    u[7] === 0x0a
  ) {
    return "png";
  }

  // JPEG
  if (u[0] === 0xff && u[1] === 0xd8 && u[2] === 0xff) return "jpeg";

  // GIF
  if (u.length >= 6 && u[0] === 0x47 && u[1] === 0x49 && u[2] === 0x46 && u[3] === 0x38) return "gif";

  // WEBP (RIFF....WEBP)
  if (
    u.length >= 12 &&
    u[0] === 0x52 &&
    u[1] === 0x49 &&
    u[2] === 0x46 &&
    u[3] === 0x46 &&
    u[8] === 0x57 &&
    u[9] === 0x45 &&
    u[10] === 0x42 &&
    u[11] === 0x50
  ) {
    return "webp";
  }

  // ZIP (docx/xlsx are zip — treat as zip)
  if (u[0] === 0x50 && u[1] === 0x4b && (u[2] === 0x03 || u[2] === 0x05 || u[2] === 0x07)) return "zip";

  // OLE compound file (legacy .xls / .doc): D0 CF 11 E0 A1 B1 1A E1
  if (
    u.length >= 8 &&
    u[0] === 0xd0 && u[1] === 0xcf && u[2] === 0x11 && u[3] === 0xe0 &&
    u[4] === 0xa1 && u[5] === 0xb1 && u[6] === 0x1a && u[7] === 0xe1
  ) {
    return "ole";
  }

  // Fonts: TrueType 00 01 00 00, 'true', OpenType 'OTTO', WOFF 'wOFF', WOFF2 'wOF2'
  const tag = String.fromCharCode(u[0], u[1], u[2], u[3]);
  if ((u[0] === 0 && u[1] === 1 && u[2] === 0 && u[3] === 0) || ["true", "OTTO", "wOFF", "wOF2"].includes(tag)) {
    return "font";
  }

  if (isExecutableHead(u)) return "executable";

  // SVG (text)
  const head = new TextDecoder("utf-8", { fatal: false }).decode(u.slice(0, Math.min(256, u.length)));
  const trimmed = head.trimStart().toLowerCase();
  const lower = head.toLowerCase();
  if (trimmed.startsWith("<svg") || (trimmed.startsWith("<?xml") && lower.includes("<svg"))) return "svg";

  return "unknown";
}

/** Windows PE (MZ), ELF, Mach-O, Java class / fat binary, `#!` script, PHP / JSP / ASP page. */
function isExecutableHead(u: Uint8Array): boolean {
  if (u.length < 2) return false;
  if (u[0] === 0x4d && u[1] === 0x5a) return true; // MZ
  if (u.length >= 4) {
    const b = (u[0] << 24) | (u[1] << 16) | (u[2] << 8) | u[3];
    const magics = [0x7f454c46, 0xfeedface, 0xfeedfacf, 0xcefaedfe, 0xcffaedfe, 0xcafebabe];
    if (magics.includes(b >>> 0) || magics.includes(b)) return true;
  }
  // Text openers, after an optional UTF-8 BOM and leading whitespace.
  let start = u[0] === 0xef && u[1] === 0xbb && u[2] === 0xbf ? 3 : 0;
  while (start < u.length && (u[start] === 0x20 || u[start] === 0x09 || u[start] === 0x0a || u[start] === 0x0d)) start++;
  const text = new TextDecoder("utf-8", { fatal: false }).decode(u.slice(start, start + 16)).toLowerCase();
  return SCRIPT_OPENERS.some((p) => text.startsWith(p));
}

const SCRIPT_OPENERS = ["#!", "<?php", "<?=", "<%@", "<%=", "<% ", "<jsp:"];
/** Server-side code anywhere in a text file's scan window. */
const SERVER_SCRIPT_IN_TEXT = /<\?php|<%@\s*page|<jsp:|<%=|<script[^>]+runat\s*=\s*["']?server/i;

/**
 * True when the bytes are plain text: UTF-16 with a byte-order mark, or no NUL byte and almost
 * no control characters (tab, CR, LF, form feed and ESC are allowed).
 */
export function isLikelyText(buffer: ArrayBuffer): boolean {
  const u = new Uint8Array(buffer);
  if (u.length === 0) return false;
  if ((u[0] === 0xff && u[1] === 0xfe) || (u[0] === 0xfe && u[1] === 0xff)) return true;
  let control = 0;
  for (let i = 0; i < u.length; i++) {
    const c = u[i];
    if (c === 0) return false;
    if (c < 0x20 && c !== 0x09 && c !== 0x0a && c !== 0x0d && c !== 0x0c && c !== 0x1b) control++;
  }
  return control / u.length < 0.01;
}

const KIND_TO_MIMES: Record<DetectedKind, string[]> = {
  pdf: ["application/pdf"],
  png: ["image/png"],
  jpeg: ["image/jpeg", "image/jpg"],
  gif: ["image/gif"],
  webp: ["image/webp"],
  svg: ["image/svg+xml"],
  zip: [
    "application/zip",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    "application/vnd.ms-excel.sheet.macroenabled.12",
  ],
  ole: ["application/vnd.ms-excel", "application/msword", "application/vnd.ms-powerpoint", "application/x-cfb"],
  font: ["font/ttf", "font/otf", "font/woff", "font/woff2", "application/font-woff", "application/x-font-ttf"],
  text: [
    "text/plain",
    "text/csv",
    "text/tab-separated-values",
    "application/json",
    "application/xml",
    "text/xml",
    // Windows reports .csv as Excel.
    "application/vnd.ms-excel",
  ],
  executable: [],
  unknown: [],
};

const EXT_TO_KIND: Record<string, DetectedKind> = {
  ".pdf": "pdf",
  ".png": "png",
  ".jpg": "jpeg",
  ".jpeg": "jpeg",
  ".gif": "gif",
  ".webp": "webp",
  ".svg": "svg",
  ".zip": "zip",
  ".docx": "zip",
  ".xlsx": "zip",
  ".xlsm": "zip",
  ".pptx": "zip",
  ".xls": "ole",
  ".doc": "ole",
  ".ppt": "ole",
  ".msg": "ole",
  ".ttf": "font",
  ".otf": "font",
  ".woff": "font",
  ".woff2": "font",
  ".csv": "text",
  ".txt": "text",
  ".tsv": "text",
  ".dat": "text",
  ".prn": "text",
  ".log": "text",
  ".out": "text",
  ".json": "text",
  ".xml": "text",
};

function mimeMatchesDeclared(mime: string, declared: string): boolean {
  const d = declared.toLowerCase().trim();
  const m = mime.toLowerCase().trim();
  if (!d || !m) return true;
  if (d === "*/*") return true;
  if (d.endsWith("/*")) {
    const prefix = d.slice(0, -1);
    return m.startsWith(prefix);
  }
  return m === d;
}

function extensionAllowed(ext: string, allowed: string[]): boolean {
  if (allowed.length === 0) return true;
  const e = normalizeExt(ext);
  return allowed.some((a) => normalizeExt(a) === e);
}

function mimeInAllowlist(mime: string, allowed: string[]): boolean {
  if (allowed.length === 0) return true;
  const m = mime.toLowerCase().trim();
  return allowed.some((a) => mimeMatchesDeclared(m, a));
}

function kindMatchesMimeAllowlist(kind: DetectedKind, allowedMimeTypes: string[]): boolean {
  if (allowedMimeTypes.length === 0) return true;
  if (kind === "unknown" || kind === "executable") return false;
  const expectedMimes = KIND_TO_MIMES[kind];
  return expectedMimes.some((m) => mimeInAllowlist(m, allowedMimeTypes));
}

function scanBufferForSuspiciousPatterns(buf: ArrayBuffer, includeScript: boolean): string | null {
  const slice = buf.byteLength > DEFAULT_SCAN_BYTES ? buf.slice(0, DEFAULT_SCAN_BYTES) : buf;
  const text = new TextDecoder("utf-8", { fatal: false }).decode(slice);
  for (const re of SQL_INJECTION_LIKE) {
    if (re.test(text)) return "File content matched a blocked SQL-like pattern.";
  }
  if (includeScript) {
    for (const re of SCRIPT_LIKE) {
      if (re.test(text)) return "File content matched a blocked script-like pattern.";
    }
  }
  return null;
}

export async function validateFileSecurity(
  file: File,
  options: FileUploadSecurityOptions & { accept?: string }
): Promise<string | null> {
  const fnErr = validateFilename(file.name);
  if (fnErr) return fnErr;

  const fromAccept = parseAcceptString(options.accept);
  const allowedExtensions = options.allowedExtensions?.length
    ? options.allowedExtensions.map(normalizeExt)
    : fromAccept.extensions;
  const allowedMimeTypes = options.allowedMimeTypes?.length
    ? options.allowedMimeTypes.map((m) => m.toLowerCase().trim())
    : fromAccept.mimes;

  const hasRestriction = allowedExtensions.length > 0 || allowedMimeTypes.length > 0;
  const verifyMagic =
    options.verifyMagicBytes !== false && (hasRestriction || options.verifyMagicBytes === true);
  const scanContent = options.scanPdfForSqlInjection === true;

  const ext = getExtension(file.name);
  const blockExecutables = options.blockExecutableContent !== false;
  if (blockExecutables && !hasRestriction && DANGEROUS_EXTENSIONS.includes(ext)) {
    return `“${file.name}” is a program or script and cannot be uploaded.`;
  }
  if (hasRestriction) {
    if (allowedExtensions.length > 0 && !extensionAllowed(ext, allowedExtensions)) {
      return `“${file.name}” has a type that is not allowed.`;
    }
    if (file.type && allowedMimeTypes.length > 0 && !mimeInAllowlist(file.type, allowedMimeTypes)) {
      return `“${file.name}” does not match an allowed file type.`;
    }
  }

  if (!((verifyMagic && hasRestriction) || scanContent || blockExecutables)) {
    return null;
  }

  const maxScan = Math.min(options.maxScanBytes ?? DEFAULT_SCAN_BYTES, DEFAULT_SCAN_BYTES * 4);
  const head = await file.slice(0, maxScan).arrayBuffer();

  if (head.byteLength === 0) {
    // Without a type check an empty file is harmless; keep the old behaviour there.
    return (verifyMagic && hasRestriction) || scanContent ? "File is empty." : null;
  }

  let kind = detectFileKindFromBuffer(head);
  if (kind === "unknown" && isLikelyText(head)) kind = "text";

  if (blockExecutables) {
    if (kind === "executable") return `“${file.name}” is a program or script and cannot be uploaded.`;
    if (kind === "text" && SERVER_SCRIPT_IN_TEXT.test(new TextDecoder("utf-8", { fatal: false }).decode(head))) {
      return `“${file.name}” contains server-side script code and cannot be uploaded.`;
    }
  }

  if (verifyMagic && hasRestriction) {
    if (kind === "unknown") {
      return `“${file.name}” could not be verified as a supported file format.`;
    }
    if (allowedExtensions.length > 0 && ext) {
      const expectedKind = EXT_TO_KIND[ext];
      if (expectedKind && expectedKind !== kind) {
        return `“${file.name}” content does not match its extension (possible spoofing).`;
      }
    }
    if (allowedMimeTypes.length > 0 && !kindMatchesMimeAllowlist(kind, allowedMimeTypes)) {
      return `“${file.name}” content does not match an allowed type (MIME / magic bytes).`;
    }
  }

  if (scanContent && kind === "pdf") {
    const sqlErr = scanBufferForSuspiciousPatterns(head, false);
    if (sqlErr) return `“${file.name}”: ${sqlErr}`;
  }

  if (scanContent && kind === "svg") {
    const xssErr = scanBufferForSuspiciousPatterns(head, true);
    if (xssErr) return `“${file.name}”: ${xssErr}`;
  }

  return null;
}

export async function validateFilesSecurity(
  files: File[],
  options: FileUploadSecurityOptions & { accept?: string }
): Promise<string | null> {
  for (const f of files) {
    const err = await validateFileSecurity(f, options);
    if (err) return err;
  }
  return null;
}
