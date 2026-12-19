/* Applies the saved light/dark choice before the page draws (loaded in <head>, not deferred). Kept in this browser only. */
try { var t = localStorage.getItem('theme'); if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-theme', t); } catch (e) {}
/* iPhone/iPad: show the 'not on iPhone yet' note instead of pushing the Play badge. Checked on this device only. */
try { var u = navigator.userAgent; if (/iPhone|iPad|iPod/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1)) document.documentElement.classList.add('ios'); } catch (e) {}
