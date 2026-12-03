# Development

Use Node.js 22.12 or newer, or Node.js 20.19 through the end of the 20.x line. Install dependencies and start the reader from the repository root.

```sh
npm ci
npm run dev
```

To check the built site locally, run the production build and start its preview server.

```sh
npm run build
npm run preview
```

The reader loads its verse from the [manuscript](manuscript/first-draft.md). Keep the eight numbered spread headings and the italic art cues in place when editing the text. The labels in [story.js](src/story.js) give each spread a title in the reader.

## AWS Amplify

[amplify.jsonc](amplify.jsonc) configures Amplify Gen 3 to install with `npm ci`, run `npm run build`, and serve `dist`. The book is a static frontend with browser-provided narration. [AWS Amplify build configuration](https://docs.aws.amazon.com/amplify/latest/userguide/build-settings-configuration.html)

Follow the [showcase deployment runbook](docs/deployment/showcase.md) to verify the AWS account, publish the reviewed build to preview, and check it at phone width.

## Related

- [Book overview](README.md)
- [Character art and Gemini replacements](artwork/README.md)
