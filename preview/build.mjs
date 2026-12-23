import { mkdir, readFile, writeFile, copyFile } from 'node:fs/promises';

// Static export of the four example projects. Reuse the WordPress assets.
const pages = JSON.parse(await readFile('preview/pages.json', 'utf8'));
await mkdir('dist', { recursive: true });
await copyFile('preview/index.html', 'dist/index.html');
await copyFile('theme/veld/style.css', 'dist/style.css');
for (const name of ['work.js', 'models.js', 'tour.js', 'courtyard.webp', 'line.webp', 'still.webp', 'dune.webp']) {
    await copyFile('theme/veld/assets/' + name, 'dist/' + name);
}
const render = (pages) => {
    const query = new URLSearchParams(location.search);
    const slug = query.get('visit');
    if (!Object.hasOwn(pages, slug)) return;
    document.body.innerHTML = pages[slug + (query.get('collection') || '')] || pages[slug];
    document.title = document.querySelector('h1').textContent + ' | Veld Studio';
    document.addEventListener('DOMContentLoaded', () => {
        if (!document.querySelector('.study.model')) return;
        const script = document.createElement('script');
        script.src = 'tour.js';
        document.body.append(script);
    });
};
await writeFile('dist/projects.js', '(' + render.toString() + ')(' + JSON.stringify(pages) + ');\n');
