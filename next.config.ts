import createMDX from "@next/mdx";
import { NextConfig } from "next";

const nextConfig: NextConfig = {
    output: "standalone",
    poweredByHeader: false,
    reactCompiler: true,
    experimental: {
        useTypeScriptCli: true,
    },
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "avatars.githubusercontent.com",
                port: "",
            },
        ],
    },
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
