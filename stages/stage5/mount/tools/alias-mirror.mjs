// Headless alias for the rehearsal mirror: map `/film/` onto a mirror root given by
// env MIRROR_ROOT. Used only by the smoke test; not a film system.
import { pathToFileURL, fileURLToPath } from "node:url";
import { join, dirname } from "node:path";

const ROOT = process.env.MIRROR_ROOT;

export async function resolve(specifier, context, nextResolve) {
  if (specifier.startsWith("/film/")) {
    return nextResolve(pathToFileURL(join(ROOT, specifier.slice(1))).href, context);
  }
  return nextResolve(specifier, context);
}
