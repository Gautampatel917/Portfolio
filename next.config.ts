import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

export default function config(phase: string): NextConfig {
  const development = phase === PHASE_DEVELOPMENT_SERVER;
  const basePath = development ? "/portfolio" : (process.env.PORTFOLIO_BASE_PATH ?? "/Portfolio");

  return {
    output: development ? undefined : "export",
    basePath,
    trailingSlash: !development,
    images: { unoptimized: true },
    env: {
      NEXT_PUBLIC_PORTFOLIO_BASE_PATH: basePath,
    },
    ...(development && {
      allowedDevOrigins: [
        "192.168.10.42",
        ...(process.env.PORTFOLIO_DEV_ORIGINS ?? "").split(",").map((host) => host.trim()).filter(Boolean),
      ],
      experimental: { caseSensitiveRoutes: true },
      redirects: () => [
        { source: "/", destination: basePath, permanent: false, basePath: false },
        {
          // Leave Next's dev endpoints and file requests available at their original URLs.
          source: "/:page((?!portfolio/?$|(?:portfolio/)?(?:_next(?:/|$)|__nextjs)|.*\\.[^/]+$).+)",
          destination: basePath,
          permanent: false,
          basePath: false,
        },
      ],
    }),
  };
}
