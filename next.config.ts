import type { NextConfig } from "next";

const config: NextConfig = {
  output: "export",
  env: { NEXT_PUBLIC_BASE_PATH: process.env.PAGES_BASE_PATH || "" },
  basePath: process.env.PAGES_BASE_PATH || "",
};

export default config;
