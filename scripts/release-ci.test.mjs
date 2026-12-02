import test from 'node:test';
import assert from 'node:assert/strict';
import requireSuccessfulCi from './require-successful-ci.cjs';

const successful = {
  id: 123,
  head_sha: 'release-sha',
  head_branch: 'main',
  event: 'push',
  status: 'completed',
  conclusion: 'success',
};

function fixture(pages) {
  const calls = [];
  const messages = [];
  const listWorkflowRuns = () => {};
  const args = {
    context: {
      repo: { owner: 'owner', repo: 'portfolio' },
      sha: 'release-sha',
    },
    core: { info: (message) => messages.push(message) },
    github: {
      rest: { actions: { listWorkflowRuns } },
      paginate: {
        iterator(method, params) {
          calls.push({ method, params });
          return (async function* () {
            for (const data of pages) yield { data };
          })();
        },
      },
    },
  };
  return { args, calls, messages, listWorkflowRuns };
}

test('accepts successful push CI for the exact main commit without server search filters', async () => {
  const { args, calls, messages, listWorkflowRuns } = fixture([[successful]]);
  await requireSuccessfulCi(args);
  assert.equal(calls[0].method, listWorkflowRuns);
  assert.deepEqual(calls[0].params, {
    owner: 'owner',
    repo: 'portfolio',
    workflow_id: 'ci.yml',
    per_page: 100,
  });
  assert.match(messages[0], /123.*release-sha/);
});

for (const [name, changes] of [
  ['another commit', { head_sha: 'older-sha' }],
  ['another branch', { head_branch: 'feature' }],
  ['a pull request run', { event: 'pull_request' }],
  ['unfinished CI', { status: 'in_progress', conclusion: null }],
  ['failed CI', { conclusion: 'failure' }],
  ['cancelled CI', { conclusion: 'cancelled' }],
]) {
  test(`rejects ${name}`, async () => {
    const { args } = fixture([[{ ...successful, ...changes }]]);
    await assert.rejects(
      requireSuccessfulCi(args),
      /release-sha needs a successful push CI run/,
    );
  });
}

test('finds the matching run on a subsequent page', async () => {
  const { args } = fixture([
    [{ ...successful, head_sha: 'other' }],
    [successful],
  ]);
  await requireSuccessfulCi(args);
});

test('rejects empty CI history', async () => {
  const { args } = fixture([[]]);
  await assert.rejects(requireSuccessfulCi(args), /Wait for CI/);
});

test('propagates API failures instead of permitting deployment', async () => {
  const { args } = fixture([]);
  args.github.paginate.iterator = async function* () {
    throw new Error('API unavailable');
  };
  await assert.rejects(requireSuccessfulCi(args), /API unavailable/);
});
