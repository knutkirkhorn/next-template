import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
	typedRoutes: true,
	cacheComponents: true,
	partialPrefetching: true,
};

export default nextConfig;
