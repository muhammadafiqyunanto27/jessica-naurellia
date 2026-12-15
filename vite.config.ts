import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const DEFAULT_SITE_URL = "https://www.jessicanaurellia.web.id";

function resolveSiteUrl(env: Record<string, string>): string {
  const raw = env.VITE_SITE_URL || DEFAULT_SITE_URL;
  return raw.replace(/\/+$/, "");
}

function seoSiteUrlPlugin(siteUrl: string): Plugin {
  return {
    name: "seo-site-url",
    transformIndexHtml(html) {
      return html.replace(/__SITE_URL__/g, siteUrl);
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, ".", "");
  const siteUrl = resolveSiteUrl(env);

  return {
    plugins: [react(), tailwindcss(), seoSiteUrlPlugin(siteUrl)],
  };
});
