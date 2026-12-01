import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const site = JSON.parse(
  readFileSync(new URL('../infra/site.json', import.meta.url)),
);
const role = JSON.parse(
  readFileSync(new URL('../infra/github-release.json', import.meta.url)),
);
const code =
  site.Resources.SpaRequest.Properties.FunctionCode['Fn::Join'][1].join('\n');
const context = vm.createContext({});
vm.runInContext(code, context);

for (const uri of [
  '/',
  '/about',
  '/about/',
  '/work/logiclab',
  '/work/remynt',
]) {
  test(`deep route ${uri} uses the entry document`, () => {
    const request = {
      uri,
      method: 'GET',
      querystring: { from: { value: 'test' } },
    };
    assert.equal(context.handler({ request }).uri, '/index.html');
    assert.equal(request.querystring.from.value, 'test');
  });
}

for (const uri of [
  '/assets/missing.js',
  '/images/missing.png',
  '/resume/missing.pdf',
  '/unknown',
  '/api/health',
]) {
  test(`missing resource ${uri} does not receive an HTML fallback`, () => {
    assert.equal(context.handler({ request: { uri, method: 'GET' } }).uri, uri);
  });
}

test('non-read requests are not rewritten', () => {
  assert.equal(
    context.handler({ request: { uri: '/about', method: 'POST' } }).uri,
    '/about',
  );
  assert.equal(
    context.handler({ request: { uri: '/about', method: 'HEAD' } }).uri,
    '/index.html',
  );
});

test('release role trusts one exact production environment subject', () => {
  const trust =
    role.Resources.ReleaseRole.Properties.AssumeRolePolicyDocument.Statement[0];
  assert.equal(trust.Action, 'sts:AssumeRoleWithWebIdentity');
  assert.equal(
    trust.Condition.StringEquals['token.actions.githubusercontent.com:aud'],
    'sts.amazonaws.com',
  );
  assert.deepEqual(
    trust.Condition.StringEquals['token.actions.githubusercontent.com:sub'],
    { Ref: 'GitHubSubject' },
  );
  const pattern = new RegExp(
    `^(?:${role.Parameters.GitHubSubject.AllowedPattern})$`,
  );
  assert.equal(
    pattern.test('repo:owner@123/portfolio@456:environment:production'),
    true,
  );
  assert.equal(pattern.test('repo:owner/*:environment:production'), false);
  assert.equal(pattern.test('repo:owner/portfolio:environment:preview'), false);
});

test('publisher has no infrastructure or deletion permissions', () => {
  const statements =
    role.Resources.ReleaseRole.Properties.Policies[0].PolicyDocument.Statement;
  assert.deepEqual(
    statements.flatMap((s) => s.Action),
    ['s3:GetObject', 's3:PutObject', 's3:ListBucket'],
  );
  for (const s of statements)
    assert.match(s.Resource['Fn::Sub'], /\$\{FrontendBucketName\}/);
});

test('private, versioned storage and HTTPS delivery are configured', () => {
  const bucket = site.Resources.FrontendBucket;
  assert.equal(bucket.DeletionPolicy, 'Retain');
  assert.equal(bucket.Properties.VersioningConfiguration.Status, 'Enabled');
  assert.ok(
    Object.values(bucket.Properties.PublicAccessBlockConfiguration).every(
      Boolean,
    ),
  );
  const distribution =
    site.Resources.Distribution.Properties.DistributionConfig;
  assert.equal(
    distribution.DefaultCacheBehavior.ViewerProtocolPolicy,
    'redirect-to-https',
  );
  assert.equal(distribution.Origins.length, 1);
  assert.equal(distribution.CacheBehaviors.length, 1);
});
