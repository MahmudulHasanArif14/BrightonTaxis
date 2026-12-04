import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  worker: defineWorker({
    name: "brighton-taxi",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-04",
    domains: ["www.brightontaxi.westerncarsbrighton.co.uk"],
    workersDev: true,
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
      IMAGES: bindings.images(),
      VINEXT_KV_CACHE: bindings.kv(),
      CONTENT_API_ORIGIN: bindings.text("https://content.westerncars.com"),
      REVALIDATE_WEBHOOK_SECRET: bindings.secret(),
    },
  }),
});
