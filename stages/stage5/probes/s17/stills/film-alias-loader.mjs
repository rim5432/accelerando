// Headless alias (tuning harness, not a film system): map the probe's absolute `/film/...`
// specifiers onto its mirror folder so the facts read can run under node.
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const ROOT = "D:/myhyperframes/accelerando/stages/stage5/probes/s17";

export async function resolve(specifier, context, nextResolve) {
  if (specifier.startsWith("/film/")) {
    const url = pathToFileURL(join(ROOT, specifier.slice(1))).href;
    return nextResolve(url, context);
  }
  return nextResolve(specifier, context);
}
