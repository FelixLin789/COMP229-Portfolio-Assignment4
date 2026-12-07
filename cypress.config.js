import { defineConfig } from "cypress";

export default defineConfig({
  video: true,
  videoCompression: 21,
  viewportWidth: 1200,
  viewportHeight: 780,
  env: {
    qaAdminEmail: process.env.PORTFOLIO_ADMIN_EMAIL,
    qaAdminPassword: process.env.PORTFOLIO_ADMIN_PASSWORD,
  },
  e2e: {
    baseUrl: "http://127.0.0.1:3000",
    supportFile: false,
  },
});
