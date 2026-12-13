/*
 * League lists for the TeamSnap pages: reads the shared "League Lists" module (one text block that
 * editors change in Beaver Builder) and fills the dates card, sponsor lists and dates in sentences.
 * Format, one item per line, fields split with |:
 *   Season: 2027
 *   Dates
 *   Title | Date | Details | home        ("home" = show on the home page card)
 *   Sponsors
 *   Name | Website | Logo address | Description | home
 */
( function () {
	if ( ! document.querySelector( '[data-rb-list], [data-rb-token]' ) ) return;
	// The lists live on one page, "League Lists" (/league-lists/), in a Text module with the CSS class rb-data.
	const q = new URLSearchParams( location.search ).get( 'customize_changeset_uuid' );
	const own = document.querySelector( '.rb-data .fl-rich-text, [data-rb-data]' );
	( own ? Promise.resolve( own ) : fetch( '/league-lists/' + ( q ? '?customize_changeset_uuid=' + encodeURIComponent( q ) : '' ), { credentials: 'same-origin' } )
		.then( ( r ) => ( r.ok ? r.text() : '' ) )
		.then( ( t ) => new DOMParser().parseFromString( t, 'text/html' ).querySelector( '.rb-data .fl-rich-text, [data-rb-data]' ) ) )
		.then( ( src ) => { if ( src ) apply( src ); } ).catch( () => {} );

	function apply( src ) {
	const esc = ( s ) => String( s == null ? '' : s ).replace( /[&<>"]/g, ( c ) => ( { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' } )[ c ] );
	const I = window.RB_ICONS || {};
	const icon = ( name, cls ) => ( I[ name ] || '' ).replace( '<svg', '<svg class="rb-icon ' + cls + '" aria-hidden="true" focusable="false"' );

	// Text with line breaks, even though the module is hidden.
	const c = src.cloneNode( true );
	c.querySelectorAll( 'br' ).forEach( ( b ) => b.replaceWith( '\n' ) );
	c.querySelectorAll( 'p, div, li, h1, h2, h3, h4, h5, h6' ).forEach( ( b ) => b.append( '\n' ) );
	const data = { season: '', dates: [], sponsors: [] };
	let section = '';
	c.textContent.split( '\n' ).map( ( l ) => l.replace( / /g, ' ' ).trim() ).filter( Boolean ).forEach( ( line ) => {
		if ( line.includes( '|' ) ) {
			const f = line.split( '|' ).map( ( x ) => x.trim() );
			if ( section === 'dates' ) data.dates.push( { title: f[ 0 ], date: f[ 1 ] || 'TBA', desc: f[ 2 ] || '', home: /home/i.test( f[ 3 ] || '' ) } );
			if ( section === 'sponsors' ) data.sponsors.push( { title: f[ 0 ], website: f[ 1 ] || '', logo: f[ 2 ] || '', desc: f[ 3 ] || '', home: /home/i.test( f[ 4 ] || '' ) } );
		} else if ( /^season\s*:/i.test( line ) ) {
			data.season = line.split( ':' )[ 1 ].trim();
		} else {
			section = line.toLowerCase().replace( /[^a-z]/g, '' );
		}
	} );
	window.RB_DATA = data;
	const tba = ( v ) => [ '', 'TBA', 'TBD' ].includes( String( v || '' ).trim().toUpperCase() );
	const date = ( title ) => data.dates.find( ( d ) => d.title.toLowerCase() === String( title ).toLowerCase() );

	// Values in sentences.
	document.querySelectorAll( '[data-rb-token]' ).forEach( ( el ) => {
		const t = el.dataset.rbToken; const d = date( el.dataset.rbKey );
		if ( t === 'season' && data.season ) el.textContent = data.season;
		if ( t === 'registration-year' ) { const n = new Date(); el.textContent = n.getMonth() >= 6 ? n.getFullYear() + 1 : n.getFullYear(); }
		if ( t === 'date' && d ) el.textContent = tba( d.date ) && el.dataset.rbTba ? el.dataset.rbTba : d.date;
		if ( t === 'games-begin' ) el.textContent = ! d || tba( d.date ) ? 'in early April (exact date TBA)' : 'on ' + d.date;
	} );

	const lists = {
		'dates-home': () => '<div class="bg-white dark:bg-[#151515] rounded-3xl border border-gray-200 dark:border-[#2a2a2a] overflow-hidden relative shadow-sm"><div class="absolute top-0 right-0 w-32 h-32 bg-riverton-purple/5 rounded-bl-full -mr-8 -mt-8"></div>'
			+ '<div class="p-6 relative z-10 space-y-6"><div class="flex items-center gap-3 mb-2">' + icon( 'calendar-days', 'w-6 h-6 text-riverton-purple' )
			+ '<h3 class="text-lg font-bold text-gray-900 dark:text-white uppercase tracking-wider">' + esc( data.season ) + ' Season</h3></div><div class="space-y-5">'
			+ data.dates.filter( ( d ) => d.home ).map( ( d ) => '<div class="relative pl-6 before:absolute before:left-0 before:top-2 before:bottom-[-20px] before:w-[2px] before:bg-gray-200 dark:before:bg-[#2a2a2a] last:before:hidden">'
				+ '<div class="absolute left-[-4px] top-1.5 w-2.5 h-2.5 rounded-full bg-riverton-purple ring-4 ring-white dark:ring-[#151515]"></div>'
				+ '<div class="text-riverton-purple font-bold text-sm tracking-wide mb-1 flex items-center gap-2">' + esc( d.date ) + '</div>'
				+ '<h4 class="text-gray-900 dark:text-white font-bold leading-tight">' + esc( d.title ) + '</h4>'
				+ '<p class="text-sm text-gray-500 dark:text-riverton-silver mt-1 leading-snug">' + esc( d.desc ) + '</p></div>' ).join( '' ) + '</div></div></div>',
		'sponsors-logos': () => '<div class="grid grid-cols-2 sm:grid-cols-3 gap-6">' + data.sponsors.filter( ( s ) => s.home ).map( ( s ) => '<a href="' + esc( s.website ) + '" target="_blank" rel="noopener noreferrer" class="bg-white dark:bg-[#151515] rounded-2xl border border-gray-200 dark:border-[#2a2a2a] p-4 flex items-center justify-center grayscale hover:grayscale-0 hover:border-riverton-purple/50 transition-all duration-300 group shadow-sm">'
			+ ( s.logo ? '<img src="' + esc( s.logo ) + '" alt="' + esc( s.title ) + '" class="max-h-16 w-auto object-contain group-hover:scale-105 transition-transform">' : esc( s.title ) ) + '</a>' ).join( '' ) + '</div>',
		'sponsors-full': () => '<div class="space-y-8">' + data.sponsors.map( ( s ) => '<div class="bg-white dark:bg-[#151515] rounded-3xl border border-gray-200 dark:border-[#2a2a2a] p-8 flex flex-col md:flex-row gap-8 items-center md:items-start group hover:border-riverton-purple/30 transition-all duration-300 shadow-sm">'
			+ '<div class="w-48 h-48 shrink-0 flex items-center justify-center bg-gray-50 dark:bg-black/20 rounded-2xl p-6 group-hover:scale-105 transition-transform duration-500">'
			+ ( s.logo ? '<img src="' + esc( s.logo ) + '" alt="' + esc( s.title ) + '" class="max-h-full max-w-full object-contain grayscale group-hover:grayscale-0 transition-all duration-500">' : '' ) + '</div>'
			+ '<div class="flex-1 space-y-4 text-center md:text-left"><h3 class="text-2xl font-bold text-gray-900 dark:text-white uppercase tracking-wide">' + esc( s.title ) + '</h3>'
			+ '<p class="text-gray-600 dark:text-riverton-silver leading-relaxed">' + esc( s.desc ) + '</p>'
			+ ( s.website ? '<div class="pt-2"><a href="' + esc( s.website ) + '" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 text-riverton-purple font-bold hover:gap-3 transition-all">Visit Website <span class="text-xl">→</span></a></div>' : '' )
			+ '</div></div>' ).join( '' ) + '</div>',
	};
	document.querySelectorAll( '[data-rb-list]' ).forEach( ( el ) => { const f = lists[ el.dataset.rbList ]; if ( f && ( data.dates.length || data.sponsors.length ) ) el.innerHTML = f(); } );
	}
} )();
