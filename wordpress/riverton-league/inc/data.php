<?php
/**
 * League data: post types, their fields, and helpers that read them.
 */

defined( 'ABSPATH' ) || exit;

/**
 * The fields of each league list. Each field: key => [label, type, help].
 * Types: text, textarea, url, email, number, checkbox, yesno, date_select.
 */
function riverton_fields() {
	return array(
		'rb_date'       => array(
			'date'         => array( 'Date', 'text', 'Free text, e.g. 4/5/2027, 3/12 – 3/13/2027 or TBA. Use TBA for any date you don\'t know yet.' ),
			'desc'         => array( 'Description', 'text', 'One short line shown under the title.' ),
			'show_on_home' => array( 'Show on Home page', 'checkbox', 'List this date in the Special Dates panel on the Home page.' ),
		),
		'rb_division'   => array(
			'short_name'   => array( 'Short name', 'text', 'Used in the pitch count table, calculator and division matrix, e.g. PeeWee. Leave empty for divisions without pitching.' ),
			'min_age'      => array( 'Youngest league age', 'number', 'League age = age on April 30 of the season year.' ),
			'max_age'      => array( 'Oldest league age', 'number', '' ),
			'pitch_max'    => array( 'Pitch count: daily max', 'number', 'Leave the three pitch fields empty for divisions without kid pitch.' ),
			'pitch_r0'     => array( 'Pitch count: most pitches with 0 days rest', 'number', 'e.g. 19 means 1-19 pitches need no rest.' ),
			'pitch_r1'     => array( 'Pitch count: most pitches with 1 day rest', 'number', 'e.g. 35 means 20-35 pitches need 1 day. More than this needs 2 days.' ),
			'bases'        => array( 'Matrix: bases', 'text', 'Division Matrix on the Rules page. Type Yes or No to show a check or an X.' ),
			'mound'        => array( 'Matrix: mound', 'text', '' ),
			'innings'      => array( 'Matrix: innings', 'text', '' ),
			'runs'         => array( 'Matrix: runs', 'text', '' ),
			'drop3'        => array( 'Matrix: drop 3rd', 'text', '' ),
			'lead'         => array( 'Matrix: lead offs', 'text', '' ),
			'balks'        => array( 'Matrix: balks', 'text', '' ),
			'slash'        => array( 'Matrix: slash', 'text', '' ),
			'speed_up'     => array( 'Matrix: speed up', 'text', '' ),
			'metal'        => array( 'Matrix: metal cleats', 'text', '' ),
			'gc_widget_id' => array( 'GameChanger widget ID', 'text', 'For the View Schedule button. Buttons show only when "Show GameChanger buttons" is on in League Settings.' ),
			'gc_org_id'    => array( 'GameChanger organization ID', 'text', '' ),
		),
		'rb_tournament' => array(
			'date_slug' => array( 'Date', 'date_select', 'Pick the matching Important Date, so the date is only typed once.' ),
			'location'  => array( 'Location', 'text', '' ),
			'cost'      => array( 'Cost', 'text', 'e.g. $375. Leave empty to hide the price tag.' ),
			'details'   => array( 'Details', 'textarea', '' ),
			'link'      => array( 'Register / Details link', 'url', 'The button shows only when a link is filled in.' ),
		),
		'rb_sponsor'    => array(
			'website'      => array( 'Website', 'url', '' ),
			'description'  => array( 'Description', 'textarea', 'Shown on the Sponsors page.' ),
			'show_on_home' => array( 'Show logo on Home page', 'checkbox', '' ),
		),
		'rb_board'      => array(
			'role'  => array( 'Role', 'text', 'e.g. League President. Can be empty.' ),
			'email' => array( 'Email', 'email', '' ),
		),
	);
}

