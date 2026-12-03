import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import fs from "node:fs";
import path from "node:path";

const PRODUCTION_INDEX_HTML = `<!doctype html>
<html lang="en">

<head>
  <meta charset="UTF-8" />
  <link rel="icon" type="image" href="/icon.jpg" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Interactivity</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="./my-app.css" />
</head>

<body>
  <script>
    const params = new URLSearchParams(window.location.search);
    const page = params.get("page");

    if (page) {
      // 1. Set dynamic base path to Page_XX/
      const base = document.createElement("base");
      base.href = "../" + page + "/";
      document.head.appendChild(base);

      // 2. Load data.js first (from Page_XX/data.js)
      const dataScript = document.createElement("script");
      dataScript.src = "data.js";
      dataScript.onload = () => {
        // 3. Load app.js (from Page/app.js) only after window.QUIZ_DATA is ready
        const appScript = document.createElement("script");
        appScript.src = "../Page/app.js";
        document.head.appendChild(appScript);
      };
      document.head.appendChild(dataScript);
    } else {
      // Standalone dist/ mode: load ./data.js then ./app.js
      const dataScript = document.createElement("script");
      dataScript.src = "./data.js";
      dataScript.onload = () => {
        const appScript = document.createElement("script");
        appScript.src = "./app.js";
        document.head.appendChild(appScript);
      };
      document.head.appendChild(dataScript);
    }
  </script>
  <div id="root" style="max-height: 100vh; width: 100%; overflow: auto"></div>
</body>

</html>
`;

function copyDirRecursive(src, dst) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dst, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const dstPath = path.join(dst, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, dstPath);
    } else {
      fs.copyFileSync(srcPath, dstPath);
    }
  }
}

function emitProductionShellPlugin() {
  return {
    name: "emit-production-shell",
    closeBundle() {
      const distDir = path.resolve(__dirname, "dist");
      if (fs.existsSync(distDir)) {
        fs.writeFileSync(path.join(distDir, "index.html"), PRODUCTION_INDEX_HTML, "utf-8");
        const dataJs = path.resolve(__dirname, "data.js");
        if (fs.existsSync(dataJs)) {
          fs.copyFileSync(dataJs, path.join(distDir, "data.js"));
        }
        copyDirRecursive(path.resolve(__dirname, "images"), path.join(distDir, "images"));
        copyDirRecursive(path.resolve(__dirname, "audios"), path.join(distDir, "audios"));
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), emitProductionShellPlugin()],
  css: {
    postcss: {
      plugins: [],
    },
  },
  publicDir: false,
  build: {
    outDir: "dist",
    emptyOutDir: true,
    cssCodeSplit: false,
    rollupOptions: {
      input: path.resolve(__dirname, "src/main.tsx"),
      output: {
        format: "iife",
        name: "TemplateEngion",
        inlineDynamicImports: true,
        entryFileNames: "app.js",
        assetFileNames: (assetInfo) => {
          if (assetInfo.name && assetInfo.name.endsWith(".css")) {
            return "my-app.css";
          }
          return "assets/[name]-[hash][extname]";
        },
      },
    },
  },
});
