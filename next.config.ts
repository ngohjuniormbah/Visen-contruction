import type { NextConfig } from "next";
const config: NextConfig = {
  devIndicators: false,
  serverExternalPackages: ["@libsql/client", "libsql"],
  experimental: { useTypeScriptCli: false },
};
export default config;
