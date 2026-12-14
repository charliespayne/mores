# mores

A quiet personal collection of art, music and writing worth keeping.

Once hosting is switched on (see below), the site lives at
**https://charliespayne.github.io/mores/**

---

## What's in here

| File | What it does | Will you edit it? |
| --- | --- | --- |
| `entries.js` | The list of everything on the site | **Yes, this is the main one** |
| `images/` | Pictures for art entries | Yes, drop images here |
| `style.css` | Colours, fonts, spacing | Sometimes, to change the look |
| `index.html` | The page skeleton | Rarely |
| `app.js` | Turns the list into the page | Rarely |
| `.github/workflows/pages.yml` | Publishes the site automatically | No |
| `.gitignore` | Tells git which files to never save | No |

There's no build step and nothing to install. It's plain HTML, CSS and JavaScript.

## See it on your computer

Double-click `index.html`. It opens in your browser. After you edit a file, refresh the page.

## Add something new

1. Open `entries.js`.
2. Copy one of the blocks that starts with `{` and ends with `},`.
3. Paste it at the top of the list (just under `window.ENTRIES = [`).
4. Change the words. `kind` must be `"art"`, `"music"` or `"writing"`.
5. Save, then refresh the page.

An example:

```js
  {
    kind: "music",
    title: "Song name",
    by: "Artist",
    year: 2024,
    note: "Why I kept it.",
    link: "https://..."
  },
```

To add a picture: put the file in `images/` (say `images/sunset.jpg`) and add
`image: "images/sunset.jpg"` to an art entry.

If the page goes blank after an edit, a comma or quote mark is usually missing.
Each block needs a comma after its closing `}`, and each text value needs quotes on both sides.

Or skip all of that and just ask Claude: *"add Nina Simone's Feeling Good to music"*.

---

## Git, in plain words

**Git** keeps a history of every version of your files, so nothing is ever really lost.
**GitHub** is the website that stores that history online.

- **Commit**: a saved snapshot, with a short note about what changed.
- **Repository (repo)**: the project folder plus its whole history. This one is `charliespayne/mores`.
- **Branch**: a separate line of work. `main` is the real, live version.
  Other branches are drafts where changes can be tried without touching `main`.
- **Push**: send your commits from your computer up to GitHub.
- **Pull**: bring the latest commits from GitHub down to your computer.
- **Pull request (PR)**: a request to fold a branch into `main`. GitHub shows exactly
  what changed (green lines added, red lines removed), so you can review it first.
- **Merge**: accept a pull request. The changes join `main`.

The usual loop with Claude:

1. You ask for a change.
2. Claude makes it on a new branch and opens a pull request.
3. You look at it on GitHub and click **Merge pull request** if you like it.
4. The site updates by itself a minute or two later.

If you want to undo a merged change, ask Claude to "revert" it. That makes a new commit that reverses it, and the history stays intact.

## Hosting (free, with GitHub Pages)

Every time something is merged into `main`, the workflow in `.github/workflows/pages.yml`
publishes the site to GitHub Pages. You can watch it run in the repo's **Actions** tab.

**One-time setup** (only needed once, ever):

1. Go to the repo on GitHub → **Settings** → **Pages** (left sidebar).
2. Under **Build and deployment → Source**, choose **GitHub Actions**.

That's it. After the next merge, the site appears at the address at the top of this file.
