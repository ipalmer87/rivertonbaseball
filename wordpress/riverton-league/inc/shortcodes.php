<?php
/**
 * Words editors can type in page text, filled in from League Settings and Important Dates.
 */

defined( 'ABSPATH' ) || exit;

function riverton_shortcode_help() {
	return array(
		'[season]'                => 'the season year from League Settings',
		'[registration_year]'     => 'the season people are registering for (next year from July on)',
		'[registration_opens]'    => 'the Open Registration date, or "a date TBA"',
		'[tryouts_date]'          => 'the Tryouts date, or "dates TBA"',
		'[games_begin]'           => '"on 4/5/2027" from the Games Begin date, or "in early April (exact date TBA)"',
		'[rb_date key="tryouts"]' => 'any Important Date by its address name; add field="title" or field="desc" for those',
	);
}

add_action(
	'init',
	function () {
		add_shortcode( 'season', fn() => esc_html( riverton_setting( 'season' ) ) );
		add_shortcode( 'registration_year', fn() => esc_html( riverton_registration_year() ) );
		add_shortcode(
			'registration_opens',
			function () {
				$d = riverton_date( 'open-registration' );
				return esc_html( ! $d || riverton_is_tba( $d['date'] ) ? 'a date TBA' : $d['date'] );
			}
		);
		add_shortcode(
			'tryouts_date',
			function () {
				$d = riverton_date( 'tryouts' );
				return esc_html( ! $d || riverton_is_tba( $d['date'] ) ? 'dates TBA' : $d['date'] );
			}
		);
		add_shortcode( 'games_begin', fn() => esc_html( riverton_games_begin() ) );
		add_shortcode(
			'rb_date',
			function ( $atts ) {
				$atts = shortcode_atts( array( 'key' => '', 'field' => 'date' ), $atts );
				$d    = riverton_date( $atts['key'] );
				return $d && isset( $d[ $atts['field'] ] ) ? esc_html( $d[ $atts['field'] ] ) : '';
			}
		);
		// [rb_if_setting key="umpire_link"]shown when set[/rb_if_setting], add not="1" for the opposite.
		add_shortcode(
			'rb_if_setting',
			function ( $atts, $content = '' ) {
				$atts = shortcode_atts( array( 'key' => '', 'not' => '' ), $atts );
				$has  = (bool) riverton_setting( $atts['key'] );
				return ( $atts['not'] ? ! $has : $has ) ? do_shortcode( $content ) : '';
			}
		);
	}
);

/** Registration for next spring opens over the summer, so July onward targets next year's season. */
function riverton_registration_year() {
	$y = (int) wp_date( 'Y' );
	return (int) wp_date( 'n' ) >= 7 ? $y + 1 : $y;
}

function riverton_games_begin() {
	$d = riverton_date( 'opening-week' );
	return ! $d || riverton_is_tba( $d['date'] ) ? 'in early April (exact date TBA)' : 'on ' . $d['date'];
}

// Shortcodes also work inside headings and other blocks' text, and in block titles.
add_filter( 'render_block', fn( $html ) => false !== strpos( $html, '[' ) ? do_shortcode( $html ) : $html, 20 );
