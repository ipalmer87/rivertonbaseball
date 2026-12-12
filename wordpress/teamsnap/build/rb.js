/* Front-end behaviour for the Riverton blocks. Plain JavaScript, no build step. */
( function () {
	const $$ = ( sel, root ) => Array.from( ( root || document ).querySelectorAll( sel ) );

	// Light / dark mode (the theme sets the starting mode in the page head).
	$$( '[data-rb-theme-toggle]' ).forEach( ( b ) => b.addEventListener( 'click', () => {
		const dark = ! document.documentElement.classList.contains( 'dark' );
		document.documentElement.classList.toggle( 'dark', dark );
		document.documentElement.classList.toggle( 'light', ! dark );
		try { localStorage.setItem( 'theme', dark ? 'dark' : 'light' ); } catch ( e ) {}
	} ) );

	// Phone "More" menu.
	const menu = document.querySelector( '[data-rb-menu]' );
	const opener = document.querySelector( '[data-rb-menu-open]' );
	const setMenu = ( open ) => {
		if ( ! menu ) return;
		menu.hidden = ! open;
		if ( opener ) opener.setAttribute( 'aria-expanded', String( open ) );
		if ( open ) menu.querySelector( '[data-rb-menu-close]' ).focus();
	};
	if ( opener ) opener.addEventListener( 'click', () => setMenu( menu.hidden ) );
	$$( '[data-rb-menu-close]' ).forEach( ( b ) => b.addEventListener( 'click', () => setMenu( false ) ) );

	// Copy email buttons.
	$$( '[data-rb-copy]' ).forEach( ( b ) => b.addEventListener( 'click', () => {
		const show = ( done ) => {
			b.querySelectorAll( '.rb-copy-idle' ).forEach( ( e ) => e.classList.toggle( 'hidden', done ) );
			b.querySelectorAll( '.rb-copy-done' ).forEach( ( e ) => { e.classList.toggle( 'hidden', ! done ); e.classList.toggle( 'flex', done ); } );
			b.classList.toggle( 'rb-copied', done );
		};
		( navigator.clipboard ? navigator.clipboard.writeText( b.dataset.rbCopy ) : Promise.reject() ).then( () => {
			show( true );
			setTimeout( () => show( false ), 2000 );
		} ).catch( () => { window.location.href = 'mailto:' + b.dataset.rbCopy; } );
	} ) );

	// Tabs.
	$$( '.rb-tabs' ).forEach( ( tabs ) => {
		const buttons = $$( '[data-rb-tab]', tabs );
		const panels = $$( '.rb-tab-panel', tabs );
		const select = ( i ) => {
			buttons.forEach( ( b, n ) => b.setAttribute( 'aria-selected', String( n === i ) ) );
			panels.forEach( ( p, n ) => { p.hidden = n !== i; } );
		};
		buttons.forEach( ( b, n ) => b.addEventListener( 'click', () => select( n ) ) );
		select( 0 );
		tabs.classList.add( 'rb-ready' );
	} );

	// Rules search: hides collapsible items (and matrix rows) that don't match.
	$$( '[data-rb-search]' ).forEach( ( input ) => input.addEventListener( 'input', () => {
		const q = input.value.trim().toLowerCase();
		$$( '.rb-tab-panel' ).forEach( ( panel ) => {
			let shown = 0;
			$$( ':scope > details', panel ).forEach( ( d ) => {
				const hit = ! q || d.textContent.toLowerCase().includes( q );
				d.hidden = ! hit;
				if ( hit ) shown++;
			} );
			const none = panel.querySelector( '.rb-no-results' );
			if ( none ) none.classList.toggle( 'hidden', shown > 0 );
		} );
		$$( '[data-rb-row]' ).forEach( ( r ) => { r.hidden = !! q && ! r.textContent.toLowerCase().replace( /\s+/g, ' ' ).includes( q ); } );
	} ) );

	// FAQ links like /faq/?open=fees,refunds open those entries and scroll to the first one.
	const open = new URLSearchParams( window.location.search ).get( 'open' );
	if ( open ) {
		open.split( ',' ).filter( Boolean ).forEach( ( id, n ) => {
			const d = document.getElementById( id );
			if ( d && d.tagName === 'DETAILS' ) {
				d.open = true;
				if ( n === 0 ) setTimeout( () => d.scrollIntoView( { behavior: 'smooth', block: 'start' } ), 100 );
			}
		} );
	}

	// Division finder: league age is the player's age on April 30 of the season year.
	$$( '[data-rb-finder]' ).forEach( ( box ) => {
		const divisions = JSON.parse( box.dataset.divisions || '[]' );
		const season = parseInt( box.dataset.season, 10 );
		const input = box.querySelector( 'input[type=date]' );
		const part = ( k ) => box.querySelector( '[data-rb-' + k + ']' );
		input.addEventListener( 'input', () => {
			part( 'empty' ).hidden = !! input.value;
			part( 'error' ).hidden = true;
			part( 'result' ).hidden = true;
			if ( ! input.value ) return;
			const [ y, m ] = input.value.split( '-' ).map( Number );
			const age = season - y - ( m >= 5 ? 1 : 0 );
			const d = divisions.find( ( x ) => age >= x.min && age <= x.max );
			if ( ! d ) { part( 'error' ).hidden = false; return; }
			part( 'age' ).textContent = d.min === d.max ? String( d.min ) : d.min + '-' + d.max;
			part( 'name' ).textContent = d.name;
			part( 'result' ).hidden = false;
		} );
	} );

	// Pitching rest calculator.
	$$( '[data-rb-calc]' ).forEach( ( box ) => {
		const q = ( k ) => box.querySelector( '[data-rb-calc-' + k + ']' );
		const run = () => {
			const opt = q( 'div' ).selectedOptions[ 0 ];
			const date = q( 'date' ).value;
			const p = Math.max( 0, Number( q( 'count' ).value ) );
			const ok = opt && date && q( 'count' ).value !== '' && ! isNaN( p ) && p > 0;
			q( 'empty' ).hidden = ok;
			q( 'result' ).hidden = ! ok;
			if ( ! ok ) return;
			const max = +opt.dataset.max, r0 = +opt.dataset.r0, r1 = +opt.dataset.r1;
			const rest = p <= r0 ? 0 : p <= r1 ? 1 : 2;
			const [ y, m, d ] = date.split( '-' ).map( Number );
			const pitched = new Date( y, m - 1, d );
			const next = new Date( pitched );
			next.setDate( pitched.getDate() + rest + 1 );
			q( 'max' ).textContent = max;
			q( 'rest' ).textContent = rest;
			q( 'next' ).textContent = next.toLocaleDateString( undefined, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' } );
			q( 'note' ).textContent = '(Pitched on ' + pitched.toLocaleDateString( undefined, { weekday: 'long' } ) + '. ' + rest + ' full days of rest logic = ' +
				( rest === 1 ? 'Next eligible pitch date is 2 days later' : rest === 2 ? 'Next eligible pitch date is 3 days later' : 'Next eligible pitch date is tomorrow' ) + ')';
			q( 'over' ).hidden = p <= max;
			q( 'over-text' ).innerHTML = '<strong>Daily Max Exceeded:</strong> ';
			q( 'over-text' ).appendChild( document.createTextNode( 'A pitcher throwing ' + p + ' pitches exceeds the ' + max + ' pitch limit for the ' + opt.value + ' division.' ) );
		};
		[ 'div', 'date', 'count' ].forEach( ( k ) => q( k ).addEventListener( 'input', run ) );
	} );

	// GameChanger schedule pop-up.
	const modal = document.querySelector( '[data-rb-modal]' );
	if ( modal ) {
		const close = () => { modal.hidden = true; modal.querySelector( 'iframe' ).src = 'about:blank'; document.body.style.overflow = ''; };
		$$( '[data-rb-schedule]' ).forEach( ( b ) => b.addEventListener( 'click', () => {
			modal.querySelector( '[data-rb-modal-title]' ).textContent = b.dataset.rbName + ' - Live Schedule';
			modal.querySelector( 'iframe' ).src = 'https://widgets.gc.com/scoreboard/' + encodeURIComponent( b.dataset.rbSchedule ) + '?parent=' + encodeURIComponent( window.location.origin ) + '&id=gc-embedded-scoreboard-1&maxVerticalGamesVisible=6';
			modal.querySelector( '[data-rb-modal-org]' ).href = 'https://web.gc.com/organizations/' + encodeURIComponent( b.dataset.rbOrg ) + '/home';
			modal.hidden = false;
			document.body.style.overflow = 'hidden';
			modal.querySelector( '[data-rb-modal-close]' ).focus();
		} ) );
		modal.querySelector( '[data-rb-modal-close]' ).addEventListener( 'click', close );
		modal.addEventListener( 'click', ( e ) => { if ( e.target === modal ) close(); } );
		document.addEventListener( 'keydown', ( e ) => { if ( e.key === 'Escape' && ! modal.hidden ) close(); } );
	}
	document.addEventListener( 'keydown', ( e ) => { if ( e.key === 'Escape' && menu && ! menu.hidden ) setMenu( false ); } );
} )();
