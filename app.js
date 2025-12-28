(function () {
    const nav = document.querySelector('.navbar');
    function updateNavbarVar() {
        if (!nav) return;
        document.documentElement.style.setProperty('--navbar-height', nav.offsetHeight + 'px');
    }
    // Update initially and on resize
    window.addEventListener('load', updateNavbarVar);
    window.addEventListener('resize', updateNavbarVar);
    // Update when Bootstrap collapsible menu opens/closes
    document.addEventListener('DOMContentLoaded', function () {
        const bsCollapse = document.getElementById('navbarNav');
        if (bsCollapse) {
            bsCollapse.addEventListener('shown.bs.collapse', updateNavbarVar);
            bsCollapse.addEventListener('hidden.bs.collapse', updateNavbarVar);
        }
        // also set once DOM is ready
        updateNavbarVar();
    });
})();



document.querySelectorAll('.back-to-top').forEach(btn => btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}));

// collapse navbar on nav-link click (mobile)
document.querySelectorAll('.navbar-collapse .nav-link').forEach(link => {
    link.addEventListener('click', () => {
        const collapse = document.querySelector('.navbar-collapse');
        const bsCollapse = bootstrap.Collapse.getInstance(collapse);
        if (bsCollapse && window.getComputedStyle(document.querySelector('.navbar-toggler')).display !== 'none') {
            bsCollapse.hide();
        }
    });
});


// Scroll reveal (IntersectionObserver)
(function () {
    function initReveals() {
        const reveals = document.querySelectorAll('.reveal');
        if (!reveals.length || typeof IntersectionObserver === 'undefined') return;
        const io = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    // if element has a data-reveal-delay attribute, use it
                    if (el.dataset.revealDelay) el.style.transitionDelay = el.dataset.revealDelay + 'ms';
                    el.classList.add('reveal--visible');
                    obs.unobserve(el);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -10% 0px' });

        reveals.forEach((el, idx) => {
            // if sample-card and no explicit delay, set a small stagger
            if (el.classList.contains('sample-card') && !el.dataset.revealDelay) {
                el.dataset.revealDelay = idx * 120;
            }
            io.observe(el);
        });
    }
    // run after DOM ready
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initReveals);
    else initReveals();
})();


// Lazy-load modal images on first open
(function(){
    const loadedModals = new WeakSet();
    document.querySelectorAll('.project-modal').forEach(modalEl => {
        modalEl.addEventListener('show.bs.modal', function (e) {
            if(loadedModals.has(modalEl)) return;
            const img = modalEl.querySelector('img.lazy-img');
            if(img && img.dataset && img.dataset.src){
                img.addEventListener('load', () => img.classList.add('loaded'), { once: true });
                img.src = img.dataset.src;
            }
            loadedModals.add(modalEl);
        });
    });
})();

// Header shape parallax (light, respects reduced motion)
(function(){
    const header = document.querySelector('header .header-style');
    if(!header) return;
    const prefersReduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(prefersReduce) return;
    const sphere = header.querySelector('.shape.sphere');
    const cube = header.querySelector('.shape.cube');
    const ring = header.querySelector('.shape.ring');
    const accent = header.querySelector('.accent-shape');
    let latestScroll = 0; let ticking = false;
    function onScroll(){ latestScroll = window.scrollY; if(!ticking){ window.requestAnimationFrame(update); ticking = true; } }
    function update(){
        ticking = false;
        const rect = header.getBoundingClientRect();
        const offset = Math.max(0, -rect.top); // how far header scrolled up out of view
        // small parallax offsets (positive moves up)
        if(sphere) sphere.style.transform = `translateY(${offset * 0.06}px)`;
        if(cube) cube.style.transform = `translateY(${offset * 0.04}px) rotate(8deg)`;
        if(ring) ring.style.transform = `translateY(${offset * 0.02}px) rotate(${offset * 0.02}deg)`;
        if(accent) accent.style.transform = `translateY(${offset * 0.08}px) rotate(16deg)`;
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    // initial update
    update();
})();