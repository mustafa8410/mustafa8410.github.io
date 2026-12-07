# Portfolio-Website

Personal portfolio site of Mustafa Albayrak: a single static page (`index.html`), no build step.

## Editing

The site is plain HTML and CSS with no build step. Each section is its own page:

| Page | File |
|---|---|
| Home (intro and timeline) | `index.html` |
| Experience | `experience.html` |
| Projects | `projects.html` |
| Skills | `skills.html` |
| Education | `education.html` |
| Contact | `contact.html` |

- Shared styles are in `styles.css`. The navigation bar and footer are repeated in each page, so a change to them goes in all six files.
- Each job or project is one `<article>` in its page.
- The timeline chart on the home page is drawn from the `items` array in `timeline.js`.
  Months are 0-based (`[2025,6]` is July 2025); `e:null` means the item is ongoing and runs to today.
  `h` is the page (and section) the bar links to.

## Preview locally

Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.

## Publishing with GitHub Pages

1. Make the repository public (Settings → General → Danger Zone → Change visibility), or keep it private on a paid plan.
2. Settings → Pages → Build and deployment → Source: *Deploy from a branch*, branch `main`, folder `/ (root)`.
3. The site is served at https://mustafa8410.github.io/Portfolio-Website/ a minute or two later.
   To serve it at https://mustafa8410.github.io instead, rename the repository to `mustafa8410.github.io`.
