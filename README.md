# Arjun Gawande Patil — Graphic & Brand Designer · Final Portfolio Website

One complete website made of ordinary files. There is nothing to install and no build step.

## How to open it
Everything is in this one folder, including the 4 reels (`assets/reels/`) and the 13 archive creatives (`assets/work/`). The images and reels are web-optimised for fast loading.

To put it online, upload the whole folder contents to any static host (Netlify, GitHub Pages, Vercel, your own hosting). `index.html` must stay at the top level next to the `css`, `js`, `assets` and `projects` folders.

Fonts (Space Grotesk, DM Sans) load from Google Fonts when you are online; offline the site shows plain fallback fonts.

## What is inside
- `index.html` — the homepage (opening "Welcome to My World", hero, About, services, process, journey timeline, Visual Archive, Selected Videos, toolkit, Featured Projects, contact).
- `projects/<name>/index.html` — 13 individual project case-study pages.
- `assets/work/` — the 13 Visual Archive creatives, `archive-01-…` to `archive-13-…`, in display order (your full-quality originals stay with you).
- `assets/reels/` — the 4 reels (`reel-01-coazy.mp4` … `reel-04-coazy.mp4`, H.264 so they play in every browser) with a cover `.jpg` for each.
- `assets/icons/`, `assets/portrait.webp` (lossless copy of the portrait PNG) — tool icons and your portrait.
- `css/`, `js/` — styling and scripts. All text content lives in `js/content.js`; case-study content in `js/projects-data.js`.

## Still to fill in later (not invented)
- Contact form: paste your Formspree link in `js/content.js` (see comment near the top) so enquiries are delivered.
- Featured Projects cards and case-study pages still show placeholders until you supply those images.
- Reel titles/categories (`videos:` list in `js/content.js`).

---

## Editing guide

## 1. Change your contact details

1. Right-click **`js/content.js`** → **Open with** → **Notepad**.
2. Near the top, change the text between the quote marks:
   - `email:` your email address
   - `phone:` and `whatsapp:` your number (the WhatsApp link uses digits only, e.g. `https://wa.me/919130220938`)
   - `linkedin`: your LinkedIn profile link
3. Save (Ctrl+S) and refresh the browser page (F5).

Tip: keep the quote marks `"` and commas `,` exactly as they are.

---

## 3. Add your own designs (gallery and projects)

1. Copy your images into the **`assets/work`** folder. Use simple names such as `poster-1.jpg` (no spaces). JPG or WebP files under about 400 KB each keep the site fast.
2. Open **`js/content.js`** in Notepad.
3. **Visual Archive (floating images):** find `gallery:`. Change one `{ src: "", label: "" }` to
   `{ src: "assets/work/poster-1.jpg", label: "Poster design for a cafe" }`
   (`label` is a short description for people using screen readers).
4. **Featured Projects (13):** find `projects:`. Replace the placeholder text, e.g.
   `{ title: "Cafe branding", category: "Brand Identity", client: "", desc: "Logo and packaging for a local cafe.", image: "assets/work/cafe.jpg", link: "" }`
   `link` is optional. Use a link to the project if you have one.
5. Save and refresh the page. Slots you have not filled keep their dashed "Add your work" placeholders.

Only add work and client names that you have permission to show.

---

## 4. Add your photo

Save a photo of yourself with a transparent background (PNG) as **`assets/portrait.png`**. Until you do, a grey silhouette is shown.

---

## 4b. Use the official software logos

The tool icons in `assets/icons/` are simple look-alike tiles. To use the official logos, download each one from the
brand's own press / brand-asset page and save it over the file with the same name (for example `photoshop.svg`,
`canva.svg`). No code change is needed. Square app icons look best (they are shown with rounded corners).

## 4c. Opening sequence

"WELCOME TO MY / W (Photoshop icon) RLD" with small animated registration marks. It plays on every open
and every refresh for about 2.5 seconds, then the Photoshop icon bursts and the homepage opens as a circular iris.
It has a **Skip intro** button (Esc also skips) and is switched off automatically for visitors who use "reduce motion".
The circular icon is `assets/icons/photoshop.svg`; replace that file with the official logo and the intro uses it too.
To remove the intro completely, delete the `<div class="opener" ...>` block and the intro script line in the `<head>` of
`index.html`, and the `<script src="js/intro.js">` line at the bottom.

## 4d. Light / Dark theme

