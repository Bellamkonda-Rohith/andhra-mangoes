import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const PORT = 3000;
const root = process.cwd();

const server = http.createServer((req, res) => {
  const urlPath = (req.url || "/").split("?")[0];
  let filePath = path.join(root, ".stitch", "designs", "index.html");

  if (urlPath === "/prototype") {
    filePath = path.join(root, "preview.html");
  } else if (urlPath.startsWith("/designs/")) {
    const safeName = path.basename(urlPath);
    filePath = path.join(root, ".stitch", "designs", safeName);
  }

  if (!fs.existsSync(filePath)) {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Not found");
    return;
  }

  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`Suvarna Orchards Stitch Showcase running at http://localhost:${PORT}`);
});
