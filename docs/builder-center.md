# Ship It Before Dinner!

**Two lemonades. One backyard robot. Dinner in five.**

An illustrated read-aloud about a young inventor, the joy of adding silly features, and the moment you decide your invention is ready to ship.

[Read the book](https://preview-23at--shipbefore.amplify.app/) · [View on GitHub](https://github.com/mikegtech/SHIP-IT-BEFORE-DINNER)

## What we built

June has one job for her homemade robot. It needs to carry two glasses of lemonade across the lawn to her little brother Max. A bell, a colander hat, and a bubble machine later, the lemonade is still beside the stand and Mom is setting the table.

We turned that race against dinner into an eight-spread picture book families can open on a phone or computer. Children can turn the pages, spot details in the illustrations, and join in when June says, “Just one more thing!” **Read aloud** plays a narrated recording for the current spread.

## How we built it

- **Amazon Polly** generated the narration with its Generative text-to-speech engine and Ruth voice. We synthesized one MP3 per spread, adding pauses to give the rhymes room to land. [Narration manifest](https://github.com/mikegtech/SHIP-IT-BEFORE-DINNER/blob/main/narration/v1/manifest.json)
- **AWS Amplify Gen 3** hosts the static reader, the illustrations, and all eight recordings. The browser plays the MP3 for the spread you’re reading. [Try the read-aloud](https://preview-23at--shipbefore.amplify.app/#page-1)
- **Vite and JavaScript** power the page turns, keyboard controls, and links to individual spreads. **ImageGen** supplied the starter illustrations. We used the LMNOP character-art workflow to give each character a reusable reference sheet and each spread its own replaceable illustration.

## What we learned

Keeping the verse, illustrations, and recordings keyed to the same eight spreads made it easy to ship a complete book. The reader and audio generator share the same Markdown manuscript, and the versioned character sheets give us a clear path to refresh the art with Gemini.

## Screenshots

![The desktop book cover with the title, backyard illustration, and four cast cards](https://raw.githubusercontent.com/mikegtech/SHIP-IT-BEFORE-DINNER/main/docs/screenshots/cover.webp)

![A mobile story spread with bubbles lifting a colander hat and a Read aloud button](https://raw.githubusercontent.com/mikegtech/SHIP-IT-BEFORE-DINNER/main/docs/screenshots/read-aloud.webp)
