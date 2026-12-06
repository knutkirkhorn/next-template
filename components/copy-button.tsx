'use client';

import React, {useState} from 'react';
import {Check, Copy, Terminal} from 'lucide-react';
import {toast} from 'sonner';

import {Button} from './ui/button';
import {Tooltip, TooltipContent, TooltipTrigger} from './ui/tooltip';

export default function CopyCommandButton({textToCopy}: {textToCopy: string}) {
	const [isCopied, setIsCopied] = useState(false);

	const copyToClipboard = () => {
		navigator.clipboard.writeText(textToCopy);
		toast.success('Copied command to clipboard');
		setIsCopied(true);
		setTimeout(() => {
			setIsCopied(false);
		}, 3000);
	};

	return (
		<Tooltip>
			<TooltipTrigger asChild>
				<Button
					className="bg-secondary text-foreground hover:bg-secondary/80 flex h-fit items-center rounded-md p-3 font-mono shadow-md hover:cursor-pointer"
					onClick={copyToClipboard}
				>
					<div className="m-2">
						<Terminal className="size-4" />
					</div>
					{textToCopy}
					<div className="m-2">
						{isCopied ? (
							<Check className="size-4" />
						) : (
							<Copy className="size-4" />
						)}
					</div>
				</Button>
			</TooltipTrigger>
			<TooltipContent>Copy to clipboard</TooltipContent>
		</Tooltip>
	);
}
