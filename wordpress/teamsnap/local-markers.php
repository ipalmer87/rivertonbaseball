<?php
/**
 * Local build helper only (copied into the local test site's mu-plugins, never installed on the live site).
 * Marks the values that come from the League lists so the TeamSnap pages can fill them from the
 * shared "League Lists" module: dates in sentences, the season, the home dates card and sponsor lists.
 */
add_filter(
	'do_shortcode_tag',
	function ( $out, $tag, $attr ) {
		$by_slug = function ( $slug ) {
			$d = function_exists( 'riverton_date' ) ? riverton_date( $slug ) : null;
			return $d ? $d['title'] : $slug;
		};
		$map = array(
			'season'             => array( 'season', '' ),
			'registration_year'  => array( 'registration-year', '' ),
			'registration_opens' => array( 'date', $by_slug( 'open-registration' ), 'a date TBA' ),
			'tryouts_date'       => array( 'date', $by_slug( 'tryouts' ), 'dates TBA' ),
			'games_begin'        => array( 'games-begin', $by_slug( 'opening-week' ) ),
		);
		if ( 'rb_date' === $tag && ! empty( $attr['key'] ) ) {
			$map['rb_date'] = array( 'date', $by_slug( $attr['key'] ) );
		}
		if ( ! isset( $map[ $tag ] ) ) {
			return $out;
		}
		$m = $map[ $tag ];
		return '<span data-rb-token="' . esc_attr( $m[0] ) . '" data-rb-key="' . esc_attr( $m[1] ) . '"' . ( isset( $m[2] ) ? ' data-rb-tba="' . esc_attr( $m[2] ) . '"' : '' ) . '>' . $out . '</span>';
	},
	10,
	3
);
add_filter(
	'render_block',
	function ( $html, $block ) {
		$lists = array(
			'riverton/important-dates' => 'dates-home',
			'riverton/sponsors'        => ( isset( $block['attrs']['variant'] ) && 'full' === $block['attrs']['variant'] ) ? 'sponsors-full' : 'sponsors-logos',
		);
		if ( isset( $lists[ $block['blockName'] ] ) ) {
			return '<div class="contents" data-rb-list="' . $lists[ $block['blockName'] ] . '">' . $html . '</div>';
		}
		return $html;
	},
	30,
	2
);
