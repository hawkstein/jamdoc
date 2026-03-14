export function buildDocument(answers: Record<string, string>): string {
	const get = (key: string) => answers[key] ?? 'TBD';

	return `# ${get('title')} — Game Design Document

## Overview
| Field | Value |
|-------|-------|
| Theme | ${get('theme')} |
| Genre | ${get('genre')} |
| Art Style | ${get('artStyle')} |
| Game Identity | ${get('concept')} |
| Design Pillars | ${get('pillars')} |

## Gameplay
### Core Mechanics
${get('mechanics')}

### Interface
${get('interface')}

### Play Session
${get('playSession')}

### Win Condition / Progression
${get('progression')}

## World & Content
### Setting
${get('setting')}

### Characters / Entities
${get('characters')}

### Levels / Areas
${get('levels')}

## Technical
### Platform & Requirements
${get('constraints')}

### Art Style
${get('artStyle')}

### Audio Style
${get('audioStyle')}

## Project Scope
### Milestones
${get('milestones')}

### Tools
${get('tools')}

### Constraints
${get('constraints')}
`;
}
