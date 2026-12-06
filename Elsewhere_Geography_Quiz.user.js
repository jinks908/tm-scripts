// ==UserScript==
// @name         Elsewhere Geography Quiz
// @namespace    SkyColtNinja/userscripts
// @version      1.0.0
// @updateURL    https://raw.githubusercontent.com/jinks908/tm-scripts/main/Elsewhere_Geography_Quiz.user.js
// @downloadURL  https://raw.githubusercontent.com/jinks908/tm-scripts/main/Elsewhere_Geography_Quiz.user.js
// @description  Custom keybindings for the Elsewhere Geography Quiz
// @author       SkyColtNinja
// @match        https://challenge.elsewhere.to/*
// @icon         data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==
// @grant        GM_addStyle
// ==/UserScript==

(function() {
    'use strict';

    function resetView() {
        const resetButton = document.querySelector('main .app-card button[title="Reset view"]');
        const randomButton = document.querySelector('main .app-card button[title="Jump to a random unguessed country"]');

        if (randomButton) {
            resetButton.click();
        }
        setTimeout(() => {
            if (resetButton) {
                resetButton.click();
            }
        }, 500);
    };

    // Keybindings
    document.addEventListener('keydown', function(e) {
        if (e.key.toLowerCase() === 'n') {
            e.preventDefault();
            e.stopPropagation();
            resetView();
        };
    });

})();
