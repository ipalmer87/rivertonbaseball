/*
 * Rebuild the open Beaver Builder page (opened with ?fl_builder) from layouts/bb/<slug>.json:
 * every column's modules are replaced by the editable Text Editor / HTML modules in that file,
 * then the layout is published (a private page stays private).
 * Run in the page:  await rbBuild('faq', '<commit sha>')
 */
window.rbBuild = async function ( slug, sha ) {
	const call = ( d ) => new Promise( ( res ) => FLBuilder.ajax( d, ( r ) => {
		try { res( JSON.parse( r ) ); } catch ( e ) { res( r ); }
	} ) );
	const url = 'https://raw.githubusercontent.com/ipalmer87/rivertonbaseball/' + sha + '/wordpress/teamsnap/layouts/bb/' + slug + '.json';
	const layout = await ( await fetch( url ) ).json();
	// Target module lists, in the same order as the page's columns.
	const lists = [];
	layout.cols.forEach( ( c ) => {
		if ( c.modules ) lists.push( c.modules );
		else if ( c.inner ) lists.push( null );
		if ( c.inner ) lists.push( c.inner.modules );
	} );
	const cols = [ ...document.querySelectorAll( '.fl-builder-content .fl-col' ) ];
	if ( cols.length !== lists.length ) throw new Error( slug + ': page has ' + cols.length + ' columns, layout has ' + lists.length );
	const log = [];
	for ( let i = 0; i < cols.length; i++ ) {
		if ( ! lists[ i ] ) continue;
		const colId = cols[ i ].dataset.node;
		const old = [ ...cols[ i ].querySelectorAll( ':scope > .fl-col-content > .fl-module' ) ].map( ( m ) => m.dataset.node );
		for ( const id of old ) await call( { action: 'delete_node', node_id: id } );
		let pos = 0;
		for ( const m of lists[ i ] ) {
			const r = await call( { action: 'render_new_module', type: m.type, parent_id: colId, position: pos++ } );
			if ( ! r || ! r.nodeId ) throw new Error( slug + ': could not add module' );
			const settings = m.type === 'html' ? { html: m.html, class: m.cls || '' } : { text: m.html, class: m.cls || '' };
			await call( { action: 'save_settings', node_id: r.nodeId, settings } );
			log.push( m.type );
		}
	}
	await call( { action: 'save_layout', publish: true } );
	return slug + ': ' + log.join( ', ' );
};
