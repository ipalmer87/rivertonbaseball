/*
 * Go-live (and switch-back) for the TeamSnap site, run in a logged-in wp-admin tab.
 *   await rbGoLive({ keep: [], dryRun: true })   -> prints the plan, changes nothing
 *   await rbGoLive({ keep: [...], dryRun: false })              -> pages only (Customizer is a separate step)
 *   await rbSwitchBack({ dryRun: true|false })                   -> undo the page changes
 * keep = ids of old pages that stay public unchanged (Ian's pick).
 * Old pages are never deleted: they become Private with an "old-" address, so admins can still open them.
 * Customizer: publish draft 5d28be2f-77db-4333-a34a-6511d1443198 in customize.php. Values to restore
 * on switch-back (live values saved 2026-12-12): page_on_front "5", nav_menu_locations[header] 2,
 * fl-head-code "", fl-footer-code "" (fl-header-code holds the Zendesk script and is never touched).
 */
( function () {
	const NEW = [
		// id, slug, title, parent slug key
		[ 2194, 'home', 'Home', null ],
		[ 2195, 'about', 'About Us', null ],
		[ 2196, 'umpires', 'Umpires', 2195 ],
		[ 2318, 'snack-shack', 'Snack Shack', 2195 ],
		[ 2197, 'fields', 'Field Locations', 2195 ],
		[ 2198, 'contact', 'Contact Us', 2195 ],
		[ 2199, 'aaacentral', 'AAA Central', null ],
		[ 2200, 'free-agents', 'Free Agents', 2199 ],
		[ 2201, 'tryouts', 'Team Tryouts', 2199 ],
		[ 2202, 'coachs-corner', 'Coach’s Corner', null ],
		[ 2203, 'divisions', 'Divisions', null ],
		[ 2190, 'faq', 'FAQ', null ],
		[ 2204, 'registration', 'Registration', null ],
		[ 2205, 'rules', 'Rules', null ],
		[ 2206, 'social-media', 'Social Media', null ],
		[ 2207, 'sponsors', 'Sponsors', null ],
		[ 2208, 'tournament', 'Tournaments', null ],
		[ 2328, 'pitchingcalculator', 'Pitching Calculator', null ], // redirect to /rules/?open=pitching-calculator
	];
	const LISTS = 2281; // League Lists: must be public so visitors' pages can read dates and sponsors.
	const DRAFT_SLUG = ( s ) => 'new-' + s + '-draft';
	const DRAFT_TITLE = ( t ) => 'DRAFT (new site) – ' + t;

	async function rest( path, body ) {
		const nonce = window.rbNonce || ( window.rbNonce = await ( await fetch( '/wp-admin/admin-ajax.php?action=rest-nonce', { credentials: 'same-origin' } ) ).text() );
		const r = await fetch( '/wp-json/wp/v2/' + path, { method: body ? 'POST' : 'GET', credentials: 'same-origin', headers: { 'X-WP-Nonce': nonce, 'Content-Type': 'application/json' }, body: body ? JSON.stringify( body ) : undefined } );
		const j = await r.json();
		if ( ! r.ok ) throw new Error( path + ': ' + ( j.message || r.status ) );
		return j;
	}
	async function allPages() {
		let all = [];
		for ( let p = 1; p < 10; p++ ) {
			const j = await rest( 'pages?per_page=100&page=' + p + '&status=publish,private,draft,pending,future&context=edit&_fields=id,slug,status,parent,title' );
			all = all.concat( j );
			if ( j.length < 100 ) break;
		}
		return all;
	}
	const newIds = NEW.map( ( n ) => n[ 0 ] ).concat( LISTS );

	window.rbGoLive = async function ( { keep = [], dryRun = true } = {} ) {
		const pages = await allPages();
		const old = pages.filter( ( p ) => ! newIds.includes( p.id ) && ! keep.includes( p.id ) );
		const plan = [];
		old.forEach( ( p ) => plan.push( [ p.id, { slug: p.slug.startsWith( 'old-' ) ? p.slug : 'old-' + p.slug, status: p.status === 'publish' ? 'private' : p.status } ] ) );
		NEW.forEach( ( [ id, slug, title, parent ] ) => plan.push( [ id, { slug, title, parent: parent || 0, status: 'publish' } ] ) );
		plan.push( [ LISTS, { status: 'publish' } ] );
		// Check: no two pages end up with the same address.
		const after = new Map( pages.map( ( p ) => [ p.id, { ...p } ] ) );
		plan.forEach( ( [ id, ch ] ) => Object.assign( after.get( id ), ch ) );
		const seen = {};
		const clashes = [];
		after.forEach( ( p ) => { const k = p.parent + '/' + p.slug; if ( seen[ k ] ) clashes.push( k ); seen[ k ] = 1; } );
		if ( clashes.length ) throw new Error( 'address clash: ' + clashes.join( ', ' ) );
		if ( dryRun ) return { kept: keep, hidden: old.map( ( p ) => p.id + ':' + p.slug ), clashes, steps: plan.length };
		const done = [];
		// Old pages first, so their addresses are free for the new ones.
		for ( const [ id, ch ] of plan ) { await rest( 'pages/' + id, ch ); done.push( id ); }
		return { done: done.length };
	};

	window.rbSwitchBack = async function ( { dryRun = true } = {} ) {
		const pages = await allPages();
		const plan = [];
		NEW.forEach( ( [ id, slug, title ] ) => plan.push( [ id, { slug: DRAFT_SLUG( slug ), title: DRAFT_TITLE( title ), parent: 0, status: 'private' } ] ) );
		plan.push( [ LISTS, { status: 'private' } ] );
		pages.filter( ( p ) => ! newIds.includes( p.id ) && p.slug.startsWith( 'old-' ) )
			.forEach( ( p ) => plan.push( [ p.id, { slug: p.slug.replace( /^old-/, '' ), status: 'publish' } ] ) );
		if ( dryRun ) return { steps: plan.length, restore: plan.filter( ( x ) => ! newIds.includes( x[ 0 ] ) ).map( ( x ) => x[ 0 ] + ':' + x[ 1 ].slug ) };
		for ( const [ id, ch ] of plan ) await rest( 'pages/' + id, ch );
		return { done: plan.length };
	};
} )();
