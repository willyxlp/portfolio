# William Panzo — Portfolio

Personal portfolio built with React, Vite, Tailwind CSS and Lucide icons.

## Run it locally

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install
npm run dev      # starts a local server, usually at http://localhost:5173
npm run build    # creates the production site in /dist
```

## Editing content

All text lives in **`src/data/content.js`**. You never need to touch the components to update the site.

The site is bilingual. `content.en` holds the English text and `content.pt` the Portuguese text; both have the same structure, so when you change one, change the other. Links, email and the photo are in `shared` and apply to both.

| To change…                       | Edit in `content.js` (in both `en` and `pt`) |
| -------------------------------- | -------------------------------------------- |
| Links, email, photo              | `shared`                                     |
| Intro                            | `hero`                                       |
| My Story                         | `story`                                      |
| Currently working on             | `now.featured` and `now.also`                |
| Progress bar of the thesis       | `now.featured.currentStage` (0 = Research, 1 = Prototype, 2 = Build, 3 = Evaluate) |
| Past ventures, coursework        | `work`                                       |
| Skills                           | `skills`                                     |
| Buttons and small labels         | `ui`                                         |

**Adding a language** (e.g. Spanish): copy the `en` block, translate it, call it `es`, add it to `content` at the bottom of the file and to the `languages` list at the top.

In titles, wrap a word in `*asterisks*` to show it in burgundy.

**Colours** (black, greys and burgundy) are defined once at the top of `src/index.css`, in light and dark versions.

**Language levels** in `story.languages` use the CEFR scale (A1–C2); `Native` fills the whole bar.

**Theme and language** are remembered in the visitor's browser. The first visit follows their system theme and browser language.

To replace the photo, overwrite the four `public/william-panzo-*.jpg/.webp` files (640 px and 1000 px squares).

## Project structure

```
src/
  data/content.js        all site content
  components/
    Header.jsx           sticky navigation + mobile menu
    Hero.jsx             name, photo, intro, links
    Story.jsx            My Story
    Now.jsx              Currently working on
    Work.jsx             Past ventures + coursework
    Skills.jsx           Skills with evidence
    Contact.jsx          Contact + footer
    ui.jsx               shared Section, Fancy title, ExternalLink, TagList
    icons.jsx            GitHub / LinkedIn logos
  context/Preferences.jsx  language + light/dark theme
  hooks/useReveal.js     scroll-in animations
  index.css              Tailwind setup, colours, fonts
public/                  photo, favicon
```

## Deploying

The site is static, so any static host works:

- **Vercel or Netlify:** import the GitHub repo; they detect Vite automatically.
- **GitHub Pages:** run `npm run build` and publish the `dist` folder (add `base: '/<repo-name>/'` to `vite.config.js` if it isn't served from the domain root).

After deploying, add your site URL to the Open Graph tags in `index.html` (`og:url`, and make `og:image` an absolute URL) so link previews show your photo.

## Still to add

- Exact Spotify link for Twelve Music (`ventures` → Twelve Music → `links`)
- Screenshots or links for Vida em Moz and LoveLink (`now.also`)
- PoTranslation technologies once chosen (`now.featured.details`)
