# Portfolio-Website

Personal portfolio site of Mustafa Albayrak: a single static page (`index.html`), no build step.

## Editing

- **Text** (experience, projects, skills, education) is plain HTML in `index.html`, one `<article>` per job or project.
- **The timeline chart** at the top is drawn from the `items` array in the `<script>` at the bottom of `index.html`.
  Months are 0-based (`[2025,6]` is July 2025); `e:null` means the item is ongoing and runs to today.
  `h` is the section the bar links to.

## Preview locally

Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.

## Publishing with GitHub Pages

1. Make the repository public (Settings → General → Danger Zone → Change visibility), or keep it private on a paid plan.
2. Settings → Pages → Build and deployment → Source: *Deploy from a branch*, branch `main`, folder `/ (root)`.
3. The site is served at https://mustafa8410.github.io/Portfolio-Website/ a minute or two later.
   To serve it at https://mustafa8410.github.io instead, rename the repository to `mustafa8410.github.io`.
