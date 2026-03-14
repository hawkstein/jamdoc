import React, {useState} from 'react';
import {Box, Text} from 'ink';
import TextInput from 'ink-text-input';
import {type Question as QuestionType} from '../data/questions.js';

type Props = {
	question: QuestionType;
	questionNumber: number;
	totalQuestions: number;
	onSubmit: (value: string) => void;
};

export default function Question({
	question,
	questionNumber,
	totalQuestions,
	onSubmit,
}: Props) {
	const [value, setValue] = useState('');

	const handleSubmit = (submitted: string) => {
		onSubmit(submitted);
		setValue('');
	};

	return (
		<Box flexDirection="column" marginBottom={1}>
			<Text>
				<Text dimColor>
					{questionNumber}/{totalQuestions}{' '}
				</Text>
				{question.prompt}
				{question.placeholder ? (
					<Text dimColor> ({question.placeholder})</Text>
				) : null}
			</Text>
			<Box>
				<Text color="green">{'> '}</Text>
				<TextInput
					value={value}
					onChange={setValue}
					onSubmit={handleSubmit}
					placeholder="(skip)"
				/>
			</Box>
		</Box>
	);
}
