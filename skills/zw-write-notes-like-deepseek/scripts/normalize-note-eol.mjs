#!/usr/bin/env node
/**
 * normalize-note-eol.mjs - rewrite a note's CRLF line endings as LF.
 *
 * A CRLF note passes the vendored format checker, which normalizes the endings before it reads
 * them, and then fails to archive: the vendored archive script compares the status line byte for
 * byte. A file under vendor/ is never edited here, so the normalization happens on the note.
 *
 * Usage: node scripts/normalize-note-eol.mjs <note-path> [<note-path>...]
 *        node scripts/normalize-note-eol.mjs --test
 *
 * Exits 0 when every path already ends in LF or was rewritten, 1 on a missing or unreadable path,
 * 2 on a usage error. Rewriting is idempotent.
 */
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const CRLF = /\r\n?/g;

function normalize(path) {
  const raw = readFileSync(path, "utf8");
  const count = (raw.match(CRLF) || []).length;
  if (count === 0) {
    console.log("ok: " + path + " already LF");
    return;
  }
  writeFileSync(path, raw.replace(CRLF, "\n"), "utf8");
  console.log("fixed: " + path + " " + count + " CRLF ending(s) -> LF");
}

function run(paths) {
  if (paths.length === 0) {
    console.error("Usage: node scripts/normalize-note-eol.mjs <note-path> [<note-path>...]");
    console.error("       node scripts/normalize-note-eol.mjs --test");
    process.exit(2);
  }
  for (const path of paths) {
    if (!existsSync(path)) {
      console.error("missing: " + path);
      process.exit(1);
    }
    normalize(path);
  }
}

function test() {
  const dir = mkdtempSync(join(tmpdir(), "note-eol-"));
  const failures = [];
  const note = (name, body) => {
    const path = join(dir, name);
    writeFileSync(path, body, "utf8");
    return path;
  };
  const crlf = note("crlf.md", "# Agent Note: x\r\n\r\nStatus: implemented\r\n");
  const lf = note("lf.md", "# Agent Note: x\n\nStatus: implemented\n");

  normalize(crlf);
  if (!readFileSync(crlf, "utf8").includes("Status: implemented\n")) failures.push("a CRLF note was not rewritten as LF");
  if (readFileSync(crlf, "utf8").includes("\r")) failures.push("a CR was left in the rewritten note");

  normalize(lf);
  if (readFileSync(lf, "utf8") !== "# Agent Note: x\n\nStatus: implemented\n") failures.push("an LF note was changed");

  const before = readFileSync(crlf, "utf8");
  normalize(crlf);
  if (readFileSync(crlf, "utf8") !== before) failures.push("a second run changed the note again");

  rmSync(dir, { recursive: true, force: true });
  if (failures.length) {
    for (const failure of failures) console.error("note-eol --test FAIL: " + failure);
    process.exit(1);
  }
  console.log("ok: 3 cases");
}

const argv = process.argv.slice(2);
if (argv[0] === "--test") test();
else run(argv);
