// ==UserScript==
// @name         Elsewhere Geography Quiz
// @namespace    SkyColtNinja/userscripts
// @version      1.1.3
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
    * The app renders react-map-gl's <Map ref={c} .../>.
    * MapRef.getMap() returns the raw mapboxgl.Map instance.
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

    // Keyed by e.code (physical key) since we are in the input field which
    // on macOS would otherwise have 'Opt+=' actually type '≠'
    const bindings = {
        'Equal':        m => m.zoomIn(),
        'Minus':        m => m.zoomOut(),
        'ArrowUp':      m => m.panBy([0, -PAN]),
        'ArrowDown':    m => m.panBy([0, PAN]),
        'ArrowLeft':    m => m.panBy([-PAN, 0]),
        'ArrowRight':   m => m.panBy([PAN, 0]),
    };

    function showMode() {
        // Remove existing float
        const existing = document.getElementById('mode-float');
        if (existing) existing.remove();

        // Create new indicator
        const float = document.createElement('div');
        float.id = 'mode-float';

        // Set mode color
        let bgColor;
        if (randomMode) {
            float.textContent = 'Random Mode: Enabled'
            bgColor = '#89ff7c';
        } else {
            float.textContent = 'Random Mode: Disabled';
            bgColor = '#ff668c';
        }

        // Style the float
        float.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${bgColor};
            color: #000000;
            padding: 8px 12px;
            border-radius: 4px;
            font-family: "Poppins", sans-serif !important;
            font-weight: 600;
            font-size: 16px;
            z-index: 10000;
            transition: opacity 0.3s;
        `;

        document.body.appendChild(float);

        // Auto-hide float after 2 seconds
        setTimeout(() => {
            if (float) float.style.opacity = '0';
            setTimeout(() => {
                if (float && float.parentNode) {
                    float.parentNode.removeChild(float);
                }
            }, 300);
        }, 2000);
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
        map.setZoom(2.5);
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
            showMode();
        }

        // Since `Enter` already submits answer by default, we can just tack on our function
        // i.e., we don't want `preventDefault()`
        if (e.code === 'Enter') {
            if (!randomMode) return;
            randomCountry();
        }
    });

})();
