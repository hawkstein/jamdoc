import React from 'react';
import {Box, Text, useInput} from 'ink';

type Props = {
	onStart: () => void;
};

export default function Welcome({onStart}: Props) {
	useInput((_, key) => {
		if (key.return) {
			onStart();
		}
	});

	return (
		<Box flexDirection="column" marginBottom={1}>
			<Text bold color="cyan">
				jamdoc
			</Text>
			<Text>Game Jam Design Document Generator</Text>
			<Text dimColor>Press Enter to start</Text>
		</Box>
	);
}
