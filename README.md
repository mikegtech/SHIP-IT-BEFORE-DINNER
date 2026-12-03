<h1 align="center">Ship It Before Dinner!</h1>

<p align="center"><strong>Two lemonades. One backyard robot. Dinner in five.</strong></p>

<p align="center">
  <a href="https://preview-23at--shipbefore.amplify.app/">Open the book</a>
  · <a href="https://preview-23at--shipbefore.amplify.app/#page-1">Try the read-aloud</a>
</p>

<p align="center">
  <a href="https://preview-23at--shipbefore.amplify.app/">
    <img src="artwork/sets/v1/cover.webp" width="840" alt="June cheers on her lemonade robot as Max and his sock puppet watch from a backyard blanket fort.">
  </a>
</p>

June builds a delivery robot from a shoebox, a roller skate, and a pie tin. All it has to do is carry two glasses of lemonade across the lawn to Max. Then June adds a bell. And a colander hat. And a bubble machine. Mom is already setting the table.

*Ship It Before Dinner!* is an eight-spread picture book for reading together. It turns the urge to add just one more feature into a backyard adventure about building something that works and getting it to the person who’s waiting for it.

## Read together

1. Choose **Read the story** or meet June, Max, Mom, and the lemonade bot on the cover.
2. Tap **Read aloud** on any spread to hear Ruth narrate the verse.
3. Turn pages with the arrow buttons, the page markers, or the keyboard’s arrow keys.

> “A bell for your order!”\
> DING-DIDDLE-DING!\
> “A hat for the driver!”\
> “Just one more thing!”

[Desktop cover](docs/screenshots/cover.webp) · [Phone-sized story spread](docs/screenshots/read-aloud.webp)

## How we built it

| Technology | Role |
| --- | --- |
| **Amazon Polly** | We ran the Generative engine with the Ruth voice to produce one MP3 per spread. The generator adds pauses between verse lines and stanzas. |
| **AWS Amplify Gen 3** | Hosts the reader, illustrations, and prerecorded narration as a static web app. |
| **Vite and JavaScript** | Build the responsive reader and handle page turns, playback, and links to individual spreads. |
| **ImageGen** | Created the starter illustrations using versioned character references and a scene-by-scene art plan. |

The reader and narration generator share a parser for the same Markdown manuscript. Its eight spread IDs connect the verse, artwork, and recording for each page. The character art follows LMNOP’s workflow, with reference sheets and versioned scene exports ready for future Gemini artwork.

## Project files

- The eight spreads and their illustration cues. [Manuscript](manuscript/first-draft.md)
- Character sheets, scene exports, and instructions for swapping in new artwork. [Artwork guide](artwork/README.md)
- The Polly voice, source manuscript checksum, and all eight recording checksums. [Narration manifest](narration/v1/manifest.json)

## Related

- [Local development and Amplify preview](CONTRIBUTING.md)
- [AWS Builder Center submission](docs/builder-center.md)
