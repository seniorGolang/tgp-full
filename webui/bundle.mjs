import {cpSync, mkdirSync, rmSync} from "node:fs";
import {dirname, join} from "node:path";
import {fileURLToPath} from "node:url";
import * as esbuild from "esbuild";

const root = dirname(fileURLToPath(import.meta.url));
const dist = join(root, "dist");

rmSync(dist, {recursive: true, force: true});
mkdirSync(dist, {recursive: true});
cpSync(join(root, "index.html"), join(dist, "index.html"));
cpSync(join(root, "styles.css"), join(dist, "styles.css"));
cpSync(join(root, "vendor", "fonts"), join(dist, "fonts"), {recursive: true});

await esbuild.build({
    absWorkingDir: root,
    entryPoints: [join(root, "app.ts")],
    bundle: true,
    format: "esm",
    outfile: join(dist, "app.js"),
    platform: "browser",
    target: ["es2020"],
    sourcemap: true,
    logLevel: "info",
});

console.log("webui dist ready");
