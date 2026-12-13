/*
 * Editable pages: interactive parts (calculator, division finder, live lists) live in their own
 * code blocks right after the text block they belong in. The text block holds a placeholder
 * <div data-rb-slot="id">; on the live site the part is moved into that spot. While the page is
 * open in Beaver Builder, nothing moves, so the editor never saves the part into the text.
 */
window.RB_EDIT = !! document.querySelector( 'html.fl-builder-edit, body.fl-builder-edit' ) || /[?&]fl_builder\b/.test( location.search );
( function () {
	if ( window.RB_EDIT ) return;
	document.querySelectorAll( '[data-rb-slot]' ).forEach( ( ph ) => {
		const mod = document.querySelector( '.fl-module.rb-slot-' + ph.getAttribute( 'data-rb-slot' ) );
		const box = mod && mod.querySelector( '.fl-html' );
		if ( ! box ) return;
		ph.replaceWith( ...box.childNodes );
		mod.style.display = 'none';
	} );
} )();
