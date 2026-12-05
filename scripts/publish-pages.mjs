import { copyFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const builtPage = path.join(repositoryRoot, "dist", "index.html");
const pagesEntry = path.join(repositoryRoot, "index.html");

await copyFile(builtPage, pagesEntry);
console.log("Copied the self-contained site to the GitHub Pages root index.html.");
