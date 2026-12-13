/* Before go-live only: the new styles and site script live in an unpublished Customizer draft, which
 * Beaver Builder doesn't load. This page-level script borrows them from the draft so the private
 * draft pages look right while being edited. Does nothing once the styles are on the page. */
(function () {
	if (document.getElementById('riverton-css')) return;
	fetch('/league-lists/?customize_changeset_uuid=5d28be2f-77db-4333-a34a-6511d1443198', { credentials: 'same-origin' })
		.then(function (r) { return r.text(); })
		.then(function (t) {
			if (document.getElementById('riverton-css')) return;
			var d = new DOMParser().parseFromString(t, 'text/html');
			var css = d.getElementById('riverton-css');
			if (!css) return;
			var s = document.createElement('style');
			s.id = 'riverton-css';
			s.textContent = css.textContent;
			document.head.appendChild(s);
			[].slice.call(d.querySelectorAll('script:not([src])')).forEach(function (old) {
				var x = old.textContent;
				if (x.indexOf("d.classList.add('rb-chrome')") < 0 && x.indexOf('/* Riverton Baseball site script') !== 0) return;
				var n = document.createElement('script');
				n.textContent = x;
				document.body.appendChild(n);
			});
		})
		.catch(function () {});
})();
