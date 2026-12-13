<?php
/**
 * Site layout blocks: sidebar, header, phone tab bar, section menu.
 * The menu lists the site's top-level published pages: Home first, then A to Z.
 * Each page's icon and phone-tab-bar choice are in the page's "Menu" box.
 */

defined( 'ABSPATH' ) || exit;

/** Logo addresses for light and dark mode. The theme supplies them; a Site Logo set in WordPress wins for light mode. */
function riverton_logos() {
	$logos = apply_filters( 'riverton_logos', array( 'light' => '', 'dark' => '' ) );
	$id    = get_theme_mod( 'custom_logo' );
	if ( $id ) {
		$logos['light'] = wp_get_attachment_image_url( $id, 'medium' );
	}
	return $logos;
}

function riverton_logo_img( $class, $alt = 'Riverton Baseball' ) {
	$l = riverton_logos();
	return '<img src="' . esc_url( $l['light'] ) . '" alt="' . esc_attr( $alt ) . '" class="dark:hidden ' . esc_attr( $class ) . '">'
		. '<img src="' . esc_url( $l['dark'] ? $l['dark'] : $l['light'] ) . '" alt="' . esc_attr( $alt ) . '" class="hidden dark:block ' . esc_attr( $class ) . '">';
}

/** Menu items: [title, url, icon, active, tab_bar]. */
function riverton_nav_items() {
	$front = (int) get_option( 'page_on_front' );
	$pages = get_pages(
		array(
			'parent'      => 0,
			'post_status' => 'publish',
			'sort_column' => 'post_title',
		)
	);
	$current   = get_queried_object_id();
	$ancestors = $current ? array_merge( array( $current ), get_post_ancestors( $current ) ) : array();
	$items     = array();
	foreach ( $pages as $p ) {
		if ( get_post_meta( $p->ID, 'rb_hide_in_menu', true ) ) {
			continue;
		}
		$item = array(
			'title'  => $p->ID === $front ? 'Home' : get_the_title( $p ),
			'url'    => get_permalink( $p ),
			'icon'   => get_post_meta( $p->ID, 'rb_icon', true ) ? get_post_meta( $p->ID, 'rb_icon', true ) : ( $p->ID === $front ? 'house' : 'file-text' ),
			'active' => in_array( $p->ID, $ancestors, true ) && ! is_404(),
			'tab'    => (bool) get_post_meta( $p->ID, 'rb_tab_bar', true ),
			'order'  => (int) $p->menu_order,
		);
		if ( $p->ID === $front ) {
			array_unshift( $items, $item );
		} else {
			$items[] = $item;
		}
	}
	return $items;
}

function riverton_theme_toggle() {
	return '<button type="button" data-rb-theme-toggle class="p-2 rounded-lg transition-colors hover:bg-gray-200 dark:hover:bg-[#2a2a2a] text-riverton-silver hover:text-riverton-purple dark:hover:text-white" aria-label="Switch between light and dark mode" title="Switch between light and dark mode">'
		. riverton_icon( 'moon', 'w-5 h-5 dark:hidden transition-transform hover:rotate-12' ) . riverton_icon( 'sun', 'w-5 h-5 hidden dark:block transition-transform hover:rotate-90' ) . '</button>';
}

function riverton_render_site_sidebar( $a ) {
	$links = '';
	foreach ( riverton_nav_items() as $i ) {
		$cls    = $i['active']
			? 'bg-riverton-purple/10 dark:bg-riverton-purple/20 text-riverton-purple border border-riverton-purple/20 dark:border-riverton-purple/30 shadow-[0_0_15px_rgba(88,44,131,0.1)] dark:shadow-[0_0_15px_rgba(88,44,131,0.2)]'
			: 'text-gray-600 dark:text-riverton-silver hover:bg-gray-200 dark:hover:bg-[#2a2a2a] hover:text-riverton-purple dark:hover:text-white';
		$icls   = $i['active'] ? 'w-5 h-5 text-riverton-purple' : 'w-5 h-5 group-hover:text-riverton-purple transition-colors duration-200';
		$links .= '<a href="' . esc_url( $i['url'] ) . '"' . ( $i['active'] ? ' aria-current="page"' : '' ) . ' class="flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 group ' . $cls . '">' . riverton_icon( $i['icon'], $icls ) . '<span class="font-medium">' . esc_html( $i['title'] ) . '</span></a>';
	}
	return '<nav aria-label="Main" class="' . riverton_cls( $a, 'hidden md:flex flex-col w-64 shrink-0 bg-[#f9f9f9] dark:bg-[#1a1a1a] border-r border-gray-200 dark:border-[#2a2a2a] sticky top-0 h-screen overflow-y-auto transition-colors duration-300' ) . '">'
		. '<div class="p-6 flex flex-col items-center border-b border-gray-200 dark:border-[#2a2a2a]"><a href="' . esc_url( home_url( '/' ) ) . '">' . riverton_logo_img( 'w-32 h-auto hover:scale-105 transition-transform duration-300', 'Riverton Baseball Logo' ) . '</a></div>'
		. '<div class="flex-1 py-6 px-4 space-y-2">' . $links . '</div>'
		. '<div class="p-4 border-t border-gray-200 dark:border-[#2a2a2a] flex justify-center">' . riverton_theme_toggle() . '</div></nav>';
}

