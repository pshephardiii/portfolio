// GitHub's server-side status/SHA filters can omit a recently completed run.
// Inspect the workflow history and enforce the publication requirements locally.
module.exports = async function requireSuccessfulCi({ github, context, core }) {
  const pages = github.paginate.iterator(github.rest.actions.listWorkflowRuns, {
    ...context.repo,
    workflow_id: 'ci.yml',
    per_page: 100,
  });

  for await (const { data } of pages) {
    const passed = data.find(
      (run) =>
        run.head_sha === context.sha &&
        run.head_branch === 'main' &&
        run.event === 'push' &&
        run.status === 'completed' &&
        run.conclusion === 'success',
    );

    if (passed) {
      core.info(`Verified successful CI run ${passed.id} for ${context.sha}.`);
      return;
    }
  }

  throw new Error(
    `Commit ${context.sha} needs a successful push CI run on main. Wait for CI to finish successfully, then rerun the release.`,
  );
};
