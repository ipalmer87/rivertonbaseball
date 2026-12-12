<?php
/**
 * Icons (Lucide, ISC license) as inline SVG.
 */

defined( 'ABSPATH' ) || exit;

/** List of available icon names, for the icon pickers. */
function riverton_icon_names() {
	$names = array();
	foreach ( glob( RIVERTON_LEAGUE_DIR . 'icons/*.svg' ) as $f ) {
		$names[] = basename( $f, '.svg' );
	}
	return $names;
}

/**
 * Inline SVG for an icon. $class goes on the <svg>. $stroke overrides the stroke width.
 */
function riverton_icon( $name, $class = '', $stroke = null ) {
	static $cache = array();
	$name = sanitize_key( $name );
	if ( ! isset( $cache[ $name ] ) ) {
		$file           = RIVERTON_LEAGUE_DIR . 'icons/' . $name . '.svg';
		$cache[ $name ] = file_exists( $file ) ? file_get_contents( $file ) : '';
		$cache[ $name ] = preg_replace( array( '/<!--.*?-->/s', '/\s*class="[^"]*"/', '/\s*(width|height)="24"/' ), '', $cache[ $name ] );
		$cache[ $name ] = preg_replace( '/\s+/', ' ', trim( $cache[ $name ] ) );
	}
	if ( ! $cache[ $name ] ) {
		return '';
	}
	$attrs = ' class="' . esc_attr( trim( 'rb-icon ' . $class ) ) . '" aria-hidden="true" focusable="false"';
	$svg   = preg_replace( '/^<svg/', '<svg' . $attrs, $cache[ $name ] );
	if ( null !== $stroke ) {
		$svg = preg_replace( '/stroke-width="[^"]*"/', 'stroke-width="' . esc_attr( $stroke ) . '"', $svg, 1 );
	}
	return $svg;
}
