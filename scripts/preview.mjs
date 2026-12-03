// Serve the static export under the same URL prefix used in production.
import { createServer } from "node:http";
import { createReadStream } from "node:fs";
import { createGzip } from "node:zlib";
import { stat } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import nextEnv from "@next/env";

nextEnv.loadEnvConfig(process.cwd());
const root = resolve("out");
const prefix = process.env.PORTFOLIO_BASE_PATH ?? "/Portfolio";
const port = Number(process.env.PORT ?? 4173);
const types = {
  ".html": "text/html; charset=utf-8", ".txt": "text/plain; charset=utf-8", ".xml": "application/xml",
  ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp",
  ".woff": "font/woff", ".woff2": "font/woff2", ".pdf": "application/pdf",
};

createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
    if (prefix && (pathname === "/" || pathname === prefix)) {
      res.writeHead(302, { Location: `${prefix}/` }).end();
      return;
    }
    if (!pathname.startsWith(`${prefix}/`)) throw new Error("Outside base path");
    const relative = pathname.slice(prefix.length);
    const file = resolve(root, `.${relative}${relative.endsWith("/") ? "index.html" : ""}`);
    if (!file.startsWith(`${root}${sep}`) || !(await stat(file)).isFile()) throw new Error("File unavailable");
    const type = extname(file);
    const gzip = [".html", ".txt", ".xml", ".css", ".js", ".svg"].includes(type) &&
      /(?:^|,\s*)gzip(?:[,;]|$)/.test(req.headers["accept-encoding"] ?? "");
    res.writeHead(200, {
      "Content-Type": types[type] ?? "application/octet-stream",
      "Cache-Control": relative.startsWith("/_next/static/") ? "public, max-age=31536000, immutable" : "no-cache",
      "Vary": "Accept-Encoding",
      ...(gzip && { "Content-Encoding": "gzip" }),
    });
    if (req.method === "HEAD") {
      res.end();
      return;
    }
    const source = createReadStream(file);
    if (gzip) source.pipe(createGzip()).pipe(res);
    else source.pipe(res);
  } catch {
    res.writeHead(404).end("Not found");
  }
}).listen(port, "127.0.0.1", () => console.log(`Local: http://127.0.0.1:${port}${prefix}/`));
