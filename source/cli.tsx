#!/usr/bin/env node
import React from 'react';
import {render} from 'ink';
import meow from 'meow';
import App from './app.js';

const cli = meow(
	`
	Usage
	  $ jamdoc

	Options
	  --output, -o  Output file path (default: ./game-design-doc.md)

	Examples
	  $ jamdoc
	  $ jamdoc -o my-game.md
`,
	{
		importMeta: import.meta,
		flags: {
			output: {
				type: 'string',
				shortFlag: 'o',
				default: './game-design-doc.md',
			},
		},
	},
);

render(<App outputPath={cli.flags.output} />);
