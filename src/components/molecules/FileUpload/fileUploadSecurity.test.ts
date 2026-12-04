/**
 * Upload hardening (VAPT ZY-33, CWE-434): programs and scripts are refused by content and by
 * extension, text business files (CSV/TXT/DAT/JSON) and legacy .xls can be content-verified.
 */
import { DANGEROUS_EXTENSIONS, detectFileKindFromBuffer, isLikelyText, validateFileSecurity, validateFilename } from "./fileUploadSecurity";

const bytes = (...b: number[]) => new Uint8Array(b);
const file = (name: string, body: BlobPart, type = "") => new File([body], name, { type });
const OLE = bytes(0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1, 0, 0, 0, 0);
const ZIP = bytes(0x50, 0x4b, 0x03, 0x04, 0x14, 0, 0, 0);
const MZ = bytes(0x4d, 0x5a, 0x90, 0, 3, 0, 0, 0);
const ELF = bytes(0x7f, 0x45, 0x4c, 0x46, 2, 1, 1, 0);
const EICAR = "X5O!P%@AP[4\\PZX54(P^)7CC)7}$EICAR-STANDARD-ANTIVIRUS-TEST-FILE!$H+H*";
const BUSINESS = { accept: ".xlsx,.xls,.csv,.txt,.dat,.tsv,.json,.pdf" };

describe("validateFilename", () => {
  it.each(["zy.php.", "zy.php ", "TB.xlsx."])("rejects a trailing dot or space: %s", (n) => {
    expect(validateFilename(n)).toMatch(/end with a dot or a space/);
  });
  it.each(["zy.php.xlsx", "report.EXE.csv", "a.jsp.txt", "x.pHp.pdf"])("rejects a hidden double extension: %s", (n) => {
    expect(validateFilename(n)).toMatch(/hidden program or script/);
  });
  it.each(["TB.Jan.2026.xlsx", "Sirius 1421 v2.final.csv", "data.csv", ".env-free name.txt"])("accepts normal names: %s", (n) => {
    expect(validateFilename(n)).toBeNull();
  });
  it("rejects control characters including DEL", () => {
    expect(validateFilename("a\x7fb.csv")).toMatch(/invalid characters/);
  });
});

describe("detectFileKindFromBuffer", () => {
  it("knows legacy OLE (.xls), executables and scripts", () => {
    expect(detectFileKindFromBuffer(OLE.buffer)).toBe("ole");
    expect(detectFileKindFromBuffer(MZ.buffer)).toBe("executable");
    expect(detectFileKindFromBuffer(ELF.buffer)).toBe("executable");
    expect(detectFileKindFromBuffer(new TextEncoder().encode("<?php system($_GET['c']); ?>").buffer)).toBe("executable");
    expect(detectFileKindFromBuffer(new TextEncoder().encode("﻿  #!/bin/sh\necho").buffer)).toBe("executable");
    expect(detectFileKindFromBuffer(new TextEncoder().encode("<%@ Page Language=\"C#\" %>").buffer)).toBe("executable");
  });
  it("still knows zip / pdf", () => {
    expect(detectFileKindFromBuffer(ZIP.buffer)).toBe("zip");
    expect(detectFileKindFromBuffer(new TextEncoder().encode("%PDF-1.7").buffer)).toBe("pdf");
  });
});

describe("isLikelyText", () => {
  it("accepts CSV, UTF-8 and UTF-16 with BOM; rejects binary", () => {
    expect(isLikelyText(new TextEncoder().encode("Entity,Account,Amount\n1421,1000,12.5\n").buffer)).toBe(true);
    expect(isLikelyText(new TextEncoder().encode("Société;Montant\t€\r\n").buffer)).toBe(true);
    expect(isLikelyText(bytes(0xff, 0xfe, 0x41, 0, 0x42, 0).buffer)).toBe(true);
    expect(isLikelyText(ZIP.buffer)).toBe(false);
    expect(isLikelyText(MZ.buffer)).toBe(false);
  });
});

