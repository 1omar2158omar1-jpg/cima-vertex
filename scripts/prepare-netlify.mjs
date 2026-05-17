// Copies dist/server into netlify/functions/server-dist
// so Netlify can bundle it with the function
import { cpSync, mkdirSync, rmSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

const src = join(root, "dist", "server");
const dest = join(root, "netlify", "functions", "server-dist");

// Clean previous copy
try { rmSync(dest, { recursive: true }); } catch {}

mkdirSync(dest, { recursive: true });
cpSync(src, dest, { recursive: true });

console.log("✓ Copied dist/server → netlify/functions/server-dist");
