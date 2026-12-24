# Still Developing

[Open the live board](https://still-developing-2027.biggersquirrel512.chatgpt.site/) · [View the release files](release/)

![Still Developing, Eric Ji’s 2027 vision board](release/board-preview.jpg)

A corkboard for 2027 by Eric Ji. A photo of a trip with a friend becomes a plan to hike in Norway. A photo from the gym becomes a three-plate goal. Every card has a short reflection and a few steps toward the next picture.

## Published version

Open `release/index.html` in a browser. No installation is required. The read-only board pairs 18 goals with photos and includes nine collectible pins with stories. Select a photo or pin to explore, or use **View goals** to step through the cards.

The release uses HTML, CSS and JavaScript. The images are embedded for offline use. Keep `board-preview.jpg` beside the page when hosting the site. The share metadata points to the live site above.

## Run the original editor

Use Node.js 20 or newer. Run `npm test` from this folder. The build uses only Node’s standard library. Open `dist/index.html` in a browser to explore the complete board offline. The opening portrait can be added on the device.

## Make a copy

Open **Create yours** to start a separate board. The first option copies the goal titles and milestones without Eric’s photos and reflections. Open a card to check milestones or add a photo. After the last milestone, add a memory to see the two pictures together. Uncheck a milestone to show the original vision again.

**Arrange** lets you drag, resize, rotate and hide pieces or add pins. Use **Export** to save a backup before moving to a new browser. Import it under **Boards**. Backups include attached photos and reflections. Unused tray photos and the opening portrait stay on the device.

## Source

- `src/page.html` contains the page structure and the Caveat license.
- `src/styles.css` contains the layout and print rules.
- `src/board.js` contains the goals, interactions, storage client and export code.
- `assets/` contains five personal photos, the template artwork and the font. The build embeds these assets in the HTML.
- `src/storage.js` provides optional account backups and revocable snapshots for the hosted edition. Run `npm test` to test storage behavior using an in-memory bucket.

## Privacy

The live site serves only the read-only release. Review the editor assets and Git history before sharing this repository. The original images and writing are included in the source. GitHub Pages is not configured. The hosted worker requires a trusted gateway that enforces private access, strips client-provided identity headers and injects the verified user ID as `oai-authenticated-user-id`. It expects an R2 binding named `BUCKET`. Do not expose the worker directly. Any user with site access and an active snapshot link can view that snapshot.
