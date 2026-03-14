import {useState} from 'react';
import rounds, {type Question} from '../data/questions.js';

export type QuestionnaireState = {
	phase: 'welcome' | 'roundIntro' | 'questioning' | 'complete';
	roundIndex: number;
	questionIndex: number;
	currentRound: (typeof rounds)[number];
	currentQuestion: Question;
	answers: Record<string, string>;
	isComplete: boolean;
	advance: () => void;
	submitAnswer: (value: string) => void;
};

export function useQuestionnaire(): QuestionnaireState {
	const [phase, setPhase] = useState<
		'welcome' | 'roundIntro' | 'questioning' | 'complete'
	>('welcome');
	const [roundIndex, setRoundIndex] = useState(0);
	const [questionIndex, setQuestionIndex] = useState(0);
	const [answers, setAnswers] = useState<Record<string, string>>({});

	const currentRound = rounds[roundIndex]!;
	const currentQuestion = currentRound.questions[questionIndex]!;

	const advance = () => {
		if (phase === 'welcome') {
			setPhase('roundIntro');
		} else if (phase === 'roundIntro') {
			setPhase('questioning');
		}
	};

	const submitAnswer = (value: string) => {
		const answer =
			value.trim() === '' || value.trim().toLowerCase() === 'skip'
				? 'TBD'
				: value.trim();

		const newAnswers = {...answers, [currentQuestion.id]: answer};
		setAnswers(newAnswers);

		const isLastQuestion =
			questionIndex === currentRound.questions.length - 1;
		const isLastRound = roundIndex === rounds.length - 1;

		if (isLastQuestion && isLastRound) {
			setPhase('complete');
		} else if (isLastQuestion) {
			setRoundIndex(roundIndex + 1);
			setQuestionIndex(0);
			setPhase('roundIntro');
		} else {
			setQuestionIndex(questionIndex + 1);
		}
	};

	return {
		phase,
		roundIndex,
		questionIndex,
		currentRound,
		currentQuestion,
		answers,
		isComplete: phase === 'complete',
		advance,
		submitAnswer,
	};
}
