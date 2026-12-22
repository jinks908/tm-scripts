// ==UserScript==
// @name         Etymonline Dark Mode
// @namespace    SkyColtNinja/userscripts
// @version      1.3.3
// @updateURL    https://raw.githubusercontent.com/jinks908/tm-scripts/main/Etymonline.user.js
// @downloadURL  https://raw.githubusercontent.com/jinks908/tm-scripts/main/Etymonline.user.js
// @resource     customCSS https://raw.githubusercontent.com/jinks908/tm-scripts/main/Etymonline_Styles.css?v=1.3.3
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
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300..700;1,300..700&family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap');
    `)

    // Renmove default hover effect on navbar links
    const navbarLinks = document.querySelectorAll('#navbarCollapse ul li a.group-hover\\:opacity-70');
    navbarLinks.forEach(link => {
        link.classList.remove('group-hover:opacity-70');
    });

})();
