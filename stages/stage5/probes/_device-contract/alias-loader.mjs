// Headless alias (contract harness, not a film system): map the device modules' absolute
// `/film/...` specifiers onto the repo root so the check can import them under node.
import { pathToFileURL, fileURLToPath } from "node:url";
import { join, dirname } from "node:path";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "..");

export async function resolve(specifier, context, nextResolve) {
  if (specifier.startsWith("/film/")) {
    return nextResolve(pathToFileURL(join(ROOT, specifier.slice(1))).href, context);
  }
  return nextResolve(specifier, context);
}
