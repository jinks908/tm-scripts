// ==UserScript==
// @name         Etymonline Dark Mode
// @namespace    SkyColtNinja/userscripts
// @version      1.0.0
// @updateURL    https://raw.githubusercontent.com/jinks908/tm-scripts/main/Etymonline.user.js
// @downloadURL  https://raw.githubusercontent.com/jinks908/tm-scripts/main/Etymonline.user.js
// @resource     customCSS file:///Users/jinks908/code/repos/tm-scripts/Etymonline_Styles.css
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

})();
