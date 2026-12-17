// Point the download buttons at the newest disk image listed in the update feed.
// Each release updates the feed, so there is no version to edit here.
// If this fails, the buttons keep their link to the latest release on GitHub.
(function () {
  var NS = 'http://www.andymatuschak.org/xml-namespaces/sparkle';
  var links = document.querySelectorAll('a[data-download]');

  fetch('updates/appcast.xml', { cache: 'no-cache' })
    .then(function (res) {
      if (!res.ok) throw new Error('feed ' + res.status);
      return res.text();
    })
    .then(function (text) {
      var feed = new DOMParser().parseFromString(text, 'application/xml');
      var newest = null;
      var build = -1;

      Array.prototype.forEach.call(feed.getElementsByTagName('item'), function (item) {
        var number = item.getElementsByTagNameNS(NS, 'version')[0];
        var file = item.getElementsByTagName('enclosure')[0];
        if (!number || !file || Number(number.textContent) <= build) return;
        build = Number(number.textContent);
        newest = file.getAttribute('url');
      });

      if (!newest || newest.indexOf('https://github.com/manlybeachlabs/colima-desk/releases/download/') !== 0) return;
      // The release tag (…/releases/download/<tag>/<file>) goes with the Umami download event.
      var tag = newest.split('/')[7];
      Array.prototype.forEach.call(links, function (link) {
        link.href = newest;
        if (tag) link.setAttribute('data-umami-event-version', tag);
      });
    })
    .catch(function () {});
})();
