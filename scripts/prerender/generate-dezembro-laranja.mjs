
import { createServer } from "vite";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

const distDir = path.resolve("dist");

const server = await createServer({
  server: {
    middlewareMode: true,
    hmr: false,
  },
  appType: "custom",
});

try {
  const entry = await server.ssrLoadModule(
    "/scripts/prerender/entry-dezembro-laranja.jsx"
  );

  const { route, html, head } = entry.render();

  const template = await readFile(
    path.join(distDir, "index.html"),
    "utf8"
  );

  const cleanHead = (content) =>
    content
      .replace(/<title\b[^>]*>[\s\S]*?<\/title>/gi, "")
      .replace(
        /<meta\b[^>]*(?:name|property)\s*=\s*["'](?:description|robots|og:[^"']+|twitter:[^"']+)["'][^>]*>/gi,
        ""
      )
      .replace(
        /<link\b[^>]*rel\s*=\s*["']canonical["'][^>]*>/gi,
        ""
      );

  const metadata = [
    head.title,
    head.meta,
    head.link,
    head.script,
  ].join("\n");

  if (!head.title || !head.link || !html.includes("<article")) {
    throw new Error("Renderização incompleta do artigo.");
  }

  if (!template.includes('<div id="root"></div>')) {
    throw new Error("Elemento root não encontrado no HTML.");
  }

  const output = template
    .replace(
      /<head\b[^>]*>[\s\S]*?<\/head>/i,
      (originalHead) =>
        cleanHead(originalHead).replace(
          /<\/head>/i,
          () => `${metadata}\n</head>`
        )
    )
    .replace(
      '<div id="root"></div>',
      () => `<div id="root">${html}</div>`
    );

  const outputFile = path.join(
    distDir,
    `${route.replace(/^\/+/, "")}.html`
  );

  await mkdir(path.dirname(outputFile), {
    recursive: true,
  });

  await writeFile(outputFile, output, "utf8");

  console.log("[PRERENDER] Artigo gerado com sucesso.");
  console.log("[PRERENDER] Rota:", route);
  console.log("[PRERENDER] Arquivo:", outputFile);
  console.log(
    "[PRERENDER] Tamanho:",
    Buffer.byteLength(output, "utf8"),
    "bytes"
  );
} finally {
  await server.close();
}
