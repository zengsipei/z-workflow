#!/usr/bin/env node
/**
 * capabilities.mjs - resolve the capability ladder for one environment.
 *
 * Usage:
 *   node capabilities.mjs --list [--root <skills-root>] [--search <dir>]... [--file <table>]
 *   node capabilities.mjs --check [--root <skills-root>] [--file <table>]
 *   node capabilities.mjs --test
 *
 * A route step names a capability, and references/capabilities.md says how it resolves: a file this
 * skill set ships first, then an upstream file read where it sits, then a declared skip. This script
 * parses that table, so a claim in it is a claim a script proves instead of a sentence nobody reads.
 *
 * --list prints, per capability, the layer that wins, the path it resolved to, and the step the row
 * declares for a missing one. It exits 0 whether or not every row resolves, because a machine without
 * an upstream is a normal machine.
 *
 * --check proves the table itself and fails on four things: a Local path that does not exist under
 * --root, a row that names neither a Local nor an Installed path, a row whose When-missing cell is
 * empty, and a capability that appears twice. Exit 1 on any of them, 2 on a usage error.
 *
 * --test runs fixtures in a temporary directory, the table this repo ships included.
 */
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const HERE = dirname(fileURLToPath(import.meta.url));
const DEFAULT_FILE = join(HERE, "..", "references", "capabilities.md");
const DEFAULT_ROOT = join(HERE, "..", "..");
const DEFAULT_SEARCH = [join(homedir(), ".agents", "skills"), join(homedir(), ".cursor", "plugins", "local")];
const NONE = "-";
const HEADER = "| Capability | Local | Installed | When missing |";
const USAGE = [
  "Usage: node capabilities.mjs --list [--root <skills-root>] [--search <dir>]... [--file <table>]",
  "       node capabilities.mjs --check [--root <skills-root>] [--file <table>]",
  "       node capabilities.mjs --test",
].join("\n");

function splitRow(line) {
  const trimmed = line.trim();
  if (!trimmed.startsWith("|")) return null;
  const body = trimmed.endsWith("|") ? trimmed.slice(1, -1) : trimmed.slice(1);
  return body.split("|").map((cell) => cell.trim().replace(/^`([^`]*)`$/, "$1"));
}

function listed(cell) {
  if (cell === undefined || cell === "" || cell === NONE) return [];
  return cell
    .split(",")
    .map((entry) => entry.trim().replace(/^`([^`]*)`$/, "$1"))
    .filter((entry) => entry !== "" && entry !== NONE);
}

/** Read the one table whose first column is "Capability"; every other table in the file is prose. */
function parseTable(text) {
  const rows = [];
  let header = false;
  for (const line of text.replace(/\r\n?/g, "\n").split("\n")) {
    const cells = splitRow(line);
    if (cells === null) {
      header = false;
      continue;
    }
    if (!header) {
      if (cells[0] === "Capability") header = true;
      continue;
    }
    if (cells.every((cell) => cell === "" || /^:?-{3,}:?$/.test(cell))) continue;
    const at = (index) => (cells[index] === undefined ? "" : cells[index]);
    rows.push({ capability: at(0), local: listed(at(1)), installed: listed(at(2)), whenMissing: at(3) });
  }
  if (!header && rows.length === 0) throw new Error("no capability table; expected a header row " + JSON.stringify(HEADER));
  return rows;
}

function resolveRow(row, options) {
  for (const path of row.local) {
    const full = join(options.root, path);
    if (existsSync(full)) return { layer: "local", path: full };
  }
  for (const dir of options.search) {
    for (const path of row.installed) {
      const full = join(dir, path);
      if (existsSync(full)) return { layer: "installed", path: full };
    }
  }
  return { layer: "missing", path: null };
}

