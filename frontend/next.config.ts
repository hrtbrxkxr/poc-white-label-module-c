import type { NextConfig } from "next";
import { NextFederationPlugin } from "@module-federation/nextjs-mf";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  webpack(config, { isServer }) {
    config.plugins.push(
      new NextFederationPlugin({
        name: "module_c",
        filename: "static/chunks/remoteEntry.js",
        exposes: { "./ModuleApp": "./src/components/ModuleApp.tsx" },
        remotes: {},
        shared: {
          react: { singleton: true, requiredVersion: "^18.3.1", eager: !isServer },
          "react-dom": { singleton: true, requiredVersion: "^18.3.1", eager: !isServer },
        },
        extraOptions: { exposePages: false },
      })
    );
    return config;
  },
};

export default nextConfig;
