# Manmeet's Desktop

A personal resume site that opens like a computer desktop. Every part of the story is a folder: click one and it opens in a window you can drag, resize, minimise and maximise.

## Run it

```sh
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site locally |
| `npm run build` | Type-checks, then builds to `dist/` |
| `npm run resume` | Regenerates the PDF resume (needs Chrome or Edge) |

## Change the content

All text lives in [`src/data/content.ts`](src/data/content.ts). The windows, the search and the PDF read from it, so edit it once and run `npm run resume` to refresh the PDF. The introduction on the profile page is in [`src/views/About.tsx`](src/views/About.tsx).

## How it is organised

| Path | Contents |
| --- | --- |
| `src/data` | Resume content, and the list of folders and shortcuts |
| `src/lib` | Window state and search |
| `src/components` | Desktop, windows, taskbar, search panel, icons |
| `src/views` | What each folder shows, the profile page and the resume |
| `scripts` | PDF generation |

Built with React, TypeScript, Tailwind CSS, Vite and Lucide icons.

The wallpaper is a regular field of dots with one that does not belong: anomaly detection, drawn.
