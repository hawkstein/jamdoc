import {writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';

export async function writeDocument(
	content: string,
	outputPath: string,
): Promise<string> {
	const resolved = resolve(outputPath);
	await writeFile(resolved, content, 'utf8');
	return resolved;
}
