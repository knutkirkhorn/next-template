import React from 'react';

import CopyCommandButton from '@/components/copy-button';
import Header from '@/components/header';

const installCommand =
	'bunx create-next-app@latest -e https://github.com/knutkirkhorn/next-template/tree/main';

export default function Home() {
	return (
		<main className="bg-background flex min-h-screen flex-col items-center px-16 py-4">
			<Header />
			<div className="flex flex-col items-center space-y-4">
				<h1 className="text-foreground mb-5 text-center text-4xl font-bold">
					Next.js Template
				</h1>
				<div className="mt-4 flex flex-col">
					<p className="text-foreground mb-4">
						To install the template, run the following command:
					</p>
					<CopyCommandButton textToCopy={installCommand} />
				</div>
			</div>
		</main>
	);
}
