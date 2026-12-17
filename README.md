# Devfolio — Mohammad Maaz Shaikh

Personal portfolio built with **Next.js (JavaScript)** and **Tailwind CSS**. Live at https://mohdmaaz.netlify.app

## Commands

| Command          | What it does                                             |
| ---------------- | -------------------------------------------------------- |
| `npm run dev`    | Start the dev server at http://localhost:3000            |
| `npm run build`  | Build the static site into the `out/` folder             |
| `npm run lint`   | Check the code with ESLint                               |
| `npm run images` | Convert images in `assets/images/` to WebP in `public/images/` |
| `npm run resume "C:\path\Resume.pdf"` | Replace the resume PDF, commit it and push (Netlify redeploys) |
| `npm run record:camporia` | Re-record the Camporia booking screenshots |

## Where to change things

| I want to change...              | Edit this file                      |
| -------------------------------- | ----------------------------------- |
| Colours / fonts (the theme)      | `src/app/globals.css` (`@theme` block) |
| Text, links, skills, jobs, projects | `src/data/site.js`               |
| Search title, description, keywords | `src/data/site.js` (`site` block) |
| Google verification, robots rules | `src/app/layout.jsx`            |
| Link preview image (WhatsApp, LinkedIn) | `src/app/opengraph-image.jsx` |
| Order of sections                | `src/app/page.jsx`                  |
| A section's layout               | `src/components/<Section>/<Section>.jsx` |

## Adding an image

1. Put the original (PNG/JPG) in `assets/images/`.
2. Optionally set its display width in `scripts/convert-images.mjs`.
3. Run `npm run images`, then use it as `/images/<name>.webp`.


## Updating the resume

```
npm run resume "C:\Users\maaz\Downloads\New Resume.pdf"
```

It checks the file is a real PDF under 10 MB, copies it to `public/resume/Mohammad_Maaz_A_Shaikh.pdf`
(same name, so every Resume button keeps working), commits only that file and pushes.
Add `--no-push` to commit without pushing.

## Adding a new project

1. **Screenshots**: save 3-6 screenshots of the main flow (same size, ideally 1440x900) as
   `public/projects/<project>/01.webp`, `02.webp`, ... (or drop PNG/JPGs in `assets/images/` and run `npm run images`).
2. **Steps file**: create `src/data/recordings/<project>.json`:

   ```json
   {
     "steps": [
       { "src": "/projects/myapp/01.webp", "label": "Open the dashboard", "x": 50, "y": 40 },
       { "src": "/projects/myapp/02.webp", "label": "Create a task" }
     ]
   }
   ```

   `x` / `y` = where the fake cursor clicks, in % of the screenshot (0,0 = top-left).
   Leave them out and that screen just fades in with no cursor.
3. **Project entry**: in `src/data/site.js`, import the JSON and add to `projects` (newest first):

   ```js
   import myappRecording from "./recordings/myapp.json";

   { name: "MyApp", url: "https://...", description: "...", stack: ["Next.js"], recording: myappRecording.steps },
   ```

   No screenshots yet? Use `recording: []` and a placeholder card is shown.
4. Run `npm run dev`, check it, then commit and push.
