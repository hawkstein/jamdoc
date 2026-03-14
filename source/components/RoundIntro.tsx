import React from 'react';
import {Box, Text, useInput} from 'ink';
import rounds from '../data/questions.js';

type Props = {
	roundIndex: number;
	onContinue: () => void;
};

export default function RoundIntro({roundIndex, onContinue}: Props) {
	const round = rounds[roundIndex]!;
	const roundNumber = roundIndex + 1;

	useInput((_, key) => {
		if (key.return) {
			onContinue();
		}
	});

	return (
		<Box flexDirection="column" marginBottom={1}>
			<Text bold color="yellow">
				Round {roundNumber} of {rounds.length} — {round.title}
			</Text>
			<Text dimColor>Press Enter to continue</Text>
		</Box>
	);
}
