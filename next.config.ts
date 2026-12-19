import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
	output: process.env.BUN_AOT === '1' ? 'standalone' : undefined,
	typedRoutes: true,
	cacheComponents: true,
	partialPrefetching: true,
	turbopack: {
		rules: {
			'*.css': {
				loaders: ['@tailwindcss/turbopack'],
				as: '*.css',
			},
		},
	},
};

export default nextConfig;
