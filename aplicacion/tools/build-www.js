const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const outDir = path.join(root, "www");

const ensureDir = (dir) => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
};

const copyFile = (src, dest) => {
  ensureDir(path.dirname(dest));
  fs.copyFileSync(src, dest);
};

ensureDir(outDir);

const entries = fs.readdirSync(root);
entries.forEach((entry) => {
  const ext = path.extname(entry).toLowerCase();
  if (![".html", ".css", ".js", ".json"].includes(ext)) {
    return;
  }
  const src = path.join(root, entry);
  const dest = path.join(outDir, entry);
  copyFile(src, dest);
});

console.log("www build complete");
