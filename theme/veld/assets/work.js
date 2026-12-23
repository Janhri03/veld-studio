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
        const hero = controls.closest('.hero');
        hero.addEventListener('keydown', event => {
            if (event.altKey || event.ctrlKey || event.metaKey) return;
            if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
            event.preventDefault();
            const onSlide = event.target.closest('.slide');
            show(current + (event.key === 'ArrowRight' ? 1 : -1));
            if (onSlide) slides[current].focus({ preventScroll: true });
        });
        show(0);
    }

    const filters = document.querySelector('.filters');
    if (!filters || filters.children.length < 2) return;

    filters.hidden = false;
    const cards = [...document.querySelectorAll('.card')];
    const count = document.querySelector('#work sup');
    count.setAttribute('aria-live', 'polite');
    function select(button) {
        const type = button.dataset.type;
        for (const option of filters.children) {
            option.setAttribute('aria-pressed', String(option === button));
        }
        let visible = 0;
        for (const card of cards) {
            card.hidden = !!type && !JSON.parse(card.dataset.types).includes(type);
            const link = new URL(card.href);
            if (type) link.searchParams.set('collection', type);
            else link.searchParams.delete('collection');
            card.href = link.href;
            if (!card.hidden) visible++;
        }
        count.textContent = '(' + visible + ')';
    }
    function restore() {
        const type = new URL(location.href).searchParams.get('collection');
        select([...filters.children].find(option => option.dataset.type === type) || filters.firstElementChild);
    }
    restore();
    window.addEventListener('popstate', restore);
    filters.addEventListener('click', event => {
        const button = event.target.closest('button');
        if (!button) return;
        const url = new URL(location.href);
        if (button.dataset.type) url.searchParams.set('collection', button.dataset.type);
        else url.searchParams.delete('collection');
        url.hash = 'work';
        history.replaceState(history.state, '', url);
        select(button);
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
