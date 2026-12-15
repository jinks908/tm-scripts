// ==UserScript==
// @name         Etymonline Dark Mode
// @namespace    SkyColtNinja/userscripts
// @version      1.0.2
// @updateURL    https://raw.githubusercontent.com/jinks908/tm-scripts/main/Etymonline.user.js
// @downloadURL  https://raw.githubusercontent.com/jinks908/tm-scripts/main/Etymonline.user.js
// @description  A minimal dark theme for Etymonline
// @author       SkyColtNinja
// @match        https://*.etymonline.com/*
// @icon         data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==
// @grant        GM_xmlhttpRequest
// @grant        GM_addStyle
// @connect      localhost
// ==/UserScript==

(function() {
    'use strict';

    GM_xmlhttpRequest({
        url: 'http://localhost:8000/Etymonline_Styles.css',
        onload: r => GM_addStyle(r.responseText)
    });

})();