describe("validateFileSecurity — business allow-list with content check", () => {
  it.each([
    ["tb.csv", "Entity,Amount\n1421,10\n", "text/csv"],
    ["tb.csv", "Entity,Amount\n1421,10\n", "application/vnd.ms-excel"],
    ["fccs.dat", "Entity|Account|Amount\n1421|1000|5\n", ""],
    ["notes.txt", "plain notes", "text/plain"],
    ["rules.json", '{"a":1}', "application/json"],
    ["book.xlsx", ZIP, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"],
    ["legacy.xls", OLE, "application/vnd.ms-excel"],
    ["doc.pdf", "%PDF-1.7\n", "application/pdf"],
  ])("accepts %s", async (name, body, type) => {
    expect(await validateFileSecurity(file(name, body as BlobPart, type), BUSINESS)).toBeNull();
  });

  it.each([
    ["shell.php", "<?php echo 1;"],
    ["run.exe", MZ],
    ["x.sh", "#!/bin/sh"],
    ["page.html", "<html></html>"],
    ["img.svg", "<svg onload=alert(1)>"],
    ["zy.xlsx.php", "<?php"],
  ])("rejects a type not on the list: %s", async (name, body) => {
    expect(await validateFileSecurity(file(name, body as BlobPart), BUSINESS)).toMatch(/not allowed/);
  });

  it("rejects PHP / EXE content renamed to an allowed extension", async () => {
    expect(await validateFileSecurity(file("tb.xlsx", "<?php system('id');"), BUSINESS)).toMatch(/program or script/);
    expect(await validateFileSecurity(file("tb.xlsx", MZ), BUSINESS)).toMatch(/program or script/);
    expect(await validateFileSecurity(file("tb.csv", ELF), BUSINESS)).toMatch(/program or script/);
  });

  it("rejects binary content behind a text extension and text behind .xlsx", async () => {
    expect(await validateFileSecurity(file("tb.csv", ZIP), BUSINESS)).toMatch(/does not match its extension/);
    expect(await validateFileSecurity(file("tb.xlsx", "a,b\n1,2"), BUSINESS)).toMatch(/does not match its extension/);
  });

  it("rejects PHP hidden inside a CSV", async () => {
    expect(await validateFileSecurity(file("tb.csv", "a,b\n1,<?php system('id'); ?>\n"), BUSINESS)).toMatch(/server-side script/);
  });

  it("EICAR (text, needs AV) passes the type check — server AV must catch it", async () => {
    expect(await validateFileSecurity(file("eicar.txt", EICAR), BUSINESS)).toBeNull();
  });
});

describe("validateFileSecurity — no allow-list (default open picker)", () => {
  it("still refuses programs and scripts by extension and content", async () => {
    expect(await validateFileSecurity(file("tool.exe", "x"), {})).toMatch(/program or script/);
    expect(await validateFileSecurity(file("data.bin2", MZ), {})).toMatch(/program or script/);
    expect(await validateFileSecurity(file("invoice.php.xlsx", ZIP), {})).toMatch(/hidden program/);
  });
  it("accepts any other file, including empty ones (unchanged)", async () => {
    expect(await validateFileSecurity(file("photo.heic", bytes(0, 0, 0, 0x18, 0x66, 0x74)), {})).toBeNull();
    expect(await validateFileSecurity(file("empty.csv", ""), {})).toBeNull();
  });
  it("blockExecutableContent: false restores the old behaviour", async () => {
    expect(await validateFileSecurity(file("tool.exe", MZ), { blockExecutableContent: false })).toBeNull();
  });
  it("covers the server-side script extensions from the report", () => {
    for (const e of [".php", ".phtml", ".jsp", ".aspx", ".exe", ".sh", ".py", ".html"]) {
      expect(DANGEROUS_EXTENSIONS).toContain(e);
    }
  });
});