add_action( 'init', 'riverton_register_post_types' );
function riverton_register_post_types() {
	$types = array(
		'rb_date'       => array( 'Important Dates', 'Important Date', 'calendar-alt', 'Title' ),
		'rb_division'   => array( 'Divisions', 'Division', 'groups', 'Division name' ),
		'rb_tournament' => array( 'Tournaments', 'Tournament', 'awards', 'Tournament name' ),
		'rb_sponsor'    => array( 'Sponsors', 'Sponsor', 'heart', 'Sponsor name' ),
		'rb_board'      => array( 'Board Members', 'Board Member', 'id', 'Name' ),
	);
	foreach ( $types as $type => $t ) {
		$supports = array( 'title', 'page-attributes' );
		if ( 'rb_sponsor' === $type ) {
			$supports[] = 'thumbnail';
		}
		register_post_type(
			$type,
			array(
				'labels'       => array(
					'name'               => $t[0],
					'singular_name'      => $t[1],
					'add_new_item'       => 'Add ' . $t[1],
					'edit_item'          => 'Edit ' . $t[1],
					'new_item'           => 'New ' . $t[1],
					'search_items'       => 'Search ' . $t[0],
					'not_found'          => 'None yet',
					'all_items'          => $t[0],
					'featured_image'     => 'Logo',
					'set_featured_image' => 'Set logo',
				),
				'public'       => false,
				'show_ui'      => true,
				'show_in_menu' => 'riverton-league',
				'show_in_rest' => true,
				'supports'     => $supports,
				'menu_icon'    => 'dashicons-' . $t[2],
				'capability_type' => 'page',
				'map_meta_cap' => true,
			)
		);
		foreach ( riverton_fields()[ $type ] as $key => $f ) {
			register_post_meta(
				$type,
				$key,
				array(
					'type'          => 'checkbox' === $f[1] ? 'boolean' : 'string',
					'single'        => true,
					'show_in_rest'  => true,
					'auth_callback' => function () {
						return current_user_can( 'edit_pages' );
					},
				)
			);
		}
	}
}

// Simple forms (title + fields) instead of the block editor for the league lists.
add_filter(
	'use_block_editor_for_post_type',
	function ( $use, $type ) {
		return isset( riverton_fields()[ $type ] ) ? false : $use;
	},
	10,
	2
);

/** All published entries of a list, in the order set by their Order number. */
function riverton_items( $type ) {
	static $cache = array();
	if ( isset( $cache[ $type ] ) ) {
		return $cache[ $type ];
	}
	$posts = get_posts(
		array(
			'post_type'   => $type,
			'post_status' => 'publish',
			'numberposts' => -1,
			'orderby'     => array( 'menu_order' => 'ASC', 'ID' => 'ASC' ),
		)
	);
	$items = array();
	foreach ( $posts as $p ) {
		$item = array(
			'id'    => $p->ID,
			'slug'  => $p->post_name,
			'title' => get_the_title( $p ),
		);
		foreach ( riverton_fields()[ $type ] as $key => $f ) {
			$v            = get_post_meta( $p->ID, $key, true );
			$item[ $key ] = 'checkbox' === $f[1] ? (bool) $v : (string) $v;
		}
		if ( 'rb_sponsor' === $type ) {
			$item['logo'] = get_the_post_thumbnail_url( $p, 'full' );
		}
		$items[] = $item;
	}
	$cache[ $type ] = $items;
	return $items;
}

/** One Important Date by its slug (e.g. opening-week), or null. */
function riverton_date( $slug ) {
	foreach ( riverton_items( 'rb_date' ) as $d ) {
		if ( $d['slug'] === $slug ) {
			return $d;
		}
	}
	return null;
}

function riverton_is_tba( $value ) {
	return in_array( strtoupper( trim( (string) $value ) ), array( '', 'TBA', 'TBD' ), true );
}

/** League Settings (Season year, links, contact email, switches). */
function riverton_settings_fields() {
	return array(
		'season'            => array( 'Season year', 'text', 'Shown in headings across the site, e.g. "2027 Season".' ),
		'registration_link' => array( 'Spring registration link', 'url', 'Paste the TeamSnap registration form link when registration opens. Until then the Registration page shows "Registration opens <date>".' ),
		'umpire_link'       => array( 'Umpire registration link', 'url', 'While empty, the Umpires page shows "Coming Soon".' ),
		'contact_email'     => array( 'Contact email', 'email', 'General inquiries address on the Contact Us page.' ),
		'show_gamechanger'  => array( 'Show GameChanger buttons', 'checkbox', 'Turn on once each division has this season\'s GameChanger IDs.' ),
	);
}

function riverton_setting( $key ) {
	$all = get_option( 'riverton_settings', array() );
	return isset( $all[ $key ] ) ? $all[ $key ] : '';
}
