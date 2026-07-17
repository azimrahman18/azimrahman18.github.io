import { useEffect, useRef } from 'react';
export function useReveal() {
    const ref = useRef(null);
    useEffect(() => {
        const el = ref.current;
        if (!el)
            return;
        const targets = el.querySelectorAll('.reveal, .skill-fill, [data-count]');
        if (!targets.length)
            return;
        const io = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting)
                    return;
                const target = entry.target;
                target.classList.add('visible');
                if (target.classList.contains('skill-fill')) {
                    target.classList.add('animated');
                }
                if (target.hasAttribute('data-count') && !target.dataset.counted) {
                    target.dataset.counted = '1';
                    animateCount(target);
                }
                io.unobserve(target);
            });
        }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
        targets.forEach((t) => io.observe(t));
        return () => io.disconnect();
    }, []);
    return ref;
}
function animateCount(el) {
    const end = Number(el.dataset.count || 0);
    const suffix = el.dataset.suffix || '';
    const duration = 1400;
    const start = performance.now();
    const tick = (now) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = `${Math.round(end * eased)}${suffix}`;
        if (t < 1)
            requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
}
