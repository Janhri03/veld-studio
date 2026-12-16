# Veld Studio

A WordPress portfolio for a fictional architecture practice in Eindhoven. A large photograph introduces the work. The project grid lets visitors compare interiors and buildings without opening each project.

## Run locally

From the repository root with Node.js 24 and npm, run

```sh
npx --yes @wp-playground/cli@3.1.71 server --wp=7.2 --php=8.3 --mount="$PWD/theme/veld:/wordpress/wp-content/themes/veld" --blueprint=blueprint.json
```

Open http://127.0.0.1:9400. Alternatively, copy `theme/veld` into `wp-content/themes` and activate Veld Studio. No plugin or build step is required.

## Edit

Publish a Project with a title, body, featured image and Discipline. Enable Custom Fields in the editor preferences and add `location` and `year`. The first published project replaces all four examples. Lower order values come first, with newer posts first on ties. The first three entries appear in the manual carousel.

Edit the three service descriptions under Appearance → Customize → Studio services. The homepage uses native expandable sections, a mobile menu and an alternating grid that reflows when filtered. OpenAI Codex implemented this homepage redesign.

Set the site title, introduction and contact email in Appearance → Customize → Site Identity. The default email is a placeholder. The wordmark is in header.php.

## Choices and limits

PHP renders all projects and detail links so the content works without JavaScript. A small script adds filtering and slide controls. The grid loads all projects, which suits a small studio. For a larger archive, use server-side filters and pagination. The project type lives in the theme for a single-install demo. Move it into a plugin before switching themes to retain editor access.

## Tests

With the demo running, install Python Playwright and its Chromium browser, then run `python tests/demo.py`. For the publication check, start a fresh disposable instance using `--blueprint=tests/published.json` in place of the default blueprint. Run `python tests/published.py`. The second blueprint publishes a sample project.

## Authorship

Zhan Hristov requested the internship test project and agreed to use WordPress and PHP. OpenAI Codex proposed the fictional studio, designed the layout and wrote the initial PHP, CSS, JavaScript, sample text, tests and documentation. No handwritten implementation by Zhan is claimed in this version. Photography sources are in [IMAGES.md](IMAGES.md).
