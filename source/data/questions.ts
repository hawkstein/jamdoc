export type Question = {
	id: string;
	prompt: string;
	placeholder?: string;
};

export type Round = {
	title: string;
	questions: Question[];
};

const rounds: Round[] = [
	{
		title: 'Concept',
		questions: [
			{id: 'theme', prompt: 'What is the game jam theme?'},
			{
				id: 'genre',
				prompt: 'What genre is it?',
				placeholder: 'e.g., platformer, RPG, puzzle, roguelike',
			},
			{
				id: 'pillars',
				prompt:
					'What three words should guide the design of this game as the mantra?',
			},
			{id: 'concept', prompt: 'Describe the core concept in 1-2 sentences.'},
			{
				id: 'title',
				prompt: "What is the game's title?",
				placeholder: 'working title is fine',
			},
		],
	},
	{
		title: 'Gameplay',
		questions: [
			{
				id: 'mechanics',
				prompt: 'What are the 2-4 core mechanics?',
				placeholder: 'brief description of each',
			},
			{
				id: 'playSession',
				prompt: 'What does a typical play session look like?',
			},
			{id: 'progression', prompt: 'How does the player win or progress?'},
			{id: 'interface', prompt: 'How does the player interact with the game?'},
		],
	},
	{
		title: 'Content & World',
		questions: [
			{id: 'setting', prompt: 'Describe the setting/world/story.'},
			{id: 'characters', prompt: 'What are the main characters or entities?'},
			{id: 'levels', prompt: 'What key levels, areas, or stages exist?'},
		],
	},
	{
		title: 'Art & Music',
		questions: [
			{id: 'artStyle', prompt: 'What art style are you going for?'},
			{id: 'audioStyle', prompt: 'What music and audio style are you going for?'},
		],
	},
	{
		title: 'Scope',
		questions: [
			{id: 'milestones', prompt: 'Any key milestones or deadlines?'},
			{
				id: 'tools',
				prompt: 'What tools are you going to use to build this?',
			},
			{
				id: 'constraints',
				prompt: 'Any known technical constraints or requirements?',
			},
		],
	},
];

export default rounds;
