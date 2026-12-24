// Shared by every page. The download buttons and version lines come from two small files:
// appcast.json (Mac) and appcast-windows.json (Windows), the same files the apps read for
// updates. Until a Windows release is published the second file names no download, and the
// site shows Windows as "in final testing" by itself; nothing else needs editing on release day.
(function () {
  var base = document.currentScript.src.replace(/site\.js.*$/, "");
  var agent = navigator.userAgent || "";
  var phone = /Android|iPhone|iPad|iPod/i.test(agent) || (/Macintosh/.test(agent) && navigator.maxTouchPoints > 1);
  var windows = !phone && /Windows/i.test(agent);
  // Add ?as=windows or ?as=mac to any page address to see it as the other kind of computer does.
  var forced = /[?&]as=(windows|mac)\b/.exec(location.search);
  if (forced) { phone = false; windows = forced[1] === "windows"; }
  var read = function (name) {
    return fetch(base + name, { cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (feed) { return feed && feed.download ? feed : null; })
      .catch(function () { return null; });
  };
  var feeds = Promise.all([read("appcast.json"), read("appcast-windows.json")])
    .then(function (both) { return { mac: both[0], windows: both[1] }; });

  window.Sidenote = { feeds: feeds, onWindows: windows, onPhone: phone };

  feeds.then(function (found) {
    // The small button in the top bar: the visitor's own computer.
    var mine = windows ? "windows" : "mac";
    document.querySelectorAll("[data-download]").forEach(function (button) {
      button.classList.remove("off");
      button.textContent = found[mine] ? "Download for " + (windows ? "Windows" : "Mac") : "Get Sidenote";
    });
    // The pairs of buttons, one per computer. The visitor's own is the bright one.
    document.querySelectorAll("[data-os]").forEach(function (button) {
      var os = button.getAttribute("data-os"), name = os === "windows" ? "Windows" : "Mac";
      button.textContent = found[os] ? "Download for " + name : "Sidenote for " + name;
      if (!button.hasAttribute("data-plain")) button.classList.toggle("ghost", os !== mine);
      else button.classList.toggle("ghost", !found[os]);
    });
    document.querySelectorAll("[data-state]").forEach(function (tag) {
      var ready = !!found[tag.getAttribute("data-state")];
      tag.textContent = ready ? "Available now" : "In final testing";
      tag.classList.toggle("ok", ready);
    });
    var mac = found.mac ? "Mac " + found.mac.version + " · macOS 14.4 or later" : "Mac · in final testing";
    var win = found.windows ? "Windows " + found.windows.version + " · Windows 10 and 11" : "Windows 10 and 11 · in final testing";
    document.querySelectorAll("[data-version]").forEach(function (line) { line.textContent = mac + "  ·  " + win; });
  });

  // Only one video plays at a time.
  document.querySelectorAll("video").forEach(function (video) {
    video.addEventListener("play", function () {
      document.querySelectorAll("video").forEach(function (other) { if (other !== video) other.pause(); });
    });
  });
})();
