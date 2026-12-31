/* Shared top bar for tool pages: home link plus every tool, grouped the same
   way as the homepage signs. Add a tool here and it appears on every page. */
(function () {
	var GROUPS = [
		{
			name: 'Johor Bahru trips',
			color: '#0e6a4c',
			tools: [
				{ href: 'fuel-calculator.html', label: 'Fuel top-up' },
				{ href: 'ev-charging.html', label: 'EV charging' },
				{ href: 'jb-cinema.html', label: 'Cinema' }
			]
		},
		{
			name: 'Practice and routine',
			color: '#1c4d8c',
			tools: [
				{ href: 'verb-drill.html', label: 'Verb drill' },
				{ href: 'workout-whatsapp.html', label: 'Workout message' }
			]
		}
	];

	var here = location.pathname.split('/').pop() || 'index.html';
	var current = null;

	function el(tag, attrs, children) {
		var node = document.createElement(tag);
		Object.keys(attrs || {}).forEach(function (key) {
			if (key === 'text') node.textContent = attrs[key];
			else node.setAttribute(key, attrs[key]);
		});
		(children || []).forEach(function (child) { node.appendChild(child); });
		return node;
	}

	var groups = GROUPS.map(function (group) {
		var items = group.tools.map(function (tool) {
			var link = el('a', { href: tool.href, text: tool.label });
			if (tool.href === here) {
				link.setAttribute('aria-current', 'page');
				current = tool;
			}
			return el('li', {}, [link]);
		});
		return el('li', { 'class': 'site-group', style: '--g:' + group.color }, [
			el('span', { 'class': 'site-group-name', text: group.name }),
			el('ul', {}, items)
		]);
	});

	var nav = el('nav', { id: 'site-tools', 'aria-label': 'Tools' }, [el('ul', {}, groups)]);
	var toggle = el('button', { type: 'button', 'class': 'site-toggle', 'aria-expanded': 'false', 'aria-controls': 'site-tools' });
	toggle.appendChild(el('span', { text: current ? current.label : 'Tools' }));
	toggle.insertAdjacentHTML('beforeend', '<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M7 9.5h10L12 15z"/></svg>');

	var home = el('a', { 'class': 'site-home', href: 'index.html' });
	home.insertAdjacentHTML('beforeend', '<img src="images/avatar.png" alt="" width="26" height="26" />');
	home.appendChild(el('span', { text: 'Poh Peng' }));

	var bar = el('header', { 'class': 'site-bar' }, [
		el('div', { 'class': 'site-bar-inner' }, [home, toggle, nav])
	]);
	document.body.insertBefore(bar, document.body.firstChild);

	// Theme button: dark by default, remembers light (same key as the homepage).
	var themeButton = el('button', { type: 'button', 'class': 'site-theme' });
	var SUN = '<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18"><circle cx="12" cy="12" r="4.5" fill="currentColor"/><path stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/></svg>';
	var MOON = '<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';
	function renderTheme() {
		var light = document.documentElement.getAttribute('data-theme') === 'light';
		themeButton.innerHTML = light ? MOON : SUN;
		themeButton.setAttribute('aria-label', light ? 'Use dark theme' : 'Use light theme');
	}
	themeButton.addEventListener('click', function () {
		var next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
		document.documentElement.setAttribute('data-theme', next);
		try { next === 'light' ? localStorage.setItem('site-theme', 'light') : localStorage.removeItem('site-theme'); } catch (e) { }
		renderTheme();
	});
	renderTheme();
	bar.firstChild.appendChild(themeButton);

	function setOpen(open) {
		toggle.setAttribute('aria-expanded', String(open));
		bar.classList.toggle('is-open', open);
	}
	toggle.addEventListener('click', function () {
		setOpen(toggle.getAttribute('aria-expanded') !== 'true');
	});
	document.addEventListener('keydown', function (event) {
		if (event.key === 'Escape' && bar.classList.contains('is-open')) {
			setOpen(false);
			toggle.focus();
		}
	});
	document.addEventListener('click', function (event) {
		if (!bar.contains(event.target)) setOpen(false);
	});
})();
