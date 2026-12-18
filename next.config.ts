import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	eslint: {
		ignoreDuringBuilds: true,
	},
	output: 'export',
	reactStrictMode: false,
};

export default nextConfig;
