// On phones, Instagram and TikTok profile links open the app instead of a web page.
(function () {
  var ua = navigator.userAgent;
  if (!/iPhone|iPad|iPod|Android/.test(ua)) return;
  var android = /Android/.test(ua);
  var inside = /Instagram|FBAN|FBAV|TikTok|musical_ly|Bytedance/i.test(ua); // small browsers inside other apps, which ignore normal app links
  var TIKTOK_ID = '6753393724922168325'; // @dr.johnyoo
  function app(url) {
    var m = url.match(/^https:\/\/www\.instagram\.com\/([\w.]+)\/?$/);
    if (m) return 'instagram://user?username=' + m[1];
    if (/^https:\/\/www\.tiktok\.com\/@dr\.johnyoo\/?$/.test(url)) return android
      ? 'intent://www.tiktok.com/@dr.johnyoo#Intent;scheme=https;package=com.zhiliaoapp.musically;S.browser_fallback_url=' + encodeURIComponent(url) + ';end'
      : 'snssdk1233://user/profile/' + TIKTOK_ID;
  }
  document.querySelectorAll('a[href^="https://www.instagram.com/"],a[href^="https://www.tiktok.com/"]').forEach(function (a) {
    a.removeAttribute('target'); // a new tab would stop the phone from handing the link to the app
    var link = app(a.href);
    if (!inside || !link) return;
    a.addEventListener('click', function (e) {
      e.preventDefault();
      // If the app is not there, show the web page after a moment.
      var t = setTimeout(function () { if (!document.hidden) location.href = a.href; }, 1500);
      function stop() { clearTimeout(t); }
      addEventListener('pagehide', stop, { once: true });
      document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); }, { once: true });
      location.href = link;
    });
  });
})();