function checkRows(rows, options) {
  const problems = [];
  const seen = new Set();
  for (const row of rows) {
    if (row.capability === "") {
      problems.push("a row names no capability");
      continue;
    }
    if (seen.has(row.capability)) problems.push(row.capability + ": appears twice, so the first row wins and the second is dead");
    seen.add(row.capability);
    for (const path of row.local) {
      if (!existsSync(join(options.root, path))) problems.push(row.capability + ": local path " + path + " does not exist under " + options.root);
    }
    if (row.local.length === 0 && row.installed.length === 0) problems.push(row.capability + ": names no local and no installed path, so it can never resolve");
    if (row.whenMissing === "" || row.whenMissing === NONE) problems.push(row.capability + ": no When-missing cell, so a machine without it fails silently");
  }
  return problems;
}

function readTable(file) {
  if (!existsSync(file)) throw new Error("no such table: " + file);
  return parseTable(readFileSync(file, "utf8"));
}

function selfTest() {
  const failures = [];
  const check = (label, ok) => {
    if (!ok) failures.push(label);
  };
  const tmp = mkdtempSync(join(tmpdir(), "capabilities-"));
  const table = (rows) =>
    "# Capabilities\n\n| Capability | Local | Installed | When missing |\n|---|---|---|---|\n" +
    rows.map((row) => "| " + row.join(" | ") + " |").join("\n") +
    "\n\n| Name | Here |\n|---|---|\n| `/loop` | No equivalent. |\n";
  const put = (dir, name, body) => {
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, name), body, "utf8");
  };
  const run = (args) => spawnSync(process.execPath, [fileURLToPath(import.meta.url), ...args], { encoding: "utf8" });

  const root = join(tmp, "skills");
  const seen = join(tmp, "installed");
  put(join(root, "zw-how"), "SKILL.md", "# zw-how\n");
  put(join(seen, "how"), "SKILL.md", "# how\n");
  const good = join(tmp, "good.md");
  put(tmp, "good.md", table([
    ["`how-explainer`", "`zw-how/SKILL.md`", "`how/SKILL.md`", "Prose from the code instead."],
    ["`pr-babysit`", "-", "`pstack/babysit.md`", "The route stops."],
    ["`decision-note`", "`zw-how/SKILL.md`", "-", "No note is written."],
  ]));

  const rows = readTable(good);
  check("three rows parse", rows.length === 3);
  check("a local row keeps both columns", rows[0].local[0] === "zw-how/SKILL.md" && rows[0].installed[0] === "how/SKILL.md");
  check("a dash is none", rows[1].local.length === 0 && rows[1].installed.length === 1);
  check("the second table is not read as capabilities", rows.every((row) => row.capability !== "Name"));

  const listed = run(["--list", "--file", good, "--root", root, "--search", seen]);
  const byName = (text) => JSON.parse(text);
  check("--list exits 0", listed.status === 0);
  const resolved = byName(listed.stdout);
  check("--list reports every row", resolved.length === 3);
  check("a local file wins over an installed one", resolved.find((entry) => entry.capability === "how-explainer").layer === "local");
  check("an installed file resolves where it sits", resolved.find((entry) => entry.capability === "pr-babysit").layer === "missing");
  check("a missing capability still reports its declared step", resolved.find((entry) => entry.capability === "pr-babysit").whenMissing === "The route stops.");
  check("--list prints JSON only", listed.stderr === "" && listed.stdout.trim().startsWith("["));

  const withPstack = join(tmp, "pstack");
  put(join(withPstack, "pstack"), "babysit.md", "# Babysit\n");
  const installed = JSON.parse(run(["--list", "--file", good, "--root", root, "--search", withPstack]).stdout);
  check("an installed path resolves through --search", installed.find((entry) => entry.capability === "pr-babysit").layer === "installed");
  check("the resolved path is absolute", installed.find((entry) => entry.capability === "pr-babysit").path === join(withPstack, "pstack", "babysit.md"));

  check("--check passes on a sound table", run(["--check", "--file", good, "--root", root]).status === 0);

  const badLocal = join(tmp, "bad-local.md");
  put(tmp, "bad-local.md", table([["`ghost`", "`zw-ghost/SKILL.md`", "-", "Nothing."]]));
  const ghost = run(["--check", "--file", badLocal, "--root", root]);
  check("a local path that does not exist fails", ghost.status === 1 && ghost.stderr.includes("zw-ghost/SKILL.md does not exist"));

  const dead = join(tmp, "dead.md");
  put(tmp, "dead.md", table([["`nowhere`", "-", "-", "Nothing."]]));
  check("a row that can never resolve fails", run(["--check", "--file", dead, "--root", root]).stderr.includes("can never resolve"));

  const silent = join(tmp, "silent.md");
  put(tmp, "silent.md", table([["`quiet`", "`zw-how/SKILL.md`", "-", ""]]));
  check("a row with no missing step fails", run(["--check", "--file", silent, "--root", root]).stderr.includes("fails silently"));

  const twice = join(tmp, "twice.md");
  put(tmp, "twice.md", table([["`a`", "`zw-how/SKILL.md`", "-", "x"], ["`a`", "`zw-how/SKILL.md`", "-", "y"]]));
  check("a duplicate capability fails", run(["--check", "--file", twice, "--root", root]).stderr.includes("appears twice"));

  const usage = [
    [[], "Usage:"],
    [["--nope"], "Usage:"],
    [["--root"], "Usage:"],
    [["--list", "--file", join(tmp, "absent.md")], "no such table"],
  ];
  for (const [args, reason] of usage) {
    const result = run(args);
    check("exit 2 with a reason for " + JSON.stringify(args), result.status === 2 && result.stderr.includes(reason) && result.stdout === "");
  }

  const shipped = checkRows(readTable(DEFAULT_FILE), { root: DEFAULT_ROOT, search: [] });
  check("the table this repo ships is sound: " + shipped.join(" | "), shipped.length === 0);

  rmSync(tmp, { recursive: true, force: true });
  if (failures.length) {
    for (const failure of failures) console.error("capabilities --test FAIL: " + failure);
    return false;
  }
  console.log("capabilities --test: all ok");
  return true;
}

