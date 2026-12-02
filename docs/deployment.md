# Portfolio deployment

## Design and release behavior

The portfolio is a static React/Vite site. A private, versioned S3 bucket holds the built files; CloudFront uses Origin Access Control to read that bucket and redirects HTTP to HTTPS. There is no API, database, always-running server or paid provisioned capacity. Usage is metered; this is not a guarantee of a zero bill. Review the existing account budget and subsequent actual spend.

`infra/site.json` creates only the portfolio bucket, bucket policy, CloudFront distribution/OAC and a small routing function. It does not alter LogicLab or create DNS records. Known UI routes (`/`, `/about`, `/work/logiclab`, `/work/remynt`) support direct visits and reloads. Missing files and unknown routes retain origin errors, which can be 403 for a private S3 origin; they do not become successful HTML responses. Add future UI routes to the function and its tests together.

Vite's hashed `/assets/` files are cached for one year. Other objects use no-cache headers and the default CloudFront behavior disables caching. Old hashed assets are retained so already-open pages can still load them. Screenshots and the resume keep stable paths and are updated in place; a release is not a fully atomic snapshot of every public file.

`CI` runs for main pushes and pull requests. `Release portfolio` is manual, main-only, serialized and requires successful push CI for the exact selected commit. The CI gate reads paginated workflow history without server-side status/SHA search filters, then checks the exact commit, main branch, push event and completed-success result locally. It builds/checks the site before assuming the scoped AWS role, retains a GitHub build artifact for 30 days, uploads supporting files first and publishes `index.html` last. It then checks hosted UI routes and the resume. Pushing main alone does not deploy anything.

## Initial setup: guided steps

Perform infrastructure setup separately from the restricted publishing role. The existing `logiclab-dev` monitoring permissions do not authorize all setup operations. Arrange temporary operator permissions for this setup, then remove them again. Do not broaden the LogicLab GitHub release role or store access keys in GitHub.

1. In ACM, region **us-east-1**, request a public non-exportable RSA 2048 certificate for `paulshephard.com` and `www.paulshephard.com`, with DNS validation. The existing certificate for `logiclab.paulshephard.com` is separate and should be left alone.
2. Add ACM's validation CNAMEs in Namecheap Advanced DNS. Use the Host portion without `.paulshephard.com`; retain those validation records for renewal. Wait for **Issued**. Do not change the working LogicLab records.
3. Create CloudFormation stack **paul-portfolio-site** in us-east-1 using `infra/site.json`. Use ResourcePrefix `paul-portfolio`. Initially leave CustomDomainName, AlternateDomainName and CertificateArn empty to test the CloudFront URL before DNS cutover. This stack needs no IAM capability acknowledgement. Record FrontendBucket, DistributionId, CloudFrontUrl and DnsTarget.
4. In GitHub repository Settings → Environments, create **production** and restrict deployment branches to **main**. Run **Portfolio identity check** from Actions on main. Copy its audience/subject summary; do not copy an OIDC token. The subject can include immutable owner/repository IDs, so use the exact displayed value.
5. Reuse the account's `token.actions.githubusercontent.com` OIDC provider with audience `sts.amazonaws.com`. Create CloudFormation stack **paul-portfolio-github** using `infra/github-release.json`. Supply its provider ARN, the exact production subject, and the portfolio FrontendBucket. Acknowledge IAM resource creation. Record ReleaseRoleArn.
6. Add these **production environment variables**, not secrets: `AWS_ACCOUNT_ID`, `RELEASE_ROLE_ARN`, `FRONTEND_BUCKET`, `SITE_URL`. Initially set SITE_URL to the CloudFront HTTPS URL without a trailing slash. AWS region is fixed to us-east-1 in the workflow. No `.env` file or long-lived AWS access key is required.
7. Wait for CI on main to pass, then manually run **Release portfolio** from main. Confirm its summary and hosted checks succeed. Open the CloudFront URL, visit each page directly/reload, download the PDF and check external links. Record the release commit/run and index version ID.
8. Update **paul-portfolio-site** with a reviewed change set: CustomDomainName `paulshephard.com`, AlternateDomainName `www.paulshephard.com`, and the issued certificate ARN. Keep other parameters unchanged. Both hostnames serve the same site. Confirm the change only updates this portfolio distribution, then execute and wait for completion.
9. In Namecheap, use an **ALIAS** record for Host `@` pointing to DnsTarget (no scheme/path), and a **CNAME** for Host `www` pointing to the same target. Replace only conflicting parking/redirect/A/AAAA records for those exact hosts after reviewing them; preserve email, ACM validation and LogicLab records. Leave nameservers alone. Use Automatic TTL.
10. Check HTTPS on both hostnames over ordinary Wi-Fi and a separate cellular connection. Existing negative DNS caches can take time to expire. Change the GitHub SITE_URL variable to `https://paulshephard.com` for future releases after the hostname works.
11. Remove temporary setup administrator access, preserve monitoring access and leave MFA enabled. Revisit actual account spend after billing catches up.

CloudFront must use an ACM certificate from us-east-1 covering every configured alias. Namecheap's ALIAS supports the apex, where an ordinary CNAME is unsuitable. Do not buy separate Namecheap hosting or SSL for this design.

## Updates after feedback

1. Make the content/UI change locally and run `npm run format:check`, `npm run test:deployment` and `npm run build`.
2. Commit and push main. Wait for that exact commit's **CI** workflow to pass.
3. Run **Release portfolio** on main when ready to publish. No separate deployment branch is required for this small site; manual release is the publishing gate.
4. Check the public pages affected by the change and retain the workflow URL/commit/index version. The URL stays the same for reviewers.

## Failure and recovery

A failed upload may leave some supporting files updated. If the hosted checks fail after index publication, the site may already have changed; the workflow does not automatically roll back. Inspect the summary and logs before retrying. The publisher cannot delete bucket objects, mutate infrastructure or modify IAM.

The S3 bucket is versioned and retained on stack deletion. Noncurrent object versions expire after 30 days; incomplete multipart uploads expire after seven days. Current files, including old hashed assets, have no automatic expiration. Retained resources continue to incur applicable charges after stack deletion.

For recovery within the retention window, use a known-good retained GitHub build artifact or a clean checkout of the known-good commit to rebuild. Upload supporting files, then index.html last using the same cache headers as the workflow. A previous S3 index version alone is sufficient only when all of its referenced files remain compatible; stable-path images/PDF may also need restoration. Never use `s3 sync --delete` for a routine release. Recovery is a deliberate operator action, not a claim of automatic rollback.

## Verification limits

Local checks validate routing behavior, publisher permissions/trust shape, formatting, TypeScript and production compilation. CloudFormation service validation, actual resource creation, OIDC assumption, GitHub CI/release execution, DNS/certificate issuance and hosted browser checks must be recorded separately after they occur. Local template tests are not a substitute for AWS validation. The earlier local visual/accessibility review remains in `visual-accessibility-review.md`.

## References

- [CloudFront private S3 origins](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html)
- [CloudFront certificate requirements](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cnames-and-https-requirements.html)
- [GitHub OIDC with AWS](https://docs.github.com/en/actions/how-tos/secure-your-work/security-harden-deployments/oidc-in-aws)
- [Namecheap ALIAS records](https://www.namecheap.com/support/knowledgebase/article.aspx/10128/2237/how-to-create-an-alias-record/)
