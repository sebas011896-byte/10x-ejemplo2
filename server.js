const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".ico": "image/x-icon",
  ".png": "image/png",
  ".svg": "image/svg+xml",
};

function fileForUrl(urlPath) {
  if (urlPath === "/" || urlPath === "") {
    return path.join(ROOT, "index.html");
  }

  const rel = path
    .normalize(decodeURIComponent(urlPath).replace(/^\//, ""))
    // evita rutas tipo ../
    .replace(/^(\.\.(\/|\\))+/, "");

  const full = path.resolve(ROOT, rel);
  if (!full.startsWith(path.resolve(ROOT))) return null;
  return full;
}

const server = http.createServer((req, res) => {
  const filePath = fileForUrl(req.url.split("?")[0]);
  if (!filePath) {
    res.writeHead(403);
    res.end("Prohibido");
    return;
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end("No encontrado");
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const type = MIME[ext] || "application/octet-stream";
    res.writeHead(200, { "Content-Type": type });
    res.end(data);
  });
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Servidor: http://localhost:${PORT}`);
});

