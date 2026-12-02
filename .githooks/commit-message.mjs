// Checks a commit message against the project's Conventional Commits rules.
// Used by the commit-msg git hook; kept dependency-free on purpose (decision D17).

export const TYPES = [
  'feat',
  'fix',
  'docs',
  'test',
  'refactor',
  'chore',
  'build',
  'ci',
  'perf',
  'revert',
  'style',
];
export const SCOPES = ['core', 'cli', 'action', 'demo', 'repo', 'deps'];
export const MAX_HEADER_LENGTH = 72;

// Loose on purpose: read the parts first, then say exactly which one is wrong.
const HEADER = /^(?<type>[A-Za-z]+)(?:\((?<scope>[^()\s]+)\))?!?: (?<subject>.+)$/;

// Messages git writes for us, which aren't ours to format.
const GIT_GENERATED = [/^Merge /, /^Revert "/, /^(?:fixup|squash|amend)! /];

const EXAMPLE = 'feat(core): mask ignore regions before capture';

/**
 * Returns the message without git's comment lines and trailing blank lines.
 * Everything from the scissors line (`git commit -v`) onwards is dropped too.
 * @param {string} raw
 * @returns {string[]}
 */
function meaningfulLines(raw) {
  const lines = [];
  for (const line of raw.split(/\r?\n/)) {
    if (line.startsWith('# ------------------------ >8 ------------------------')) break;
    if (line.startsWith('#')) continue;
    lines.push(line.trimEnd());
  }
  while (lines.length > 0 && lines.at(-1) === '') lines.pop();
  return lines;
}

/**
 * @param {string} raw the full commit message as git wrote it to the file
 * @returns {{ ok: true } | { ok: false; problems: string[] }}
 */
export function checkCommitMessage(raw) {
  const lines = meaningfulLines(raw);
  const header = lines[0] ?? '';

  if (header === '') return { ok: false, problems: ['The commit message is empty.'] };
  if (GIT_GENERATED.some((pattern) => pattern.test(header))) return { ok: true };

  const problems = [];
  const match = HEADER.exec(header);

  if (!match?.groups) {
    problems.push('The first line must look like `type(scope): subject`.');
  } else {
    const { type = '', scope, subject = '' } = match.groups;
    if (!TYPES.includes(type)) {
      problems.push(`Unknown type "${type}". Use one of: ${TYPES.join(', ')}.`);
    }
    if (scope !== undefined && !SCOPES.includes(scope)) {
      problems.push(`Unknown scope "${scope}". Use one of: ${SCOPES.join(', ')}, or none.`);
    }
    if (/^[A-Z]/.test(subject)) {
      problems.push('Start the subject with a lowercase letter.');
    }
    if (subject.endsWith('.')) {
      problems.push('Remove the full stop at the end of the subject.');
    }
  }

  if (header.length > MAX_HEADER_LENGTH) {
    problems.push(
      `Keep the first line to ${MAX_HEADER_LENGTH} characters (it has ${header.length}).`,
    );
  }
  if (lines.length > 1 && lines[1] !== '') {
    problems.push('Leave a blank line between the first line and the body.');
  }

  return problems.length === 0 ? { ok: true } : { ok: false, problems };
}

/**
 * Text shown when a message is rejected.
 * @param {string[]} problems
 * @returns {string}
 */
export function formatRejection(problems) {
  return [
    'Commit message rejected:',
    ...problems.map((problem) => `  - ${problem}`),
    '',
    'Expected:  type(scope): subject',
    `Example:   ${EXAMPLE}`,
    `Types:     ${TYPES.join(', ')}`,
    `Scopes:    ${SCOPES.join(', ')} (optional)`,
    '',
  ].join('\n');
}
