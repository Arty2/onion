// static/scripts/askolonion/askolonion.js
/*--------------------------------------------------------------
askolonion — Super fast, client side search for Hugo.io with Fusejs.io
based on https://gist.github.com/cmod/5410eae147e4318164258742dd053993
--------------------------------------------------------------*/

(function(){
	// the site may live in a folder, so find Fuse next to this file
	const base = new URL('.', document.currentScript.src).href;
	var search__form = document.getElementById('search__form'); // search form
	var search__input = document.getElementById('search__input'); // input box for search
	// var search__button = document.getElementById('search__button'); // form submit button
	var search__results = document.getElementById('search__results'); // targets the <ul>
	var fuse; // holds our search engine
	var results_available = false; // did we get any search results?
	var first_run = true; // allow us to delay loading json data unless search activated
	var first = search__results.firstChild; // first child of search list
	var last = search__results.lastChild; // last child of search list


	search__form.classList.remove('noscript'); // JavaScript is active
	search__form.setAttribute('data-focus', 'false');

	/*--------------------------------------------------------------
	The main keyboard event listener running the show
	--------------------------------------------------------------*/
	document.addEventListener('keydown', function(e) {
		// console.log(event); // DEBUG
		// if (event.ctrlKey && event.which === 191) {
		// / (191) key to open search box
		if (e.key === '/' && !e.target.closest('input, textarea, select, [contenteditable]')) {
			e.preventDefault(); // or it is typed into the box
			search__input.focus();
		}
	});

	/*--------------------------------------------------------------
	The main keyboard event listener running the show
	--------------------------------------------------------------*/
	search__form.addEventListener('keydown', function(e) {
		// console.log(e); // DEBUG
		// Escape (27) to close search box
		if (e.key == 'Escape') {
			e.preventDefault(); // required for Firefox
			document.activeElement.blur(); // focusout closes the box
		}

		// ArrowDown (40)
		if (e.key == 'ArrowDown') {
			if (results_available) {
				e.preventDefault(); // stop window from scrolling
				if ( document.activeElement == search__input) { first.focus(); } // if the currently focused element is the main input --> focus the first <li>
				else if ( document.activeElement == last ) { first.focus(); } // if we're at the bottom, loop to the start
				// else if ( document.activeElement == last ) { last.focus(); } // if we're at the bottom, stay there
				else { document.activeElement.parentElement.nextSibling.firstElementChild.focus(); } // otherwise select the next search result
			}
		}

		// ArrowUp (38)
		if (e.key == 'ArrowUp') {
			if (results_available) {
				e.preventDefault(); // stop window from scrolling
				if ( document.activeElement == search__input) { search__input.focus(); } // If we're in the input box, do nothing
				else if ( document.activeElement == first) { search__input.focus(); } // If we're at the first item, go to input box
				else { document.activeElement.parentElement.previousSibling.firstElementChild.focus(); } // Otherwise, select the search result above the current active one
			}
		}

		// Enter (13) to move to the first result, or go to result
		if (e.key == 'Enter' || e.key == 'ArrowRight' ) {
			if (document.activeElement != search__input) {
				e.preventDefault();
				window.location.href = document.activeElement.href;
			} else if (e.key == 'Enter') { // the right arrow moves the cursor
				e.preventDefault(); // stop form from being submitted
				if (results_available) { first.focus(); }
			}
		}

		// Backspace (8) to switch back to the search input
		if (e.key == 'Backspace' || e.key == 'ArrowLeft' ) {
			if (document.activeElement != search__input) {
				e.preventDefault(); // stop browser from going back in history
				search__input.focus();
			}
		}
	});

	/*--------------------------------------------------------------
	Load our json data and builds fuse.js search index
	--------------------------------------------------------------*/
	search__form.addEventListener('focusin', function(e) {
		search__form.setAttribute('data-focus', 'true');
		search_init(); // try to load the search index
	});

	/*--------------------------------------------------------------
	Make button toggle focus
	--------------------------------------------------------------*/
	// search__button.addEventListener('mousedown', function(e) {
	// 	search_toggle_focus(e);
	// 	e.preventDefault();
	// 	e.stopPropagation();
	// });

	/*--------------------------------------------------------------
	Remove focus on blur
	--------------------------------------------------------------*/
	search__form.addEventListener('focusout', function(e) {
		if (!search__form.contains(e.relatedTarget)) {
			search__form.setAttribute('data-focus', 'false');
		}
	});

	/*--------------------------------------------------------------
	Fetch some json without jquery
	--------------------------------------------------------------*/
	function fetch_JSON(path, callback) {
		var httpRequest = new XMLHttpRequest();
		httpRequest.onreadystatechange = function() {
			if (httpRequest.readyState === 4) {
				if (httpRequest.status === 200) {
					var data = JSON.parse(httpRequest.responseText);
						if (callback) callback(data);
				}
			}
		};
		httpRequest.open('GET', path);
		httpRequest.send();
	}

	/*--------------------------------------------------------------
	Load our search index, only executed once
	on first call of search box (Ctrl + /)
	--------------------------------------------------------------*/
	function search_init() {
		if (first_run) {
			first_run = false; // let's never do this again
			search__input.value = ""; // reset default value
			import(base + 'fuse.basic.min.js').then(({ default: Fuse }) => {
				fetch_JSON(search__form.getAttribute('data-feed'), function(data){
					var options = { // fuse.js options; check fuse.js website for details
						shouldSort: true,
						location: 0,
						distance: 100,
						threshold: 0.4,
						minMatchCharLength: 2,
						keys: [
							'url',
							'title',
							'date_published',
							'date_created',
							'content_text',
							'types',
							'tags'
							]
					};

					fuse = new Fuse(data.items, options); // build the index from the json file

					search__input.addEventListener('keyup', function(e) { // execute search as each character is typed
						search_exec(this.value);
					});
					if (search__input.value) search_exec(search__input.value); // typed while loading
					// console.log("feed.json loaded"); // DEBUG
				});
			}).catch((error) => { console.log('askolonion failed to load: ' + error); });
		}
	}

	/*--------------------------------------------------------------
	Using the index we loaded on Ctrl + /, run
	a search query (for "term") every time a letter is typed
	in the search box
	--------------------------------------------------------------*/
	function search_exec(term) {
		let results = fuse.search(term); // the actual query being run using fuse.js
		let search_items = ''; // our results bucket

		if (results.length === 0) { // no results based on what was typed into the input box
			results_available = false;
			search_items = '';
		} else { // build our html
			for (let item in results.slice(0,5)) { // only show first 5 results
				search_items = search_items +
`<article><a href="${results[item].item.url}" tabindex="0">
	<p class="taxa"><span class="taxon type">${results[item].item.types}</span>${results[item].item.tags.map(
		(x) => '<span class="taxon tag" rel="tag">'+x+'</span>'
	).join('')}</p>
	<h3 class="title">${results[item].item.title}</h3>
	<p class="summary">${results[item].item.content_text}</p>
	<time class="time">${results[item].item.date_created}</time>
</a></article>`;
			}
			results_available = true;
		}

		search__results.innerHTML = search_items;
		if (results.length > 0) {
			first = search__results.firstChild.firstElementChild; // first result container — used for checking against keyboard up/down location
			last = search__results.lastChild.firstElementChild; // last result container — used for checking against keyboard up/down location
		}
	}
})();
