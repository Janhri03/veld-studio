# Veld Studio

[Live Website](https://veld-studio.vercel.app/) · [Figma Project](https://www.figma.com/design/yeY85Ywo2fjAvP89oPZIjL/Veld-Studio) · [Low-Fidelity Prototype](https://www.figma.com/design/yeY85Ywo2fjAvP89oPZIjL/Veld-Studio?node-id=3-1603) · [High-Fidelity Prototype](https://www.figma.com/proto/yeY85Ywo2fjAvP89oPZIjL/Veld-Studio?page-id=1%3A6&node-id=3-876&starting-point-node-id=3%3A876&scaling=scale-down)

## About the project

Veld Studio is a WordPress portfolio website for a fictional architecture and interior design studio based in Eindhoven.

My goal was to create a minimalist and visually engaging website where visitors could explore architectural projects, compare different spaces and experience them through interactive 3D environments.

I wanted the architecture itself to be the main focus, using large photography, clean typography, generous spacing and subtle animations to create an immersive experience without overwhelming the user.

## Design process

The project includes two interactive Figma prototypes.

- **Low-fidelity prototype** – Focused on information architecture, layout, navigation and user flows.
- **High-fidelity prototype** – Introduced typography, photography, visual hierarchy, spacing and interactive elements.

The main design objective was to find a balance between aesthetics, usability and performance while maintaining a consistent visual identity throughout the website.

## User testing and design refinements

Due to time limitations, I conducted usability tests with four participants across both low- and high-fidelity prototypes.

Based on their feedback, I refined the design to improve usability and the overall user experience.

## Design iterations

Throughout the project, I continuously reviewed the design and functionality, making several iterations.

### 1. Navigation and contrast

Initially, the navigation bar had a solid black background. Although this provided good contrast, it interrupted the visual experience of the hero section.

I decided to make the navigation transparent over the hero image and transition to black when scrolling. I also slightly darkened the hero images to improve text readability.

### 2. About and services section

The initial website focused heavily on showcasing projects, but visitors could not immediately understand what services the studio offered.

I introduced a short About section and expandable service descriptions covering

- Architecture
- Interior design
- Renovation

This allowed visitors to understand the studio's offering without adding unnecessary visual clutter.

### 3. Photography and performance

I experimented with animated 3D models directly on the homepage. However, displaying multiple models simultaneously could negatively affect loading times and distract users from the architectural photography.

I decided to return to static photography on the homepage and keep the interactive 3D experiences within individual project pages.

Subtle scroll animations were introduced to maintain a dynamic browsing experience.

### 4. Interactive 3D experiences

The original concept involved cinematic animations showcasing individual projects.

I wanted to give users more control over the experience, so I introduced the idea of an interactive, Street View-inspired navigation system.

Each example project provides three viewing modes.

- **Photo** – Original architectural photography.
- **Model** – An interactive 3D representation of the project.
- **Tour** – An immersive experience allowing users to navigate between viewpoints.

### 5. Visual consistency and accuracy

During development, I noticed inconsistencies between the architectural photographs, 3D models and interactive tours.

I reviewed each project individually and requested several refinements.

- **Still Room** – Improved the bedroom layout, window placement and relationship with the garden.
- **Dune Residence** – Refined the timber façade, architectural proportions and shaded terrace.
- **Courtyard House** – Improved the relationship between the central tree, courtyard and surrounding architectural structures.
- **Line Apartment** – Refined the interior layout, staircase, furniture and spatial proportions.

The objective was to maintain visual consistency across all three viewing modes.

## My role and AI assistance

Codex suggested the concept of a fictional architecture studio and a starting layout. I shaped the final design around how I wanted people to explore the work.

I was responsible for the creative direction, design decisions, user testing, visual refinements and overall user experience.

I used AI to refine the design and worked with Codex to build the website. I reviewed each version against the reference photographs and specified what needed to change throughout the development process.

I also reviewed the WordPress theme code (PHP, CSS and JavaScript), the WebGL scenes and the static export that Codex produced.

Codex helped with automated functionality testing, sample content and technical documentation.

The [GitHub history](https://github.com/Janhri03/veld-studio/commits/main/) includes a consolidated sync of 12 local commits. Those changes appear together on GitHub, so the individual steps are missing from the remote history.

## Technologies used

| Technology | Purpose |
|---|---|
| Figma | Wireframing and interactive prototyping |
| WordPress | Content management system |
| PHP | Custom theme development |
| HTML5 | Website structure |
| CSS3 | Styling, responsiveness and transitions |
| JavaScript | Interactive functionality |
| WebGL | Interactive 3D environments |
| Git and GitHub | Version control |
| Vercel | Static website deployment |
| OpenAI Codex | AI-assisted development and refinement |

## Why WordPress?

I chose WordPress because it allows the studio to manage its own content without requiring technical knowledge.

The custom theme allows editors to

- Add and manage architectural projects.
- Upload featured images.
- Assign project disciplines.
- Update project locations and completion years.
- Manage service descriptions.
- Change the order of displayed projects.
- Update contact information.

The theme uses native WordPress functionality without requiring additional plugins.

The [Vercel demonstration](https://veld-studio.vercel.app/) serves a static export of the website. The WordPress version can be run locally to explore its content management functionality.

## Main features

- Fully responsive layout.
- Interactive hero carousel.
- Adaptive sticky navigation.
- Project filtering by discipline.
- Individual project pages.
- Interactive 3D architectural models.
- Virtual architectural tours.
- Scroll-based transitions.
- Expandable service descriptions.
- Keyboard navigation for virtual tours.
- Custom WordPress project management.

## Running the project locally

### Requirements

- Node.js 24
- npm

Clone the repository and enter the project folder.

```bash
git clone https://github.com/Janhri03/veld-studio.git
cd veld-studio
```

Start the WordPress environment with the following command.

```bash
npx --yes @wp-playground/cli@3.1.71 server --wp=7.2 --php=8.3 --mount="$PWD/theme/veld:/wordpress/wp-content/themes/veld" --blueprint=blueprint.json
```

Open [the local website](http://127.0.0.1:9400).

Alternatively, copy `theme/veld` into `wp-content/themes` and activate Veld Studio through the WordPress dashboard.

## Managing content

### Projects

Publish a project with a title, description, featured image and discipline.

Use the Project Details panel to enter the location and completion year.

The first published project replaces the four demonstration projects. Lower order values appear first, with newer posts taking priority when values are equal.

The first three entries appear in the homepage carousel.

### Services

Navigate to **Appearance → Customize → Studio Services**.

### Website information

Navigate to **Appearance → Customize → Site Identity**.

The default contact email is a placeholder for demonstration purposes.

## Exploring the interactive tours

Each demonstration project includes an interactive 3D environment on WebGL-compatible devices.

| Control | Action |
|---|---|
| Mouse drag | Look around |
| Arrow keys | Change viewing direction |
| W | Move forward |
| S | Move backwards |
| Home | Reset camera |

The 3D environments are interpretations of the architectural photographs and project descriptions. Areas outside the original photographs are illustrative.

## Technical decisions and limitations

PHP renders all projects and detail links, allowing the main content to remain accessible without JavaScript.

JavaScript enhances the experience through filtering, carousel controls and interactive functionality.

The current project grid loads all projects simultaneously, which is suitable for a small architecture studio. A larger portfolio would benefit from server-side filtering and pagination.

The custom project type is included within the theme for demonstration purposes. For a production website, it could be moved into a dedicated plugin to maintain content management functionality when changing themes.

## Automated testing

Automated tests were implemented to check

- Responsive layouts across different screen sizes.
- Homepage carousel functionality.
- Project filtering.
- Navigation between projects.
- Switching between Photo, Model and Tour modes.
- WordPress project publishing.
- JavaScript errors.

Install Python Playwright and its Chromium browser, then run

```bash
python tests/demo.py
```

For the publication test, start a fresh disposable instance using `--blueprint=tests/published.json` and run

```bash
python tests/published.py
```

## Image credits

All photography sources and credits are documented in [IMAGES.md](https://github.com/Janhri03/veld-studio/blob/main/IMAGES.md).

## Author

**Zhan Hristov**  
ICT & Media Design  
Fontys University of Applied Sciences

[Portfolio](https://portfolio-zhan-sage.vercel.app/) · [LinkedIn](https://www.linkedin.com/in/zhan-hristov-4282b42b1/) · [GitHub](https://github.com/Janhri03)
