/*
 * Movimiento al entrar en pantalla. Ver docs/design-system.md §7.
 *
 * Se carga en el <head> sin defer: marca <html class="motion"> antes del primer
 * pintado, para que el CSS pueda dejar en su estado inicial los elementos con
 * [data-reveal]. Cuando uno entra en pantalla recibe .is-visible (una sola vez)
 * y su animación corre.
 *
 * Si el script no carga, el navegador no tiene IntersectionObserver o el usuario
 * pidió menos movimiento, la clase no se agrega y todo se ve en su estado final.
 */
(function () {
    'use strict';

    if (!('IntersectionObserver' in window)) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    document.documentElement.classList.add('motion');

    function init() {
        var obs = new IntersectionObserver(function (entradas) {
            entradas.forEach(function (e) {
                if (e.isIntersecting) {
                    e.target.classList.add('is-visible');
                    obs.unobserve(e.target);
                }
            });
        // Se marca en cuanto asoma (con un margen inferior), no al 40 % visible: una
        // sección más alta que 2,5 pantallas nunca llegaría a ese 40 % y quedaría oculta.
        }, { rootMargin: '0px 0px -12% 0px' });

        document.querySelectorAll('[data-reveal]').forEach(function (el) {
            obs.observe(el);
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
