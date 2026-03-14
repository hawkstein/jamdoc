import React, {useEffect} from 'react';
import {Box, Text, useApp} from 'ink';

type Props = {
	outputPath: string;
};

export default function Summary({outputPath}: Props) {
	const {exit} = useApp();

	useEffect(() => {
		const timer = setTimeout(() => {
			exit();
		}, 1500);
		return () => {
			clearTimeout(timer);
		};
	}, [exit]);

	return (
		<Box flexDirection="column">
			<Text color="green" bold>
				Done!
			</Text>
			<Text>
				Document written to{' '}
				<Text color="cyan">{outputPath}</Text>
			</Text>
		</Box>
	);
}
