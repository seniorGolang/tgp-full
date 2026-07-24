import {buildSync} from "esbuild";
import {mkdtempSync, rmSync} from "node:fs";
import {tmpdir} from "node:os";
import {dirname, join} from "node:path";
import {fileURLToPath, pathToFileURL} from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const dir = mkdtempSync(join(tmpdir(), "webui-verify-"));
const outfile = join(dir, "check.mjs");

try {
    buildSync({
        absWorkingDir: root,
        entryPoints: [join(root, "verify-entry.ts")],
        bundle: true,
        format: "esm",
        outfile,
        platform: "node",
        logLevel: "silent",
    });
    const mod = await import(pathToFileURL(outfile).href);
    mod.run(join(root, "fixtures.ts"));
    console.log("webui verify ok");
} finally {
    rmSync(dir, {recursive: true, force: true});
}
