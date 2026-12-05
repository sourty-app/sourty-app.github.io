/* Applies the saved light/dark choice before the page draws (loaded in <head>, not deferred). Kept in this browser only. */
try { var t = localStorage.getItem('theme'); if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-theme', t); } catch (e) {}
