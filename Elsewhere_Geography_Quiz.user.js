// ==UserScript==
// @name         Elsewhere Geography Quiz
// @namespace    SkyColtNinja/userscripts
// @version      1.1.1
// @updateURL    https://raw.githubusercontent.com/jinks908/tm-scripts/main/Elsewhere_Geography_Quiz.user.js
// @downloadURL  https://raw.githubusercontent.com/jinks908/tm-scripts/main/Elsewhere_Geography_Quiz.user.js
// @description  Custom keybindings for the Elsewhere Geography Quiz
// @author       SkyColtNinja
// @match        https://challenge.elsewhere.to/*
// @icon         data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    /**
    * The app renders react-map-gl's <Map ref={c} .../>. That ref is never exposed
    * globally, but React 18 stores the fiber on the container DOM node. The
    * .mapboxgl-map div is react-map-gl's own container <div>; walking up its
    * fiber reaches the forwardRef <Map> fiber, whose `.ref.current` is the
    * MapRef. MapRef.getMap() returns the raw mapboxgl.Map instance.
    */
    function getMap() {
        const el = document.querySelector('.mapboxgl-map');
        if (!el) return null;
        const key = Object.keys(el).find(k => k.startsWith('__reactFiber$'));
        let fiber = key && el[key];
        while (fiber) {
            const cur = fiber.ref && fiber.ref.current;
            if (cur && typeof cur.getMap === 'function') return cur.getMap();
            fiber = fiber.return;
        }
        return null;
    };

    // Handy for poking around in the console: `elsewhereMap()`
    // (with @grant none this lands on the page's window)
    window.elsewhereMap = getMap;

    // Pixels per keypress
    const PAN = 150;

    // Keyed by e.code (physical key), because on macOS "Option + =" gives e.key "≠".
    const bindings = {
        'Equal':        m => m.zoomIn(),
        'Minus':        m => m.zoomOut(),
        'ArrowUp':      m => m.panBy([0, -PAN]),
        'ArrowDown':    m => m.panBy([0, PAN]),
        'ArrowLeft':    m => m.panBy([-PAN, 0]),
        'ArrowRight':   m => m.panBy([PAN, 0]),
    };

    // Enable random mode by default
    let randomMode = true;

    // Jump to random country
    function randomCountry() {
        const randomButton = document.querySelector('main .app-card button[title="Jump to a random unguessed country"]');
        if (!randomButton) return;
        randomButton.click();

        const map = getMap();
        if (!map) return;
        // Set custom zoom level since the default behavior is too zoomed in
        map.setZoom(3);
    };

    document.addEventListener('keydown', e => {
        // The guess box is a text input and has focus most of the time, so
        // require Alt to avoid stealing normal typing / caret movement.
        if (!e.altKey || e.ctrlKey || e.metaKey) return;
        // Store action keypress
        const action = bindings[e.code];
        if (!action) return;
        const map = getMap();
        if (!map) return;
        e.preventDefault();
        e.stopPropagation();
        // Pass map element into action binding
        action(map);
    }, true);

    document.addEventListener('keydown', function(e) {
        // Toggle random country mode
        if (e.ctrlKey && e.shiftKey && e.code === 'KeyG') {
            randomMode = !randomMode;
        }

        // Since `Enter` already submits answer by default, we can just tack on our function
        // i.e., we don't want `preventDefault()`
        if (e.code === 'Enter') {
            if (!randomMode) return;
            randomCountry();
        }
    });

})();
