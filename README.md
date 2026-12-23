# Veld Studio

[Live demo](https://veld-studio.vercel.app/) · [Figma file](https://www.figma.com/design/yeY85Ywo2fjAvP89oPZIjL/Veld-Studio) · [Wireframes](https://www.figma.com/design/yeY85Ywo2fjAvP89oPZIjL/Veld-Studio?node-id=3-1603) · [High-fidelity prototype](https://www.figma.com/proto/yeY85Ywo2fjAvP89oPZIjL/Veld-Studio?page-id=1%3A6&node-id=3-876&starting-point-node-id=3%3A876&scaling=scale-down)

Veld Studio is a WordPress portfolio for a fictional architecture practice in Eindhoven. I wanted visitors to be able to compare homes at a glance, then step inside one that caught their eye.

Try **Work → Interiors → Still Room**. Use **Next project** to stay within Interiors, or return to the filtered grid. In Figma, **Open 3D tour** opens the live project page. Select **Tour** there to explore the space.

## How the design changed

1. **Navigation and contrast.** A solid black bar stood out on white but covered part of the opening photograph. I chose a transparent header over the image that turns black as you scroll. I also darkened the hero images slightly so the white text stays readable.
2. **Explaining the studio.** The gallery showed what the studio had made, but visitors still had to guess what they could hire it for. I added a short About section and expandable descriptions for architecture, interiors and renovation. I simplified the carousel numbers to 1, 2 and 3.
3. **Photography and motion.** I tried animated models in the homepage grid, then brought the photographs back. They make it easier to compare projects and keep the homepage light. Subtle scroll transitions introduce the work, and the 3D experience lives on each project page.
4. **From animation to exploration.** I wanted visitors to choose where to look and move between viewpoints. The first Still Room tour looked like a different room from the model. I asked for the bed, window and garden view to line up with the photograph and for Model and Tour to show the same space.
5. **Checking each project.** For Dune Residence, I focused on the timber screen and shaded terrace and removed the pool. For Courtyard House, the tree and the two wings define the courtyard. For Line Apartment, the joinery, stair and long table anchor the layout. I used those features to compare each model and tour with its reference.

## My role and AI assistance

Codex suggested a fictional architecture studio and a starting layout. I shaped the final design around how I wanted people to explore the work. I chose to lead with photography, keep the navigation visible on scroll and let visitors step inside each project through an interactive 3D tour.

I used AI to refine the design and worked with Codex to build the site. I reviewed each version against the reference photos and specified what needed to change. I also reviewed the WordPress theme code (PHP, CSS and JavaScript), the WebGL scenes and the static export that Codex produced. Codex wrote the tests and helped with sample copy and documentation.

The [GitHub history](https://github.com/Janhri03/veld-studio/commits/main/) includes a consolidated sync of 12 local commits. Those changes appear together on GitHub, so the individual steps are missing from the remote history.

## User testing and design refinements

After we built the site, Codex created two Figma prototypes to document the design. The [low-fidelity wireframes](https://www.figma.com/design/yeY85Ywo2fjAvP89oPZIjL/Veld-Studio?node-id=3-1603) focus on the layout and navigation. The [high-fidelity prototype](https://www.figma.com/proto/yeY85Ywo2fjAvP89oPZIjL/Veld-Studio?page-id=1%3A6&node-id=3-876&starting-point-node-id=3%3A876&scaling=scale-down) adds typography, [project photography](IMAGES.md) and interactive controls.

Due to time limitations, I conducted usability tests with four participants across both low- and high-fidelity prototypes. Based on their feedback, I refined the design to improve the overall user experience.

## Why WordPress

A studio editor can publish a project, assign a discipline and change the order without editing templates. The theme uses native WordPress fields and a custom project type. The [Vercel demo](https://veld-studio.vercel.app/) serves a static export. Run WordPress locally to try the editor.

## Run locally

From the repository root with Node.js 24 and npm, run

```sh
npx --yes @wp-playground/cli@3.1.71 server --wp=7.2 --php=8.3 --mount="$PWD/theme/veld:/wordpress/wp-content/themes/veld" --blueprint=blueprint.json
```

Open http://127.0.0.1:9400. Alternatively, copy `theme/veld` into `wp-content/themes` and activate Veld Studio. No plugin or build step is required.

## Edit

Publish a Project with a title, body, featured image and Discipline. Use the Project details panel to enter Location and Completion year. Leave either field blank to hide it. The first published project replaces all four examples. Lower order values come first, with newer posts first on ties. The first three entries appear in the manual carousel.

Edit the three service descriptions under Appearance → Customize → Studio services. The homepage uses native expandable sections, a mobile menu and an alternating grid that reflows when filtered.

Set the site title, introduction and contact email in Appearance → Customize → Site Identity. The default email is a placeholder. The wordmark is in header.php.

## Exploring the demo

The homepage shows the original photographs. Filter by discipline, open a project and use Next project to move through that collection. The back link returns to the filtered grid.

The four example pages offer Photo, Model and Tour views on WebGL-capable devices. Drag to look around or focus the tour and use the arrow keys. W and S move between viewpoints. Home resets the camera. The scenes interpret the reference photos and project descriptions. Areas outside the frame are illustrative. Published projects use their own featured images.

## Choices and limits

PHP renders all projects and detail links so the content works without JavaScript. A small script adds filtering and slide controls. The grid loads all projects, which suits a small studio. For a larger archive, use server-side filters and pagination. The project type lives in the theme for a single-install demo. Move it into a plugin before switching themes to retain editor access.

## Tests

With the demo running, install Python Playwright and its Chromium browser, then run `python tests/demo.py`. For the publication check, start a fresh disposable instance using `--blueprint=tests/published.json` in place of the default blueprint. Run `python tests/published.py`. The second blueprint publishes a sample project.
