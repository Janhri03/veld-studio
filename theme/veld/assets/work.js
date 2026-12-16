(() => {
    const slides = [...document.querySelectorAll('.slide')];
    const header = document.querySelector('.mast');
    if (header && slides.length) {
        header.classList.add('over-hero');
        // Browser zoom can leave a fractional pixel after scrolling back to the top.
        const syncHeader = () => header.classList.toggle('scrolled', window.scrollY > 1);
        syncHeader();
        window.addEventListener('scroll', syncHeader, { passive: true });
        window.addEventListener('pageshow', syncHeader);
    }
    const controls = document.querySelector('.controls');
    if (slides.length > 1) {
        let current = 0;
        function show(index) {
            current = (index + slides.length) % slides.length;
            slides.forEach((slide, i) => { slide.hidden = i !== current; });
            controls.querySelector('.counter').textContent =
                (current + 1) + ' / ' + slides.length;
        }

        controls.hidden = false;
        const [prev, next] = controls.querySelectorAll('button');
        prev.onclick = () => show(current - 1);
        next.onclick = () => show(current + 1);
        show(0);
    }

    const filters = document.querySelector('.filters');
    if (!filters || filters.children.length < 2) return;

    filters.hidden = false;
    const cards = [...document.querySelectorAll('.card')];
    const count = document.querySelector('#work sup');
    count.setAttribute('aria-live', 'polite');
    filters.addEventListener('click', event => {
        const button = event.target.closest('button');
        if (!button) return;
        const type = button.dataset.type;
        for (const option of filters.children) {
            option.setAttribute('aria-pressed', String(option === button));
        }
        let visible = 0;
        for (const card of cards) {
            card.hidden = !!type && !JSON.parse(card.dataset.types).includes(type);
            if (!card.hidden) visible++;
        }
        count.textContent = '(' + visible + ')';
    });
})();

(() => {
    const menu = document.querySelector('.menu-toggle');
    const nav = document.getElementById('primary');
    if (!menu || !nav) return;
    const compact = matchMedia('(max-width: 760px)');
    function setMenu(open) {
        menu.hidden = !compact.matches;
        menu.setAttribute('aria-expanded', String(open));
        menu.textContent = open ? 'Close' : 'Menu';
        nav.hidden = compact.matches && !open;
    }
    menu.onclick = () => setMenu(nav.hidden);
    nav.addEventListener('click', () => setMenu(false));
    compact.addEventListener('change', () => setMenu(false));
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && compact.matches && !nav.hidden) {
            setMenu(false);
            menu.focus();
        }
    });
    document.addEventListener('click', event => {
        if (!event.target.closest('.mast')) setMenu(false);
    });
    setMenu(false);
})();