/** Breadcrumb trail for the current page, e.g. ["About Us", "Umpires"]. */
function riverton_trail() {
	if ( is_404() ) {
		return array( 'Page Not Found' );
	}
	if ( is_front_page() ) {
		return array( 'Home' );
	}
	$id = get_queried_object_id();
	if ( ! $id ) {
		return array( wp_get_document_title() );
	}
	$trail = array();
	foreach ( array_reverse( get_post_ancestors( $id ) ) as $anc ) {
		$trail[] = get_the_title( $anc );
	}
	$trail[] = get_the_title( $id );
	return $trail;
}

function riverton_render_site_header( $a ) {
	$crumbs = '';
	$trail  = riverton_trail();
	foreach ( $trail as $n => $name ) {
		if ( $n > 0 ) {
			$crumbs .= '<span class="text-gray-300 dark:text-gray-600">/</span>';
		}
		$last    = count( $trail ) - 1 === $n;
		$crumbs .= '<span class="' . ( $last ? 'text-gray-900 dark:text-white font-bold' : 'text-gray-500 dark:text-gray-400 font-medium' ) . '">' . esc_html( $name ) . '</span>';
	}
	return '<header class="' . riverton_cls( $a, 'sticky top-0 z-50 bg-[#f9f9f9]/80 dark:bg-[#1a1a1a]/80 backdrop-blur-md border-b border-gray-200 dark:border-[#2a2a2a] md:hidden transition-colors duration-300' ) . '">'
		. '<div class="flex justify-between items-center p-4"><a href="' . esc_url( home_url( '/' ) ) . '" class="flex items-center space-x-3" aria-label="Riverton Baseball home">' . riverton_logo_img( 'h-8 w-auto transition-transform active:scale-95' ) . '</a>' . riverton_theme_toggle() . '</div></header>'
		. '<header class="hidden md:flex h-16 items-center justify-between px-8 bg-white dark:bg-riverton-black border-b border-gray-200 dark:border-[#2a2a2a] transition-colors duration-300">'
		. '<div class="flex items-center space-x-2"><span class="text-gray-400 dark:text-gray-500 font-medium">Riverton Baseball</span><span class="text-gray-300 dark:text-gray-600">/</span>' . $crumbs . '</div></header>';
}

