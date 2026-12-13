/*
 * Riverton site chrome for the TeamSnap theme: sidebar, phone header and tab bar, page header and footer.
 * Built from the theme's own menu (Appearance > Menus), so editors change it there.
 * Menu item CSS classes (Appearance > Menus > Screen Options > CSS Classes):
 *   rb-i-<icon>  icon name, e.g. rb-i-book-open
 *   rb-tab-<n>   show in the phone tab bar, in order n (1-4)
 */
( function () {
	const html = document.documentElement;
	if ( ! html.classList.contains( 'rb-chrome' ) ) return;
	try {
		const I = window.RB_ICONS || {};
		const icon = ( name, cls ) => ( I[ name ] || I[ 'file-text' ] || '' ).replace( '<svg', '<svg class="rb-icon ' + cls + '" aria-hidden="true" focusable="false"' );
		const esc = ( s ) => String( s ).replace( /[&<>"]/g, ( c ) => ( { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' } )[ c ] );
		const L = window.RB_LOGOS || {};
		const logo = ( cls, alt ) => '<img src="' + L.light + '" alt="' + esc( alt || 'Riverton Baseball' ) + '" class="dark:hidden ' + cls + '"><img src="' + ( L.dark || L.light ) + '" alt="' + esc( alt || 'Riverton Baseball' ) + '" class="hidden dark:block ' + cls + '">';
		const home = location.origin + '/';

		// Menu items from the theme's primary menu.
		const menu = document.querySelector( '.fl-page-header-primary .fl-page-nav ul.menu, .fl-page-nav ul.menu, .fl-page-nav ul.navbar-nav' );
		const items = menu ? Array.from( menu.children ).filter( ( li ) => li.tagName === 'LI' ).map( ( li ) => {
			const a = li.querySelector( ':scope > a' );
			const cls = li.className;
			const ic = ( cls.match( /\brb-i-([\w-]+)/ ) || [] )[ 1 ] || ( /\bmenu-item-home\b/.test( cls ) ? 'house' : 'file-text' );
			const tab = +( ( cls.match( /\brb-tab-(\d+)/ ) || [] )[ 1 ] || 0 );
			const active = /\bcurrent-menu-(item|ancestor|parent)\b|\bcurrent_page_(item|ancestor|parent)\b/.test( cls );
			const subs = Array.from( li.querySelectorAll( ':scope > ul > li > a' ) ).map( ( s ) => ( { title: s.textContent.trim(), active: /\bcurrent-menu-item\b/.test( s.parentElement.className ) } ) );
			return { title: a.textContent.trim(), url: a.href, icon: ic, tab, active, subs };
		} ) : [];

		// Phone views use a smaller button (toggleSm); the sidebar keeps the full size.
		const mkToggle = ( pad, sz ) => '<button type="button" data-rb-theme-toggle class="' + pad + ' rounded-lg transition-colors hover:bg-gray-200 dark:hover:bg-[#2a2a2a] text-riverton-silver hover:text-riverton-purple dark:hover:text-white" aria-label="Switch between light and dark mode" title="Switch between light and dark mode">'
			+ icon( 'moon', sz + ' dark:hidden transition-transform hover:rotate-12' ) + icon( 'sun', sz + ' hidden dark:block transition-transform hover:rotate-90' ) + '</button>';
		const toggle = mkToggle( 'p-2', 'w-5 h-5' );
		const toggleSm = mkToggle( 'p-1.5', 'w-4 h-4' );

		// Sidebar (tablet and up).
		const links = items.map( ( i ) => {
			const c = i.active
				? 'bg-riverton-purple/10 dark:bg-riverton-purple/20 text-riverton-purple border border-riverton-purple/20 dark:border-riverton-purple/30 shadow-[0_0_15px_rgba(88,44,131,0.1)] dark:shadow-[0_0_15px_rgba(88,44,131,0.2)]'
				: 'text-gray-600 dark:text-riverton-silver hover:bg-gray-200 dark:hover:bg-[#2a2a2a] hover:text-riverton-purple dark:hover:text-white';
			const ic = i.active ? 'w-5 h-5 text-riverton-purple' : 'w-5 h-5 group-hover:text-riverton-purple transition-colors duration-200';
			return '<a href="' + esc( i.url ) + '"' + ( i.active ? ' aria-current="page"' : '' ) + ' class="flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ' + c + '">' + icon( i.icon, ic ) + '<span class="font-medium">' + esc( i.title ) + '</span></a>';
		} ).join( '' );
		const sidebar = '<nav aria-label="Main" class="rb-root rb-sidebar hidden md:flex flex-col w-64 bg-[#f9f9f9] dark:bg-[#1a1a1a] border-r border-gray-200 dark:border-[#2a2a2a] overflow-y-auto transition-colors duration-300">'
			+ '<div class="p-6 flex flex-col items-center border-b border-gray-200 dark:border-[#2a2a2a]"><a href="' + esc( home ) + '">' + logo( 'w-32 h-auto hover:scale-105 transition-transform duration-300', 'Riverton Baseball Logo' ) + '</a></div>'
			+ '<div class="flex-1 py-6 px-4 flex flex-col gap-2">' + links + '</div>'
			+ '<div class="p-4 border-t border-gray-200 dark:border-[#2a2a2a] flex justify-center">' + toggle + '</div></nav>';

		// Headers: phone (logo + toggle) and desktop breadcrumb.
		const cur = items.find( ( i ) => i.active );
		let trail = [];
		if ( cur ) { trail.push( cur.title ); const s = cur.subs.find( ( x ) => x.active ); if ( s ) trail.push( s.title ); }
		else trail.push( document.title.replace( /^DRAFT \(new site\) [–-] /, '' ).split( / [–|] / )[ 0 ] );
		const crumbs = trail.map( ( n, k ) => ( k ? '<span class="text-gray-300 dark:text-gray-600">/</span>' : '' ) + '<span class="' + ( k === trail.length - 1 ? 'text-gray-900 dark:text-white font-bold' : 'text-gray-500 dark:text-gray-400 font-medium' ) + '">' + esc( n ) + '</span>' ).join( '' );
		const headers = '<div class="rb-root"><header class="rb-mhead sticky top-0 z-50 bg-[#f9f9f9]/80 dark:bg-[#1a1a1a]/80 backdrop-blur-md border-b border-gray-200 dark:border-[#2a2a2a] md:hidden transition-colors duration-300">'
			+ '<div class="flex justify-between items-center p-4"><a href="' + esc( home ) + '" class="flex items-center gap-3" aria-label="Riverton Baseball home">' + logo( 'h-8 w-auto transition-transform active:scale-95' ) + '</a>' + toggleSm + '</div></header>'
			+ '<header class="hidden md:flex h-16 items-center justify-between px-8 bg-white dark:bg-riverton-black border-b border-gray-200 dark:border-[#2a2a2a] transition-colors duration-300">'
			+ '<div class="flex items-center gap-2"><span class="text-gray-400 dark:text-gray-500 font-medium">Riverton Baseball</span><span class="text-gray-300 dark:text-gray-600">/</span>' + crumbs + '</div></header></div>';

		const footer = '<div class="rb-root container mx-auto px-4 md:px-8 pb-8 md:pb-12"><footer class="mt-16 pt-8 pb-4 border-t border-gray-200 dark:border-[#2a2a2a] text-center"><p class="text-gray-500 dark:text-riverton-silver text-sm">Riverton Baseball is a member of <a href="https://www.wasatchbaseball.com/" target="_blank" rel="noreferrer noopener" class="text-riverton-purple hover:text-purple-400 font-semibold transition-colors underline decoration-riverton-purple/30 underline-offset-4">Wasatch Baseball League</a>.</p></footer></div>';

		// Phone tab bar and the full-screen "More" menu.
		const tabs = items.filter( ( i ) => i.tab ).sort( ( a, b ) => a.tab - b.tab ).map( ( i ) => {
			const c = i.active ? 'text-riverton-purple bg-riverton-purple/10 scale-110' : 'text-gray-400 dark:text-gray-500 hover:text-riverton-purple dark:hover:text-riverton-purple';
			return '<a href="' + esc( i.url ) + '" class="flex flex-col items-center justify-center w-12 h-12 rounded-xl transition-all duration-300 ' + c + '">' + icon( i.icon, 'w-5 h-5 mb-0.5' ) + '<span class="text-[10px] font-bold leading-none capitalize">' + esc( i.title.split( ' ' )[ 0 ] ) + '</span></a>';
		} ).join( '' );
		const more = items.map( ( i ) => '<a href="' + esc( i.url ) + '" class="flex items-center gap-4 p-4 rounded-2xl bg-gray-50 dark:bg-[#1a1a1a] hover:bg-riverton-purple/5 transition-colors">' + icon( i.icon, 'w-6 h-6 text-riverton-purple' ) + '<span class="text-lg font-bold">' + esc( i.title ) + '</span></a>' ).join( '' );
		const tabbar = '<div class="rb-root"><nav aria-label="Main" class="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/90 dark:bg-[#1a1a1a]/90 backdrop-blur-lg border-t border-gray-200 dark:border-[#2a2a2a] transition-colors duration-300"><div class="flex justify-around items-center h-16 px-4">' + tabs
			+ '<button type="button" data-rb-menu-open aria-expanded="false" class="flex flex-col items-center justify-center w-12 h-12 text-gray-400 dark:text-gray-500">' + icon( 'menu', 'w-6 h-6' ) + '<span class="text-[10px] font-bold leading-none">More</span></button></div></nav>'
			+ '<div data-rb-menu hidden role="dialog" aria-modal="true" aria-label="Site menu" class="fixed inset-0 z-[100] bg-white dark:bg-riverton-black text-gray-900 dark:text-white md:hidden"><div class="flex flex-col h-full">'
			+ '<div class="flex justify-between items-center p-6 border-b border-gray-100 dark:border-[#2a2a2a]">' + logo( 'h-10 w-auto' )
			+ '<button type="button" data-rb-menu-close class="p-2 bg-gray-100 dark:bg-[#2a2a2a] rounded-full" aria-label="Close menu">' + icon( 'x', 'w-6 h-6' ) + '</button></div>'
			+ '<div class="flex-1 overflow-y-auto p-6 flex flex-col gap-4">' + more + '</div>'
			+ '<div class="p-8 text-center border-t border-gray-100 dark:border-[#2a2a2a]"><div class="flex justify-center">' + toggleSm + '</div><p class="mt-4 text-xs text-gray-400">© ' + new Date().getFullYear() + ' Riverton Baseball</p></div></div></div></div>';

		const page = document.querySelector( '.fl-page' ) || document.body;
		page.insertAdjacentHTML( 'afterbegin', headers );
		const content = document.querySelector( '.fl-page-content' );
		( content || page ).insertAdjacentHTML( content ? 'afterend' : 'beforeend', footer );
		document.body.insertAdjacentHTML( 'afterbegin', sidebar );
		document.body.insertAdjacentHTML( 'beforeend', tabbar );
		html.classList.add( 'rb-chrome-ready' );
	} catch ( e ) {
		html.classList.remove( 'rb-chrome' ); // Fall back to the theme's own header and menu.
		if ( window.console ) console.error( 'Riverton chrome', e );
	}
} )();
