# javascript-sg

Historical Hugo/Gulp source for JavaScript.sg. Posts live in
[site/content/post/](site/content/post/); the theme is
[site/themes/embryo/](site/themes/embryo/).

## Local workflow

Use Node 26, Yarn Classic 1.22.22 and Hugo 0.20.7. Put Hugo on your PATH or set
`HUGO_BINARY` to the executable path. The old binaries in `bin/` predate the theme.

```sh
npm ci
npm run lint
npm run build
node --test test/build.test.cjs
```

The build installs the theme from its frozen Yarn lockfile, compiles the stylesheet
with Dart Sass, then uses Gulp 5 to build the Hugo site and copy CMS assets to
`dist/`. Run `npm start` to preview the site with BrowserSync.

The theme uses Bulma 0.5 and Sass 1.x because its stylesheets rely on Sass
`@import`. The smoke tests check the generated pages, CMS configuration and CSS.
