/*--------------------------------------------------------------
Vanilla jQuery(document).ready
--------------------------------------------------------------*/
function ready(fn) {
	if (document.readyState != 'loading'){
		fn();
	} else {
		document.addEventListener('DOMContentLoaded', fn);
	}
}

/*--------------------------------------------------------------
Load script
based on https://stackoverflow.com/a/55451823
--------------------------------------------------------------*/
function load_script(url) {
	return new Promise(function(resolve, reject) {
		let script = document.createElement("script");
		script.onerror = reject;
		script.onload = resolve;
		if (document.currentScript) {
			document.currentScript.parentNode.insertBefore(script, document.currentScript);
		}
		else {
			document.head.appendChild(script)
		}
		script.src = url;
	});
}


/* the site may live in a folder, so find other scripts next to this one */
const onion_base = new URL('.', document.currentScript.src).href;


/*==============================================================
When DOM is ready */
window.ready(function() {

/*--------------------------------------------------------------
Load and initialize simplelightbox — only on pages that actually
contain image links (avoids shipping ~50 kB of JS/CSS everywhere).
via https://simplelightbox.com/
--------------------------------------------------------------*/
const image_links = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'avif'].map((ext) => `a[href*=".${ext}" i]`).join();
if (document.querySelector(image_links)) {
	const lbBase = onion_base + 'simple-lightbox/';
	const lbCss = document.createElement('link');
	lbCss.rel = 'stylesheet';
	lbCss.href = lbBase + 'simple-lightbox.min.css';
	document.head.appendChild(lbCss);
	load_script(lbBase + 'simple-lightbox.min.js').then(() => {
		new SimpleLightbox(image_links, {
			closeText: '×',
			navText: ['←','→'],
			overlayOpacity: 1
		});
	}).catch((error) => { console.log('simple-lightbox failed to load: ' + error); });
}


/*--------------------------------------------------------------
Gadget #scroller behavior
--------------------------------------------------------------*/
(function(){
	const scroller = document.getElementById('scroller');
	if (!scroller) return;

	const update = function() {
		if (window.scrollY > 50) {
			scroller.classList.remove('down');
			scroller.classList.add('up');
		}
		else if (document.body.clientHeight > window.innerHeight) {
			scroller.classList.remove('up');
			scroller.classList.add('down');
		}
		else {
			scroller.classList.add('hidden');
		}
	};

	update();
	window.addEventListener('scroll', update, { passive: true });

	scroller.addEventListener('click', function(event){
		if (this.classList.contains('down')) { // move down
			window.scroll({
				top: window.innerHeight,
				behavior: 'smooth'
			});
			event.preventDefault();
			this.classList.remove('down');
			this.classList.add('up');
		}
		else { // return to top
			window.scroll({
				top: 0,
				behavior: 'smooth'
			});
			event.preventDefault();
		}
	});
})();

/*--------------------------------------------------------------
Gadget #themer behavior
--------------------------------------------------------------*/
(function(){
	const themer = document.getElementById('themer');
	if (typeof themes === 'undefined' || themes.length === 0 || !themer) return;

	themer.classList.remove('hidden');
	const icurrInit = themes.indexOf(theme) === -1 ? 0 : themes.indexOf(theme);
	const inextInit = icurrInit === themes.length - 1 ? 0 : icurrInit + 1;
	document.querySelector('#themer > span').classList.add(...themes[inextInit].split(' '));

	themer.onclick = function(event) {
		const icurr = themes.indexOf(theme) === -1 ? 0 : themes.indexOf(theme);
		const inext = icurr === themes.length - 1 ? 0 : icurr + 1;
		const iaftr = inext === themes.length - 1 ? 0 : inext + 1;

		document.documentElement.classList.remove(...theme.split(' '));
		document.documentElement.classList.remove(...themes[icurr].split(' '));
		document.documentElement.classList.add(...themes[inext].split(' '));
		document.querySelector('#themer > span').classList.remove(...themes[inext].split(' '));
		document.querySelector('#themer > span').classList.add(...themes[iaftr].split(' '));
		try { localStorage.setItem('theme', themes[inext]); } catch (e) { /* Safari Private Mode throws on localStorage access */ }
		theme = themes[inext];
		event.preventDefault();
	};
})();

/*--------------------------------------------------------------
Margin notes share a column with the article's details. Notes that would
run under them, open or not, move down one after the other. CSS alone
cannot: notes sit at any depth in the text.
--------------------------------------------------------------*/
(function(){
	const details = document.querySelector('main > article > header > aside');
	const text = document.querySelector('main > article > .entry-content');
	const notes = text ? text.querySelectorAll('.marginalia, aside') : [];
	if (!details || !notes.length) return;

	const settle = function() {
		const gap = parseFloat(getComputedStyle(details).marginBottom);
		let floor = details.getBoundingClientRect().bottom + gap;
		notes.forEach((note) => note.style.removeProperty('--note-shift'));
		for (const note of notes) {
			if (getComputedStyle(note).position !== 'absolute') continue;
			const box = note.getBoundingClientRect();
			if (box.top >= floor) break;
			note.style.setProperty('--note-shift', (floor - box.top) + 'px');
			floor += box.height + gap;
		}
	};
	const observer = new ResizeObserver(settle);
	observer.observe(details);
	observer.observe(text);
})();

/*--------------------------------------------------------------
Image galleries: slides, stacked and contact share the controls,
caption and counter; only what "make current" looks like differs.
The pile is inspired from https://viewfromthisside.superhi.com/
--------------------------------------------------------------*/
document.querySelectorAll('.gallery:not(.gallery--grid)').forEach(function(gallery) {
	const items = gallery.querySelector('.gallery__items');
	const controls = gallery.querySelector('.gallery__controls');
	const figures = Array.from(gallery.querySelectorAll('figure'));
	if (!items || !controls || figures.length < 2) return;

	const isSlides = gallery.dataset.gallery === 'slides';
	const isStacked = gallery.dataset.gallery === 'stacked';
	const caption = controls.querySelector('.gallery__caption');
	const counter = controls.querySelector('.gallery__counter');
	let current = 0;
	let z = figures.length;
	let heading = null; // the slide a click is scrolling to, until it arrives

	const select = function(index) {
		current = index;
		figures.forEach((figure, i) => figure.classList.toggle('current', i === index));
		const text = figures[index].querySelector('figcaption');
		caption.innerHTML = text ? text.innerHTML : '';
		counter.textContent = (index + 1) + '/' + figures.length;
		if (isStacked) {
			figures[index].style.zIndex = ++z;
			// a fresh jitter at every step, so the pile feels handled
			figures.forEach(function(figure) {
				figure.style.setProperty('--x', Math.random().toFixed(3));
				figure.style.setProperty('--y', Math.random().toFixed(3));
			});
		}
	};

	const go = function(index) {
		const wraps = index < 0 || index >= figures.length;
		index = (index + figures.length) % figures.length;
		select(index);
		if (isSlides) {
			heading = index;
			const still = wraps || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
			items.scrollTo({
				left: figures[index].offsetLeft - figures[0].offsetLeft,
				behavior: still ? 'instant' : 'smooth'
			});
		}
	};

	controls.querySelector('.gallery__previous').addEventListener('click', () => go(current - 1));
	controls.querySelector('.gallery__next').addEventListener('click', () => go(current + 1));

	gallery.addEventListener('keydown', function(event) {
		if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
		if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
		if (document.querySelector('.sl-wrapper')) return; // the open lightbox has its own
		event.preventDefault();
		go(current + (event.key === 'ArrowRight' ? 1 : -1));
	});

	if (isSlides) {
		// follow swipes, once the strip has settled
		let settled;
		items.addEventListener('scroll', function() {
			clearTimeout(settled);
			settled = setTimeout(function() {
				const index = Math.round(items.scrollLeft / items.clientWidth);
				// a slow smooth scroll can pause here on its way: not a swipe
				if (heading !== null && index !== heading) return;
				heading = null;
				if (index !== current && figures[index]) select(index);
			}, 120);
		}, { passive: true });
		// taking over by hand cancels the scroll in progress
		['pointerdown', 'touchstart', 'wheel'].forEach(function(type) {
			items.addEventListener(type, () => { heading = null; }, { passive: true });
		});
	}
	else {
		// Capture, to run before the lightbox: a linked image opens only when
		// it is current, otherwise the click brings it to the top.
		items.addEventListener('click', function(event) {
			const index = figures.indexOf(event.target.closest('figure'));
			if (index === -1) return;
			const linked = event.target.closest('a');
			if (index !== current) {
				if (linked) {
					event.preventDefault();
					event.stopPropagation();
				}
				select(index);
				// a long sheet may have pushed the enlarged image out of view
				if (!isStacked) figures[index].scrollIntoView({ block: 'nearest' });
			}
			else if (!linked) {
				go(current + 1);
			}
		}, true);
		// Swipes. The stylesheet leaves only vertical panning to the browser;
		// when it takes a gesture over, pointercancel arrives, not pointerup.
		let start = null;
		items.addEventListener('pointerdown', function(event) {
			start = event.pointerType !== 'mouse' && event.isPrimary ? { x: event.clientX, y: event.clientY } : null;
		});
		items.addEventListener('pointercancel', () => { start = null; });
		items.addEventListener('pointerup', function(event) {
			if (!start) return;
			const dx = event.clientX - start.x;
			const dy = event.clientY - start.y;
			start = null;
			if (Math.abs(dx) > 40 && Math.abs(dx) > 2 * Math.abs(dy)) go(current + (dx < 0 ? 1 : -1));
		});
		// keep the pile in step with keyboard focus
		items.addEventListener('focusin', function(event) {
			const index = figures.indexOf(event.target.closest('figure'));
			if (index !== -1 && index !== current && event.target.matches(':focus-visible')) select(index);
		});
	}

	// the narrowest image sets the height kept free above a contact sheet
	const ratios = Array.from(items.querySelectorAll('img[width][height]'), (img) => img.getAttribute('width') / img.getAttribute('height'));
	if (ratios.length) gallery.style.setProperty('--ratio', Math.min(...ratios));

	// room for the widest count, or the chevron shifts between 9/10 and 10/10
	counter.style.minWidth = (String(figures.length).length * 2 + 1) + 'ch';
	controls.hidden = false;
	select(0);
});

}); /* end DOM ready 
==============================================================*/