# Ship It Before Dinner! showcase deployment

The book is a static Vite site hosted by AWS Amplify Gen 3. Build it from a clean checkout of the reader commit. The [Amplify configuration](../../amplify.jsonc) uses `npm ci` and `npm run build` and serves `dist/`. The build includes the manuscript, reader, illustrations, and fonts.

## Publish a preview

Use Node.js 22.12 or later, npm 10 or later, the AWS CLI v2 with `amplifygen3`, and the `showcase` AWS profile. Set `SHOWCASE_ACCOUNT_ID` to the AWS account ID supplied by the release owner.

```bash
account="$(aws sts get-caller-identity --profile showcase --region us-east-1 --query Account --output text)" &&
  test "$account" = "${SHOWCASE_ACCOUNT_ID:?Set the expected AWS account ID}" &&
  git rev-parse HEAD &&
  test -z "$(git status --porcelain)" &&
  npm ci &&
  npm run build &&
  test -s dist/index.html &&
  aws amplifygen3 deploy --app shipbefore --env preview --prebuilt dist \
    --profile showcase --region us-east-1
```

Amplify creates the app on its first deploy. Use the HTTPS URL printed beside `Visit` to verify and share the preview. Record that URL, the Git commit, and the Amplify deployment ID with the release. The prebuilt upload publishes the tested output from `dist/`.

## Verify the reader

Open the preview at phone width and check that the cover and cast illustrations load. Tap **Read the story** and use **Next page** through all eight spreads. Check each illustration after reloading its page. Verify **Back**, the page markers, **Book cover**, and **Finish story**. Ask the owner to review the preview on a phone before promoting a release to production.

Record each verified deployment ID with its source commit. Amplify keeps successful builds available by deployment ID. Within the same environment, an operator can restore a previous verified deployment from the deployment history without rebuilding. For the first production release, deploy the exact approved preview artifact to the production environment after the owner approves it.

## Related

- [Development and Amplify preview](../../CONTRIBUTING.md)
- [AWS Amplify guide for coding agents](https://docs.aws.amazon.com/amplify/latest/userguide/deploy-with-ai-agents.html)