function main() {
  const argv = process.argv.slice(2);
  const options = { mode: null, root: DEFAULT_ROOT, search: [...DEFAULT_SEARCH], file: DEFAULT_FILE };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--test") options.mode = options.mode === null ? "test" : "too-many";
    else if (arg === "--list" || arg === "--check") options.mode = options.mode === null ? arg.slice(2) : "too-many";
    else if (arg === "--root" || arg === "--file" || arg === "--search") {
      const value = argv[++i];
      if (value === undefined || value.startsWith("-")) {
        console.error(USAGE);
        process.exit(2);
      }
      if (arg === "--root") options.root = value;
      else if (arg === "--file") options.file = value;
      else options.search.push(value);
    } else {
      console.error(USAGE);
      process.exit(2);
    }
  }
  if (options.mode === null || options.mode === "too-many") {
    console.error(USAGE);
    process.exit(2);
  }
  if (options.mode === "test") process.exit(selfTest() ? 0 : 1);

  let rows;
  try {
    rows = readTable(resolve(options.file));
  } catch (error) {
    console.error("capabilities: " + error.message);
    process.exit(2);
  }
  const root = resolve(options.root);
  if (options.mode === "list") {
    const list = rows.map((row) => ({ capability: row.capability, ...resolveRow(row, { root, search: options.search.map((dir) => resolve(dir)) }), whenMissing: row.whenMissing }));
    console.log(JSON.stringify(list, null, 2));
    return;
  }
  const problems = checkRows(rows, { root, search: options.search });
  if (problems.length) {
    for (const problem of problems) console.error("capabilities: " + problem);
    process.exit(1);
  }
  console.log("ok: " + rows.length + " capabilities");
}

main();