The switch in the navigation toggles a separate dark theme (saved in the visitor's browser). All dark colours live in the
block marked `DARK THEME` at the end of `css/style.css`; the light theme is untouched. `js/theme.js` runs the switch.

## 4e. Motion layer

`js/motion.js` adds hero depth, line-by-line heading reveals, service-card depth, the round scene indicator (bottom left),
a cursor ring and magnetic buttons (mouse devices only). Delete its `<script>` line to turn all of it off.

## 4f. Project case-study pages

Every project card opens its own page: `projects/<name>/` (for example `projects/pizzaasta/`). On a web host these work as clean
addresses and survive refresh; when you open the folder from your computer the links add `index.html` automatically.

Each page has the same six parts: hero, overview and objective, my role, creative process, final design presentation,
and conclusion with Previous / Next / Back to all projects. The layout lives in `js/case-study.js` and `css/case-study.css`;
the words and images live in **`js/projects-data.js`**. Anything left empty shows a dashed "add ..." placeholder.

To fill in a project, open `js/projects-data.js`, find its block and fill in `cover`, `overview`, `objective`, `process`,
`gallery` and `summary` (the comments at the top explain each field). Put the images in `assets/work/<project-name>/`.
Use `year` only when it is confirmed. `role` is already filled from your approved project descriptions.

To add a new project: (1) add it to `projects:` in `js/content.js` with a unique `slug`, (2) add a block with the same slug in
`js/projects-data.js`, (3) copy any folder inside `projects/` (or `projects/_TEMPLATE.html`) to `projects/<slug>/index.html`
and change the title and the `data-slug` value.

## 4g. Reels / videos

The "Selected Videos" section shows 3 to 4 vertical (9:16) reels, read from `videos:` in `js/content.js`. For each reel paste a
YouTube / Shorts link into `youtube:` or upload a video file and set `file:` (e.g. `assets/reels/reel-1.mp4`). Add a vertical cover
image in `thumb:` (YouTube's thumbnail is used if you leave it empty), and optionally a short silent clip in `preview:` that plays on hover.
Clicking opens the reel in a vertical player. Empty entries show 9:16 placeholders. Delete an entry to show fewer cards.
In the Professional Journey you can add `desc: "..."` to any entry to show a short description.

## 4h. Service images

Each service card has small image areas under its title. Put your images in `assets/services/` and set `src` for each entry in
`services -> previews` inside `js/content.js`. Slots without an image are hidden, so nothing shows until you add real work.

## 5. Other things you can edit in `js/content.js`

- **Services** (the six coloured cards): change the title, description, tags and colour.
- **How it works** (four steps): change the wording.
- **Service dropdown:** the list in the contact form comes from `serviceOptions`.
- **Professional journey:** the five milestones come from `journey`.
- **Tools** (`toolGroups`: Design, Video, AI assistants): change names and notes. Replace the simple icons in `assets/icons/` with the official logos, keeping the same file names.

Headline and intro wording are in **`index.html`** (open with Notepad). Colours are at the top of **`css/style.css`**.

---

## 6. Make the contact form deliver messages to you

By default, the form opens the visitor's email app with their message ready. They must press Send themselves.

For messages to arrive directly in your inbox:
1. Create a free form at https://formspree.io using your email.
2. Copy the form address it gives you (it looks like `https://formspree.io/f/abcd1234`).
3. Paste it between the quotes after `formEndpoint:` in `js/content.js`.

---

## 7. Put it online

The easiest free option is Netlify: go to https://app.netlify.com/drop, sign up, and drag the whole extracted `arjun-portfolio` folder onto the page. You get a web address immediately, and you can add your own domain later. Vercel, Cloudflare Pages and GitHub Pages also work.

---

## What is in the folder

- `index.html` — the page structure and main wording
- `css/style.css` — fonts, colours, spacing, animations
- `js/content.js` — **the file you will edit most**
- `js/main.js` — behaviour (menu, animations, form). No need to touch.
- `assets/` — icons, placeholder portrait, and `work/` for your images

## Visual Archive images (v5)
13 creatives live in `assets/work/` as `archive-NN-project.ext` (see the list in `js/content.js`).
To replace one: save the new file over the same name (or edit `src` in the `gallery:` list in `js/content.js`) and keep its `ratio` equal to the image's width / height so it is never cropped.

## Selected Videos (v6)
4 reels in `assets/reels/`: `reel-NN-coazy.mp4` (your originals, unchanged), `reel-NN-coazy.jpg` (cover frame taken at 1.5s) and `reel-NN-coazy-h264.mp4` (compatibility copy, only used by browsers that cannot play the HEVC originals). Edit titles/files in the `videos:` list in `js/content.js`. To change a cover, replace the .jpg.


## Final structure updates
- **Featured Projects:** exactly 7, in this order: Pizzaasta, Coco Bites, Vijaya Cosmetics, Prana Rituals, Kobu Care, Rehwaj Heritage Emporio, ZU Resto & Bar (`projects:` in `js/content.js`). The case-study counter (01 / 07) and Previous/Next use this list.
- **Archived projects:** Makeup by Suparna, Cozy Spaces, Madras Farmers Haldi, RS Interior, ROOH and Global Public School are kept in `archivedProjects:` in `js/content.js`. Their pages (`projects/<name>/`), content and images are intact and still open from their own address, but they are not listed or linked anywhere.
- **Visual Archive:** 10 entries (original entries 07 Prana Rituals, 09 Kobu Care and 13 ZU Resto & Bar were removed from the archive only; their image files are still in `assets/work/`).
- **Statistics:** 04+ years, 20+ clients, 07 featured brand projects, in `index.html` (`id="stats"`).
- **Case-study content:** fill `js/projects-data.js` one project at a time. In `gallery:`, add `group: "Logo Design"` (or Packaging, Mockups ...) to start a sub-heading in the Final Design Presentation.
- **Creative Works:** a homepage section directly below Featured Projects (`id="creative"`), with four headed galleries visible as you scroll: Social Media Creatives, Poster Designs, Print & Marketing Designs, Advertising & Campaign Creatives. It follows the site's light / dark theme. Add images in `js/creative-works-data.js` (one line per image, per category) and put the files in `assets/creative-works/<category>/`. Images are shown whole at their own proportions and open in a larger preview on the same page. There is no separate Creative Works page.

## Case-study content (how to fill a project)
Each project lives in `js/projects-data.js`. Pizzaasta is complete and is the model: `cover` + `coverRatio`, `overview`, `objective` (separate paragraphs with a blank line), `processText`, `gallery` (with `group` sub-headings and each image's own `ratio`) and `summary`. Two single images from different groups that are both `layout: "half"` sit side by side under their own headings. Put images in `assets/work/<project>/`.


## Coco Bites & Brews case study
- Text, "Client Project" type row and 5 images added (cover sign board, brand identity board, three packaging mockups in a three-across row; stacks on phones). Title is now "Coco Bites & Brews". Cover and espresso-cup images were converted PNG→JPG at the same pixel size to stay within the upload limit; the carrier and bag reuse the archive files.
