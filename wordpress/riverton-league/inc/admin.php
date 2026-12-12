<?php
/**
 * Admin screens: the League menu, League Settings, and the simple edit forms for each list.
 */

defined( 'ABSPATH' ) || exit;

add_action( 'admin_menu', 'riverton_admin_menu' );
function riverton_admin_menu() {
	add_menu_page( 'League', 'League', 'edit_pages', 'riverton-league', 'riverton_settings_page', 'dashicons-awards', 21 );
	add_submenu_page( 'riverton-league', 'League Settings', 'League Settings', 'edit_pages', 'riverton-league', 'riverton_settings_page' );
}

// Editors (not only admins) can save League Settings.
add_filter( 'option_page_capability_riverton_settings', fn() => 'edit_pages' );

add_action( 'admin_init', 'riverton_register_settings' );
function riverton_register_settings() {
	register_setting(
		'riverton_settings',
		'riverton_settings',
		array(
			'type'              => 'array',
			'sanitize_callback' => function ( $in ) {
				$out = array();
				foreach ( riverton_settings_fields() as $key => $f ) {
					$out[ $key ] = riverton_sanitize( isset( $in[ $key ] ) ? $in[ $key ] : '', $f[1] );
				}
				return $out;
			},
		)
	);
}

function riverton_sanitize( $value, $type ) {
	switch ( $type ) {
		case 'checkbox':
			return ! empty( $value );
		case 'url':
			return esc_url_raw( trim( $value ) );
		case 'email':
			return sanitize_email( $value );
		case 'number':
			return '' === trim( (string) $value ) ? '' : (string) intval( $value );
		case 'textarea':
			return sanitize_textarea_field( $value );
		default:
			return sanitize_text_field( $value );
	}
}

function riverton_field_input( $name, $value, $f ) {
	list( $label, $type, $help ) = $f;
	$id = esc_attr( str_replace( array( '[', ']' ), '_', $name ) );
	echo '<tr><th scope="row"><label for="' . $id . '">' . esc_html( $label ) . '</label></th><td>';
	switch ( $type ) {
		case 'checkbox':
			echo '<label><input type="checkbox" id="' . $id . '" name="' . esc_attr( $name ) . '" value="1" ' . checked( (bool) $value, true, false ) . '> ' . esc_html( $label ) . '</label>';
			break;
		case 'textarea':
			echo '<textarea class="large-text" rows="4" id="' . $id . '" name="' . esc_attr( $name ) . '">' . esc_textarea( $value ) . '</textarea>';
			break;
		case 'date_select':
			echo '<select id="' . $id . '" name="' . esc_attr( $name ) . '"><option value="">(none)</option>';
			foreach ( riverton_items( 'rb_date' ) as $d ) {
				echo '<option value="' . esc_attr( $d['slug'] ) . '" ' . selected( $value, $d['slug'], false ) . '>' . esc_html( $d['title'] . ' — ' . $d['date'] ) . '</option>';
			}
			echo '</select>';
			break;
		default:
			$html_type = in_array( $type, array( 'url', 'email', 'number' ), true ) ? $type : 'text';
			echo '<input class="regular-text" type="' . $html_type . '" id="' . $id . '" name="' . esc_attr( $name ) . '" value="' . esc_attr( $value ) . '">';
	}
	if ( $help ) {
		echo '<p class="description">' . esc_html( $help ) . '</p>';
	}
	echo '</td></tr>';
}

function riverton_settings_page() {
	$all = get_option( 'riverton_settings', array() );
	echo '<div class="wrap"><h1>League Settings</h1>';
	echo '<p>These settings are used across the whole site. Dates, divisions, tournaments, sponsors and board members are edited in their own lists in the League menu.</p>';
	echo '<form method="post" action="options.php">';
	settings_fields( 'riverton_settings' );
	echo '<table class="form-table" role="presentation">';
	foreach ( riverton_settings_fields() as $key => $f ) {
		riverton_field_input( 'riverton_settings[' . $key . ']', isset( $all[ $key ] ) ? $all[ $key ] : '', $f );
	}
	echo '</table>';
	submit_button();
	echo '</form>';
	echo '<h2>Words you can use in page text</h2><p>Type these anywhere in a page and the site fills them in:</p><ul style="list-style:disc;padding-left:20px">';
	foreach ( riverton_shortcode_help() as $code => $what ) {
		echo '<li><code>' . esc_html( $code ) . '</code> — ' . esc_html( $what ) . '</li>';
	}
	echo '</ul></div>';
}

// Field boxes on each list's edit screen.
add_action(
	'add_meta_boxes',
	function () {
		foreach ( riverton_fields() as $type => $fields ) {
			add_meta_box( 'riverton_fields', 'Details', 'riverton_meta_box', $type, 'normal', 'high' );
		}
	}
);

