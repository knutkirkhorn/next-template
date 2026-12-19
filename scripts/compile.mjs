import {cpSync, existsSync} from 'node:fs';
import {$} from 'bun';

// Next.js leaves static assets out of its standalone server.
const standalone = '.next/standalone';
cpSync('.next/static', `${standalone}/.next/static`, {recursive: true});

const assets = ['--asset', '.next'];
if (existsSync('public')) {
	cpSync('public', `${standalone}/public`, {recursive: true});
	assets.push('--asset', 'public');
}

// Next.js resolves routes by path at runtime, so compile them as entry points.
await $`bun compile ./server.js ".next/server/**/*.js" ${assets} --outfile ../../build/server`.cwd(
	standalone,
);
