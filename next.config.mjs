import { fileURLToPath } from "node:url";
import { PHASE_PRODUCTION_BUILD } from "next/constants.js";

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    root: fileURLToPath(new URL(".", import.meta.url)),
  },
  allowedDevOrigins: ["192.168.1.65"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "api.microlink.io",
      },
      {
        protocol: "https",
        hostname: "cim.baliyoventures.com",
      },
    ],
  },
};

export default (phase) => ({
  ...nextConfig,
  ...(phase === PHASE_PRODUCTION_BUILD
    ? { typescript: { tsconfigPath: "tsconfig.build.json" } }
    : {}),
});
