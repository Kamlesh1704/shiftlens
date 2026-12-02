import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { MAX_HEADER_LENGTH, checkCommitMessage, formatRejection } from './commit-message.mjs';

/** @param {string} message */
function problemsOf(message) {
  const result = checkCommitMessage(message);
  return result.ok ? [] : result.problems;
}

describe('checkCommitMessage', () => {
  it('accepts a type with a scope', () => {
    assert.deepEqual(checkCommitMessage('chore(repo): add hooks\n'), { ok: true });
  });

  it('accepts a type without a scope and a breaking-change mark', () => {
    assert.deepEqual(checkCommitMessage('feat!: drop node 22'), { ok: true });
    assert.deepEqual(checkCommitMessage('docs: fix a typo'), { ok: true });
  });

  it('accepts chore(deps) for dependency changes', () => {
    assert.deepEqual(checkCommitMessage('chore(deps): bump prettier'), { ok: true });
  });

  it('accepts a body after a blank line, and ignores git comment lines', () => {
    const message = [
      'fix(core): keep the diff when sizes differ',
      '',
      'Explains why.',
      '',
      'Co-Authored-By: Someone <a@b.c>',
      '# Please enter the commit message for your changes.',
      '',
    ].join('\n');
    assert.deepEqual(checkCommitMessage(message), { ok: true });
  });

  it('ignores everything below the scissors line of git commit -v', () => {
    const message = [
      'test(cli): cover exit codes',
      '# ------------------------ >8 ------------------------',
      'diff --git a/x b/x',
    ].join('\n');
    assert.deepEqual(checkCommitMessage(message), { ok: true });
  });

  it('lets messages that git writes itself through', () => {
    for (const message of [
      "Merge branch 'main' into feat/x",
      'Revert "feat(core): add x"',
      'fixup! feat(core): add x',
      'squash! feat(core): add x',
    ]) {
      assert.deepEqual(checkCommitMessage(message), { ok: true }, message);
    }
  });

  it('rejects a message without a type', () => {
    assert.deepEqual(problemsOf('update stuff'), [
      'The first line must look like `type(scope): subject`.',
    ]);
  });

  it('rejects an empty message, including one made only of comments', () => {
    assert.deepEqual(problemsOf(''), ['The commit message is empty.']);
    assert.deepEqual(problemsOf('# nothing here\n\n'), ['The commit message is empty.']);
  });

  it('rejects unknown types and scopes', () => {
    assert.match(problemsOf('feature(core): add x')[0] ?? '', /Unknown type "feature"/);
    assert.match(problemsOf('feat(api): add x')[0] ?? '', /Unknown scope "api"/);
  });

  it('rejects an uppercase subject and a trailing full stop', () => {
    assert.deepEqual(problemsOf('feat(core): Add x.'), [
      'Start the subject with a lowercase letter.',
      'Remove the full stop at the end of the subject.',
    ]);
  });

  it('names every problem in a header that has the right shape but wrong parts', () => {
    assert.deepEqual(problemsOf('Feat(api): Add hooks.'), [
      'Unknown type "Feat". Use one of: feat, fix, docs, test, refactor, chore, build, ci, perf, revert, style.',
      'Unknown scope "api". Use one of: core, cli, action, demo, repo, deps, or none.',
      'Start the subject with a lowercase letter.',
      'Remove the full stop at the end of the subject.',
    ]);
  });

  it('rejects a missing space after the colon', () => {
    assert.equal(problemsOf('feat(core):add x').length, 1);
  });

  it(`rejects a first line over ${MAX_HEADER_LENGTH} characters`, () => {
    const header = `feat(core): ${'a'.repeat(MAX_HEADER_LENGTH)}`;
    assert.match(problemsOf(header)[0] ?? '', /Keep the first line to 72 characters/);
  });

  it('rejects a body that starts right under the first line', () => {
    assert.deepEqual(problemsOf('feat(core): add x\nmore text'), [
      'Leave a blank line between the first line and the body.',
    ]);
  });

  it('handles Windows line endings', () => {
    assert.deepEqual(checkCommitMessage('feat(core): add x\r\n\r\nbody\r\n'), { ok: true });
  });
});

describe('formatRejection', () => {
  it('lists each problem and shows the expected format with an example', () => {
    const text = formatRejection(['First problem.', 'Second problem.']);
    assert.match(text, /^Commit message rejected:\n {2}- First problem\.\n {2}- Second problem\./);
    assert.match(text, /Expected: {2}type\(scope\): subject/);
    assert.match(text, /Example: {3}feat\(core\): /);
  });
});
