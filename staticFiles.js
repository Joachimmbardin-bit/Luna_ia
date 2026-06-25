const { readFile } = require("node:fs/promises");
const { extname, join, normalize } = require("node:path");

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".ico": "image/x-icon",
  ".json": "application/json; charset=utf-8"
};

async function serveFile(request, response, rootDir) {
  const url = new URL(request.url, "http://localhost");
  const fileName = url.pathname === "/" ? "luna.html" : url.pathname.slice(1);
  const filePath = normalize(join(rootDir, fileName));
  const extension = extname(filePath);

  if (!filePath.startsWith(rootDir)) {
    response.writeHead(403, {
      "Content-Type": "text/plain; charset=utf-8"
    });
    response.end("Accès refusé.");
    return;
  }

  try {
    const file = await readFile(filePath);
    response.writeHead(200, {
      "Content-Type": mimeTypes[extension] || "application/octet-stream"
    });
    response.end(file);
  } catch (error) {
    response.writeHead(404, {
      "Content-Type": "text/plain; charset=utf-8"
    });
    response.end("Fichier introuvable.");
  }
}

module.exports = {
  serveFile
};
