// ==UserScript==
// @name         Etymonline Dark Mode
// @namespace    SkyColtNinja/userscripts
// @version      1.0.9
// @updateURL    https://raw.githubusercontent.com/jinks908/tm-scripts/main/Etymonline.user.js
// @downloadURL  https://raw.githubusercontent.com/jinks908/tm-scripts/main/Etymonline.user.js
// @resource     customCSS https://raw.githubusercontent.com/jinks908/tm-scripts/main/Etymonline_Styles.css?v=1.0.9
// @description  A minimal dark theme for Etymonline
// @author       SkyColtNinja
// @match        https://*.etymonline.com/*
// @icon         data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==
// @grant        GM_getResourceText
// @grant        GM_addStyle
// ==/UserScript==

(function() {
    'use strict';

    GM_addStyle(GM_getResourceText('customCSS'));
    GM_addStyle(`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300..700;1,300..700&display=swap');
    `)

})();
