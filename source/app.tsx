import React, {useState} from 'react';
import Welcome from './components/Welcome.js';
import RoundIntro from './components/RoundIntro.js';
import Question from './components/Question.js';
import Summary from './components/Summary.js';
import {useQuestionnaire} from './hooks/useQuestionnaire.js';
import {buildDocument} from './template.js';
import {writeDocument} from './writer.js';

type Props = {
	outputPath: string;
};

export default function App({outputPath}: Props) {
	const questionnaire = useQuestionnaire();
	const [writtenPath, setWrittenPath] = useState<string | undefined>();

	const handleComplete = async (answers: Record<string, string>) => {
		const markdown = buildDocument(answers);
		const path = await writeDocument(markdown, outputPath);
		setWrittenPath(path);
	};

	if (questionnaire.phase === 'complete' && !writtenPath) {
		void handleComplete(questionnaire.answers);
	}

	if (writtenPath) {
		return <Summary outputPath={writtenPath} />;
	}

	if (questionnaire.phase === 'welcome') {
		return <Welcome onStart={questionnaire.advance} />;
	}

	if (questionnaire.phase === 'roundIntro') {
		return (
			<RoundIntro
				roundIndex={questionnaire.roundIndex}
				onContinue={questionnaire.advance}
			/>
		);
	}

	return (
		<Question
			question={questionnaire.currentQuestion}
			questionNumber={questionnaire.questionIndex + 1}
			totalQuestions={questionnaire.currentRound.questions.length}
			onSubmit={questionnaire.submitAnswer}
		/>
	);
}
