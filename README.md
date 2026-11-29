# haikuzen.github.io

My GitHub Pages site: a home page listing web applications from my repositories.

Live at https://haikuzen.github.io/

## Layout

```
index.html   home page (renders the list in apps.js)
apps.js      the list of applications
favicon.ico
logo/        Logo Interpreter (from HaikuZen/jslogo)
```

## Adding an application

Add an entry to `window.APPS` in `apps.js`. Its `url` can point to either:

1. **A folder in this repository.** Copy the app's built files into a new
   folder (e.g. `myapp/`) and set `url: "myapp/"`. Use relative paths
   inside the app so it works from a subfolder.
2. **Another repository's own Pages site.** Enable GitHub Pages on that repository
   (Settings → Pages). GitHub then serves it at
   `https://haikuzen.github.io/<RepoName>/`, so set `url: "/<RepoName>/"`.
   The app stays in its own repository. Don't also create a folder here
   with the same name.

Old links to Logo programs (`/?program` or `/#program`) are redirected to `logo/`.
