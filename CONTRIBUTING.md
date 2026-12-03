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

The reader loads its verse from the [manuscript](manuscript/first-draft.md). Keep the eight numbered spread headings and the italic art cues in place when editing the text. The labels in [manuscript.js](src/manuscript.js) give each spread a title in the reader.

## Read-aloud recordings

Each spread plays a prerecorded Amazon Polly MP3. The [narration manifest](narration/v1/manifest.json) records the Generative engine, Ruth voice, source manuscript hash, and track hashes. The generator uses the same spread parser as the reader and adds pauses between verse lines and stanzas.

After changing the verse, run the generator from an AWS CLI session with `polly:SynthesizeSpeech` access. This command sends the verse to Polly in `us-east-1` and incurs speech synthesis charges.

```sh
npm run narration:generate -- v2
```

Point the MP3 glob in [main.js](src/main.js) at the new version and review each recording. Local and Amplify builds package the checked-in MP3s as static assets.

## AWS Amplify

[amplify.jsonc](amplify.jsonc) configures Amplify Gen 3 to install with `npm ci`, run `npm run build`, and serve `dist`. [AWS Amplify build configuration](https://docs.aws.amazon.com/amplify/latest/userguide/build-settings-configuration.html)

From an AWS session authenticated for the intended app and region, publish the built site to the preview environment.

```sh
npm run build
aws amplifygen3 deploy --env preview --prebuilt dist
```

To wire up deployment from Git, connect the GitHub repository in that app’s Amplify console and select `main` as its branch. [AWS Amplify continuous deployment from Git](https://docs.aws.amazon.com/amplify/latest/userguide/deploy-your-app-app.html)

## Related

- [Book overview](README.md)
- [Character art and Gemini replacements](artwork/README.md)
