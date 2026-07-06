#!/usr/bin/env node
/**
 * create-brionic-site — scaffold a new website on the Brionic Web Framework.
 *
 * Usage:
 *   npm create brionic-site my-site           (once published to npm)
 *   node bin/create-brionic-site.mjs my-site   (from this repo)
 *
 * Flags:
 *   --url <https://example.com>   set the production site URL
 */
import { promises as fs } from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const TEMPLATE_DIR = path.resolve(__dirname, "..", "create", "template");

const c = {
  reset: "\x1b[0m", bold: "\x1b[1m", cyan: "\x1b[36m",
  green: "\x1b[32m", red: "\x1b[31m", dim: "\x1b[2m",
};

function parseArgs(argv) {
  const args = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--url") args.url = argv[++i];
    else args._.push(argv[i]);
  }
  return args;
}

function ask(question, fallback) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  return new Promise((resolve) => {
    rl.question(`${question}${fallback ? ` ${c.dim}(${fallback})${c.reset}` : ""}: `, (answer) => {
      rl.close();
      resolve(answer.trim() || fallback || "");
    });
  });
}

async function copyTemplate(srcDir, destDir, vars) {
  const entries = await fs.readdir(srcDir, { withFileTypes: true });
  await fs.mkdir(destDir, { recursive: true });
  for (const entry of entries) {
    const src = path.join(srcDir, entry.name);
    // Ship the ignore file as "gitignore" so it isn't ignored in the repo.
    const outName = entry.name === "gitignore" ? ".gitignore" : entry.name;
    const dest = path.join(destDir, outName);
    if (entry.isDirectory()) {
      await copyTemplate(src, dest, vars);
    } else {
      let content = await fs.readFile(src, "utf8");
      for (const [key, value] of Object.entries(vars)) {
        content = content.replaceAll(`{{${key}}}`, value);
      }
      await fs.writeFile(dest, content, "utf8");
    }
  }
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  console.log(`\n${c.bold}${c.cyan}◆ create-brionic-site${c.reset}\n`);

  let name = args._[0] || (await ask("Project name", "my-brionic-site"));
  name = name.replace(/[^a-z0-9-_]/gi, "-").toLowerCase();
  const url = args.url || (await ask("Production URL", "https://example.com"));

  const destDir = path.resolve(process.cwd(), name);
  try {
    const existing = await fs.readdir(destDir).catch(() => null);
    if (existing && existing.length) {
      console.error(`${c.red}✗ Directory "${name}" already exists and is not empty.${c.reset}`);
      process.exit(1);
    }
  } catch (_) {}

  console.log(`\n${c.dim}Scaffolding into ${destDir}…${c.reset}`);
  await copyTemplate(TEMPLATE_DIR, destDir, { PROJECT_NAME: name, SITE_URL: url });

  console.log(`\n${c.green}✓ Done!${c.reset}\n`);
  console.log(`Next steps:\n`);
  console.log(`  ${c.bold}cd ${name}${c.reset}`);
  console.log(`  ${c.bold}npm install${c.reset}`);
  console.log(`  ${c.bold}npm run dev${c.reset}\n`);
  console.log(`${c.dim}Build with "npm run build" and deploy the dist/ folder anywhere.${c.reset}\n`);
}

main().catch((err) => {
  console.error(`${c.red}✗ ${err.message}${c.reset}`);
  process.exit(1);
});
