// Entry point for the commit-msg hook: reads the message file git passes in and
// exits 1 with an explanation when the message breaks the project's rules.
import { readFileSync } from 'node:fs';
import { checkCommitMessage, formatRejection } from './commit-message.mjs';

const messageFile = process.argv[2];
if (!messageFile) {
  process.stderr.write('check-commit-msg: no commit message file given.\n');
  process.exit(1);
}

const result = checkCommitMessage(readFileSync(messageFile, 'utf8'));
if (!result.ok) {
  process.stderr.write(formatRejection(result.problems));
  process.exit(1);
}