function riverton_meta_box( $post ) {
	wp_nonce_field( 'riverton_save', 'riverton_nonce' );
	echo '<table class="form-table" role="presentation">';
	foreach ( riverton_fields()[ $post->post_type ] as $key => $f ) {
		riverton_field_input( 'riverton[' . $key . ']', get_post_meta( $post->ID, $key, true ), $f );
	}
	echo '</table>';
	if ( 'rb_date' === $post->post_type ) {
		echo '<p class="description">The address name (slug) of a few dates is used by the site, so don\'t change it: open-registration, tryouts, opening-week.</p>';
	}
	echo '<p class="description">Use the <strong>Order</strong> box on the right to set where this appears in its list (lower numbers first).</p>';
}

add_action(
	'save_post',
	function ( $post_id, $post ) {
		if ( ! isset( riverton_fields()[ $post->post_type ] ) || ! isset( $_POST['riverton_nonce'] ) ) {
			return;
		}
		if ( ! wp_verify_nonce( sanitize_key( $_POST['riverton_nonce'] ), 'riverton_save' ) || ! current_user_can( 'edit_post', $post_id ) ) {
			return;
		}
		$in = isset( $_POST['riverton'] ) ? wp_unslash( (array) $_POST['riverton'] ) : array();
		foreach ( riverton_fields()[ $post->post_type ] as $key => $f ) {
			update_post_meta( $post_id, $key, riverton_sanitize( isset( $in[ $key ] ) ? $in[ $key ] : '', $f[1] ) );
		}
	},
	10,
	2
);

// List columns, so each list reads like a table.
foreach ( array( 'rb_date', 'rb_division', 'rb_tournament', 'rb_sponsor', 'rb_board' ) as $riverton_type ) {
	add_filter(
		"manage_{$riverton_type}_posts_columns",
		function ( $cols ) use ( $riverton_type ) {
			$keep = array(
				'cb'    => $cols['cb'],
				'title' => $cols['title'],
			);
			$show = array(
				'rb_date'       => array( 'date', 'desc', 'show_on_home' ),
				'rb_division'   => array( 'min_age', 'max_age', 'pitch_max' ),
				'rb_tournament' => array( 'date_slug', 'location', 'cost' ),
				'rb_sponsor'    => array( 'website', 'show_on_home' ),
				'rb_board'      => array( 'role', 'email' ),
			)[ $riverton_type ];
			foreach ( $show as $key ) {
				$keep[ 'rb_' . $key ] = riverton_fields()[ $riverton_type ][ $key ][0];
			}
			$keep['rb_order'] = 'Order';
			return $keep;
		}
	);
	add_action(
		"manage_{$riverton_type}_posts_custom_column",
		function ( $col, $post_id ) {
			if ( 'rb_order' === $col ) {
				echo (int) get_post_field( 'menu_order', $post_id );
				return;
			}
			$v = get_post_meta( $post_id, substr( $col, 3 ), true );
			echo 'rb_show_on_home' === $col ? ( $v ? 'Yes' : '—' ) : esc_html( $v );
		},
		10,
		2
	);
	add_action(
		'pre_get_posts',
		function ( $q ) use ( $riverton_type ) {
			if ( is_admin() && $q->is_main_query() && $q->get( 'post_type' ) === $riverton_type && ! $q->get( 'orderby' ) ) {
				$q->set( 'orderby', array( 'menu_order' => 'ASC', 'ID' => 'ASC' ) );
			}
		}
	);
}

// Page sidebar icon and phone tab bar choice for each page.
add_action(
	'init',
	function () {
		register_post_meta( 'page', 'rb_icon', array( 'type' => 'string', 'single' => true, 'show_in_rest' => true, 'auth_callback' => fn() => current_user_can( 'edit_pages' ) ) );
		register_post_meta( 'page', 'rb_tab_bar', array( 'type' => 'boolean', 'single' => true, 'show_in_rest' => true, 'auth_callback' => fn() => current_user_can( 'edit_pages' ) ) );
		register_post_meta( 'page', 'rb_section_label', array( 'type' => 'string', 'single' => true, 'show_in_rest' => true, 'auth_callback' => fn() => current_user_can( 'edit_pages' ) ) );
		register_post_meta( 'page', 'rb_section_icon', array( 'type' => 'string', 'single' => true, 'show_in_rest' => true, 'auth_callback' => fn() => current_user_can( 'edit_pages' ) ) );
		register_post_meta( 'page', 'rb_hide_in_menu', array( 'type' => 'boolean', 'single' => true, 'show_in_rest' => true, 'auth_callback' => fn() => current_user_can( 'edit_pages' ) ) );
	}
);

// The "Menu" box in the page editor's sidebar.
add_action(
	'enqueue_block_editor_assets',
	function () {
		if ( 'page' !== get_current_screen()->post_type ) {
			return;
		}
		wp_enqueue_script( 'riverton-page-menu', RIVERTON_LEAGUE_URL . 'assets/page-menu.js', array( 'wp-plugins', 'wp-editor', 'wp-element', 'wp-components', 'wp-core-data', 'wp-data' ), RIVERTON_LEAGUE_VERSION, true );
		wp_add_inline_script( 'riverton-page-menu', 'window.RIVERTON_ICONS = ' . wp_json_encode( riverton_icon_names() ) . ';', 'before' );
	}
);
