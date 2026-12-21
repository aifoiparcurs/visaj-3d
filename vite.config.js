import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const root = dirname(fileURLToPath(import.meta.url));

const prettyMap = {
  "/sasa-cioringa": "/sasa-cioringa.html",
  "/founder": "/sasa-cioringa.html",
  "/blog": "/blog.html",
  "/insights": "/blog.html",
  "/blog/conferinta-presa-novi-sad-2017": "/blog/conferinta-presa-novi-sad-2017.html",
  "/blog/centru-rd-novi-sad-2018": "/blog/centru-rd-novi-sad-2018.html",
  "/blog/forum-auto-budapesta-2019": "/blog/forum-auto-budapesta-2019.html",
  "/blog/see-automotive-connect-supply-2020": "/blog/see-automotive-connect-supply-2020.html",
  "/blog/fabrica-electronica-novi-sad-2021": "/blog/fabrica-electronica-novi-sad-2021.html",
  "/blog/acord-institut-ai-novi-sad-2021": "/blog/acord-institut-ai-novi-sad-2021.html",
  "/blog/cinci-ani-continental-novi-sad-2022": "/blog/cinci-ani-continental-novi-sad-2022.html",
  "/blog/ux-mega-factory-kac-2023": "/blog/ux-mega-factory-kac-2023.html",
  "/blog/mie-de-ingineri-novi-sad-2023": "/blog/mie-de-ingineri-novi-sad-2023.html",
  "/blog/camion-autonom-novi-sad-2024": "/blog/camion-autonom-novi-sad-2024.html",
  "/blog/inca-165-milioane-kac-2024": "/blog/inca-165-milioane-kac-2024.html",
  "/blog/timisoara-competitiva-2040": "/blog/timisoara-competitiva-2040.html",
  "/blog/marca-aifoiparcurs": "/blog/marca-aifoiparcurs.html",
  "/blog/ai-ul-sta-in-procesul-existent": "/blog/ai-ul-sta-in-procesul-existent.html",
  "/blog/datele-stau-in-mai-multe-sisteme": "/blog/datele-stau-in-mai-multe-sisteme.html",
  "/blog/ce-verifica-un-control-la-foaia-de-parcurs": "/blog/ce-verifica-un-control-la-foaia-de-parcurs.html",
  "/blog/ce-invata-o-firma-mica-din-automotive": "/blog/ce-invata-o-firma-mica-din-automotive.html",
};

function prettyRoutes() {
  const rewrite = (req, _res, next) => {
    const [path, query] = (req.url || "/").split("?");
    const mapped = prettyMap[path];
    if (mapped) {
      req.url = query ? `${mapped}?${query}` : mapped;
    }
    next();
  };

  return {
    name: "pretty-routes",
    configureServer(server) {
      server.middlewares.use(rewrite);
    },
    configurePreviewServer(server) {
      server.middlewares.use(rewrite);
    },
  };
}

export default defineConfig({
  plugins: [prettyRoutes()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(root, "index.html"),
        founder: resolve(root, "sasa-cioringa.html"),
        blog: resolve(root, "blog.html"),
        article2017: resolve(root, "blog/conferinta-presa-novi-sad-2017.html"),
        article2018: resolve(root, "blog/centru-rd-novi-sad-2018.html"),
        article2019: resolve(root, "blog/forum-auto-budapesta-2019.html"),
        article2020: resolve(root, "blog/see-automotive-connect-supply-2020.html"),
        article2021: resolve(root, "blog/fabrica-electronica-novi-sad-2021.html"),
        article2021ai: resolve(root, "blog/acord-institut-ai-novi-sad-2021.html"),
        article2022: resolve(root, "blog/cinci-ani-continental-novi-sad-2022.html"),
        article2023: resolve(root, "blog/ux-mega-factory-kac-2023.html"),
        article2023rd: resolve(root, "blog/mie-de-ingineri-novi-sad-2023.html"),
        article2024: resolve(root, "blog/camion-autonom-novi-sad-2024.html"),
        article2024kac: resolve(root, "blog/inca-165-milioane-kac-2024.html"),
        article2026: resolve(root, "blog/timisoara-competitiva-2040.html"),
        articleAifoiparcurs: resolve(root, "blog/marca-aifoiparcurs.html"),
        articleProces: resolve(root, "blog/ai-ul-sta-in-procesul-existent.html"),
        articleDate: resolve(root, "blog/datele-stau-in-mai-multe-sisteme.html"),
        articleControl: resolve(root, "blog/ce-verifica-un-control-la-foaia-de-parcurs.html"),
        articleAutomotive: resolve(root, "blog/ce-invata-o-firma-mica-din-automotive.html"),
      },
    },
  },
});