function riverton_render_site_tabbar( $a ) {
	$items = riverton_nav_items();
	$tabs  = array_values( array_filter( $items, fn( $i ) => $i['tab'] ) );
	usort( $tabs, fn( $x, $y ) => $x['order'] <=> $y['order'] );
	$out = '';
	foreach ( $tabs as $i ) {
		$words = explode( ' ', $i['title'] );
		$cls   = $i['active'] ? 'text-riverton-purple bg-riverton-purple/10 scale-110' : 'text-gray-400 dark:text-gray-500 hover:text-riverton-purple dark:hover:text-riverton-purple';
		$out  .= '<a href="' . esc_url( $i['url'] ) . '" class="flex flex-col items-center justify-center w-12 h-12 rounded-xl transition-all duration-300 ' . $cls . '">' . riverton_icon( $i['icon'], 'w-5 h-5 mb-0.5' ) . '<span class="text-[10px] font-bold leading-none capitalize">' . esc_html( $words[0] ) . '</span></a>';
	}
	$more = '';
	foreach ( $items as $i ) {
		$more .= '<a href="' . esc_url( $i['url'] ) . '" class="flex items-center space-x-4 p-4 rounded-2xl bg-gray-50 dark:bg-[#1a1a1a] hover:bg-riverton-purple/5 transition-colors">' . riverton_icon( $i['icon'], 'w-6 h-6 text-riverton-purple' ) . '<span class="text-lg font-bold">' . esc_html( $i['title'] ) . '</span></a>';
	}
	return '<nav aria-label="Main" class="' . riverton_cls( $a, 'md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/90 dark:bg-[#1a1a1a]/90 backdrop-blur-lg border-t border-gray-200 dark:border-[#2a2a2a] transition-colors duration-300' ) . '"><div class="flex justify-around items-center h-16 px-4">' . $out
		. '<button type="button" data-rb-menu-open aria-expanded="false" class="flex flex-col items-center justify-center w-12 h-12 text-gray-400 dark:text-gray-500">' . riverton_icon( 'menu', 'w-6 h-6' ) . '<span class="text-[10px] font-bold leading-none">More</span></button></div></nav>'
		. '<div data-rb-menu hidden role="dialog" aria-modal="true" aria-label="Site menu" class="fixed inset-0 z-[100] bg-white dark:bg-riverton-black md:hidden"><div class="flex flex-col h-full">'
		. '<div class="flex justify-between items-center p-6 border-b border-gray-100 dark:border-[#2a2a2a]">' . riverton_logo_img( 'h-10 w-auto' )
		. '<button type="button" data-rb-menu-close class="p-2 bg-gray-100 dark:bg-[#2a2a2a] rounded-full" aria-label="Close menu">' . riverton_icon( 'x', 'w-6 h-6' ) . '</button></div>'
		. '<div class="flex-1 overflow-y-auto p-6 space-y-4">' . $more . '</div>'
		. '<div class="p-8 text-center border-t border-gray-100 dark:border-[#2a2a2a]">' . riverton_theme_toggle() . '<p class="mt-4 text-xs text-gray-400">© ' . esc_html( wp_date( 'Y' ) ) . ' Riverton Baseball</p></div></div></div>';
}

/** Menu of a section: the top page and its child pages (About Us hub). */
function riverton_render_section_nav( $a ) {
	$id = get_queried_object_id();
	if ( ! $id ) {
		return '';
	}
	$anc  = get_post_ancestors( $id );
	$top  = $anc ? end( $anc ) : $id;
	$kids = get_pages( array( 'parent' => $top, 'sort_column' => 'menu_order,post_title', 'post_status' => 'publish' ) );
	$list = array_merge( array( get_post( $top ) ), $kids );
	$out  = '';
	foreach ( $list as $p ) {
		$active = $p->ID === $id;
		$label  = $p->ID === $top && get_post_meta( $top, 'rb_section_label', true ) ? get_post_meta( $top, 'rb_section_label', true ) : get_the_title( $p );
		$icon   = get_post_meta( $p->ID, $p->ID === $top ? 'rb_section_icon' : 'rb_icon', true );
		$out   .= '<a href="' . esc_url( get_permalink( $p ) ) . '"' . ( $active ? ' aria-current="page"' : '' ) . ' class="flex items-center gap-3 px-4 py-3 rounded-xl transition-all ' . ( $active ? 'bg-riverton-purple text-white shadow-lg' : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-[#1a1a1a] hover:text-gray-900 dark:hover:text-white' ) . '">'
			. riverton_icon( $icon ? $icon : 'file-text', 'w-5 h-5' ) . '<span class="font-semibold">' . esc_html( $label ) . '</span></a>';
	}
	return '<div class="' . riverton_cls( $a, 'w-full md:w-64 shrink-0' ) . '"><div class="sticky top-24 space-y-2"><h3 class="text-sm font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-4 px-4">' . esc_html( riverton_attr( $a, 'heading', get_the_title( $top ) . ' Hub' ) ) . '</h3>' . $out . '</div></div>';
}

// Browser tab titles like "Registration | Riverton Baseball", and just the site name on Home.
add_filter( 'document_title_separator', fn() => '|' );
add_filter(
	'document_title_parts',
	function ( $parts ) {
		unset( $parts['tagline'] );
		return $parts;
	}
);
