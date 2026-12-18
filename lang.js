// Sprachwahl DE/EN: gespeicherte Wahl, sonst Browsersprache.
// Wird synchron im <head> geladen, damit nichts in der falschen Sprache aufblitzt.
(function () {
    var root = document.documentElement;
    var lang;
    try { lang = localStorage.getItem('lang'); } catch (e) {}
    if (lang !== 'de' && lang !== 'en') {
        lang = (navigator.language || 'de').toLowerCase().indexOf('de') === 0 ? 'de' : 'en';
    }
    root.lang = lang;

    document.addEventListener('DOMContentLoaded', function () {
        var buttons = document.querySelectorAll('[data-lang]');
        function apply(l) {
            root.lang = l;
            buttons.forEach(function (b) {
                b.setAttribute('aria-pressed', String(b.dataset.lang === l));
            });
        }
        buttons.forEach(function (b) {
            b.addEventListener('click', function () {
                apply(b.dataset.lang);
                try { localStorage.setItem('lang', b.dataset.lang); } catch (e) {}
            });
        });
        apply(root.lang);
    });
})();
