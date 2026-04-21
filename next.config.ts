import type { NextConfig } from "next";
import { withKeystaticConfig } from "@keystatic/next";
import keystatic from "./keystatic.config";

const nextConfig: NextConfig = {};

export default withKeystaticConfig(nextConfig, keystatic);
