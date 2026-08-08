import { readdir, readFile } from "node:fs/promises";
import { extname, join } from "node:path";

const root = process.argv[2] || ".";
const textExtensions = new Set([".html", ".js", ".css", ".json", ".xml", ".txt", ".md"]);
const forbidden = [
  "LM Home Cleaning",
  "LM Home",
  "lmhomecleaning.com",
  "cleaninglmhome@gmail.com",
  "(508) 397-0149",
  "+15083970149",
  "lm-estimate",
  "lm-booking",
  "Daniella Souza",
  "BAHAREH P",
  "Kaleigh O'Neil",
  "Leila",
  "G-VGS11ZW6WD"
];
const ignored = new Set([
  "LEIA-ME - TEMPLATE MATEGROWTH.md",
  "TEMPLATE-INVENTORY.md",
  "audit-template.mjs",
  "client-setup.example.json"
]);

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    if (entry.name === ".git" || entry.name === ".DS_Store") continue;
    const path = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await walk(path));
    else if (textExtensions.has(extname(entry.name)) || entry.name === "_redirects") files.push(path);
  }
  return files;
}

const matches = [];
for (const file of await walk(root)) {
  if (ignored.has(file.split("/").pop())) continue;
  const content = await readFile(file, "utf8");
  for (const term of forbidden) {
    if (content.toLowerCase().includes(term.toLowerCase())) matches.push({ file, term });
  }
}

if (matches.length) {
  console.error("\nATENÇÃO: dados da LM ainda encontrados:\n");
  for (const match of matches) console.error(`- ${match.term}: ${match.file}`);
  console.error("\nSubstitua todos os itens antes de publicar.\n");
  process.exitCode = 1;
} else {
  console.log("Conferência aprovada: nenhum dado conhecido da LM foi encontrado.");
}
