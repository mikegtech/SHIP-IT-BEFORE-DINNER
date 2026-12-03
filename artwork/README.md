# Character art

The book follows the LMNOP artwork workflow. Full-body references establish who the characters are. Versioned scene exports decide how they appear in each illustration. The [reader’s art map](../src/artwork.js) loads the active version by scene name. [LMNOP character illustration workflow](https://github.com/mikegtech/lmnop/blob/main/docs/characters/illustration-development.md)

## Starter references

| Character | Identity reference | Details to carry through scenes |
| --- | --- | --- |
| June | [Full-body reference](references/v1/june.webp) | Coral ties on two puff buns, sunflower tee, denim short overalls and coral sneakers |
| The lemonade bot | [Full-body reference](references/v1/lemonade-bot.webp) | Mint shoebox, coral bathrobe belt, silver pie tin and spoon key on one red roller skate |
| Max and his puppet | [Full-body reference](references/v1/max.webp) | Mint striped shirt, orange shorts, blue shoes and lavender button-eye sock puppet |
| Mom | [Full-body reference](references/v1/mom.webp) | Tied-back curls, lavender blouse and sage apron |

[Combined master sheet](references/v1/character-sheet.webp) · [Starter prompts and asset record](sets/v1/prompts.json)

## Replace a character or scene with Gemini

1. Save approved Gemini sheets under `references/v2/`. When generating each scene, attach the approved sheet for each participating character first, then the current scene as the composition reference. Use the [manuscript’s art cues](../manuscript/first-draft.md) for props, action and expressions.
2. Copy `sets/v1/` to `sets/v2/` and replace the appropriate WebP exports. Update the prompt and asset record with the model, exact prompts, ordered inputs and output dimensions. Keep the existing filenames so the same story spread can find each scene.
3. Point the glob in [artwork.js](../src/artwork.js) to `../artwork/sets/v2/*.webp`. Update the alternative text there if the scene changes. Build and check the cover, cast and every affected spread at desktop and mobile widths.

| Export | Purpose | Framing |
| --- | --- | --- |
| `cover.webp` | Cover illustration | Landscape 3:2. Keep faces and key objects inside the central 75%. |
| `june.webp`, `lemonade-bot.webp`, `max.webp`, `mom.webp` | Meet the cast cards | Landscape 1.72:1. |
| `spread-01.webp` through `spread-08.webp` | Eight story illustrations | Landscape 3:2. Keep faces and key objects inside the central 75%. |

The cover title and verse are HTML. Keep generated artwork free of type, with the story’s lemonade stand sign as the scene-specific exception.

## Related

- [Book overview](../README.md)
- [Development and Amplify preview](../CONTRIBUTING.md)
