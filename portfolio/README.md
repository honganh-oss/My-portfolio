# Pham Hong Anh — Portfolio

Static site: plain HTML, CSS and JavaScript, with no build step.

## Folder layout

```
portfolio/
├── index.html      ← page content (text, sections, links)
├── css/
│   └── styles.css  ← all styling (colors, layout, mobile)
├── js/
│   └── script.js   ← all behavior (theme toggle, carousels, previews, nav)
├── assets/         ← images / icons (empty for now)
├── server.js       ← local preview server (not needed on Vercel)
├── start.bat       ← double-click to run the local preview
├── package.json    ← lets you run `npm start`
├── CLAUDE.md       ← instructions for Claude Code
└── README.md       ← this file
```

Edit content in `index.html`, looks in `css/styles.css`, and behavior in `js/script.js`.
A change in one file doesn't touch the other two.

## Preview locally

Pick any one of these:

- Double-click **start.bat**. It starts the server and opens the browser.
- In a terminal inside this folder, run `npm start`.
- In a terminal inside this folder, run `node server.js`.

Then open http://localhost:3000. Press Ctrl+C in the terminal to stop it.

## Deploy (Vercel)

Push this folder to `honganh-oss/My-portfolio`. In Vercel, set **Framework: Other**,
leave the build command empty, and set the **root directory** to the folder that contains
`index.html` (this folder). Vercel serves the files as-is.
