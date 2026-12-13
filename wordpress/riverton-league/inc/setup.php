<?php
/**
 * One-click setup: creates the pages, fills the league lists from the old site's data,
 * uploads the images, and sets Home as the front page.
 * Run it from League > Set Up Site, or with WP-CLI: wp riverton setup
 */

defined( 'ABSPATH' ) || exit;

/** The site's pages: slug => [title, content file, icon, phone tab position, parent slug, template, extra meta]. */
function riverton_page_defs() {
	return array(
		'home'          => array( 'Home', 'home', 'house', 1 ),
		'about'         => array( 'About Us', 'about', 'info', 0, '', 'page-section', array( 'rb_section_label' => 'Board Members', 'rb_section_icon' => 'users' ) ),
		'umpires'       => array( 'Umpires', 'about-umpires', 'navigation', 0, 'about', 'page-section' ),
		'fields'        => array( 'Field Locations', 'about-fields', 'map-pin', 0, 'about', 'page-section' ),
		'contact'       => array( 'Contact Us', 'about-contact', 'mail', 0, 'about', 'page-section' ),
		'aaacentral'    => array( 'AAA Central', 'aaacentral', 'map-pin', 0, '', '', array( 'rb_hide_in_menu' => true ) ),
		'free-agents'   => array( 'Free Agents', 'aaacentral-free-agents', 'user-plus', 0, 'aaacentral' ),
		'tryouts'       => array( 'Team Tryouts', 'aaacentral-tryouts', 'users', 0, 'aaacentral' ),
		'coachs-corner' => array( "Coach's Corner", 'coachs-corner', 'graduation-cap', 0 ),
		'divisions'     => array( 'Divisions', 'divisions', 'users', 4 ),
		'faq'           => array( 'FAQ', 'faq', 'circle-question-mark', 3 ),
		'registration'  => array( 'Registration', 'registration', 'clipboard-list', 0 ),
		'rules'         => array( 'Rules', 'rules', 'book-open', 2 ),
		'social-media'  => array( 'Social Media', 'social-media', 'share-2', 0 ),
		'sponsors'      => array( 'Sponsors', 'sponsors', 'handshake', 0 ),
		'tournament'    => array( 'Tournaments', 'tournament', 'trophy', 0 ),
	);
}

add_action(
	'admin_menu',
	function () {
		add_submenu_page( 'riverton-league', 'Set Up Site', 'Set Up Site', 'manage_options', 'riverton-setup', 'riverton_setup_page' );
	},
	20
);

function riverton_setup_page() {
	echo '<div class="wrap"><h1>Set Up Site</h1>';
	if ( isset( $_POST['riverton_setup'] ) && check_admin_referer( 'riverton_setup' ) ) {
		$log = riverton_run_setup( ! empty( $_POST['riverton_replace_pages'] ), ! empty( $_POST['riverton_trash_old'] ) );
		echo '<div class="notice notice-success"><p><strong>Done.</strong></p><ul style="list-style:disc;padding-left:20px">';
		foreach ( $log as $line ) {
			echo '<li>' . esc_html( $line ) . '</li>';
		}
		echo '</ul></div>';
	}
	echo '<p>This creates the site\'s pages, fills the League lists (dates, divisions, tournaments, sponsors, board members) with the current information, uploads the images, and makes Home the front page.</p>';
	echo '<p>It is safe to run again: lists that already have entries are left alone, and existing pages are kept unless you tick the box below.</p>';
	echo '<form method="post">';
	wp_nonce_field( 'riverton_setup' );
	echo '<p><label><input type="checkbox" name="riverton_replace_pages" value="1"> Replace the content of existing pages with the starting content</label></p>';
	echo '<p><label><input type="checkbox" name="riverton_trash_old" value="1"> Move every other page (from the old site) to the Trash, so only the new pages show in the menu. Trashed pages can be restored for 30 days.</label></p>';
	submit_button( 'Set up site', 'primary', 'riverton_setup' );
	echo '</form></div>';
}

function riverton_run_setup( $replace_pages = false, $trash_old = false ) {
	$log  = array();
	$seed = json_decode( file_get_contents( RIVERTON_LEAGUE_DIR . 'seed/league-data.json' ), true );

	// League Settings.
	if ( ! get_option( 'riverton_settings' ) ) {
		update_option( 'riverton_settings', $seed['settings'] );
		$log[] = 'League Settings filled in.';
	}

	// Images.
	$media = riverton_setup_images();
	$log[] = count( $media ) . ' images in the Media Library.';

	// League lists.
	$lists = array(
		'rb_date'       => array( 'dates', 'slug' ),
		'rb_division'   => array( 'divisions', '' ),
		'rb_tournament' => array( 'tournaments', '' ),
		'rb_sponsor'    => array( 'sponsors', '' ),
		'rb_board'      => array( 'board', '' ),
	);
	foreach ( $lists as $type => $l ) {
		if ( get_posts( array( 'post_type' => $type, 'post_status' => 'any', 'numberposts' => 1, 'fields' => 'ids' ) ) ) {
			$log[] = get_post_type_object( $type )->labels->name . ': already has entries, left alone.';
			continue;
		}
		foreach ( $seed[ $l[0] ] as $n => $row ) {
			$id = wp_insert_post(
				array(
					'post_type'   => $type,
					'post_status' => 'publish',
					'post_title'  => $row['title'],
					'post_name'   => isset( $row['slug'] ) ? $row['slug'] : '',
					'menu_order'  => $n + 1,
				)
			);
			foreach ( riverton_fields()[ $type ] as $key => $f ) {
				if ( isset( $row[ $key ] ) ) {
					update_post_meta( $id, $key, 'checkbox' === $f[1] ? (bool) $row[ $key ] : (string) $row[ $key ] );
				}
			}
			if ( isset( $row['logo'] ) && isset( $media[ $row['logo'] ] ) ) {
				set_post_thumbnail( $id, $media[ $row['logo'] ] );
			}
		}
		$log[] = get_post_type_object( $type )->labels->name . ': ' . count( $seed[ $l[0] ] ) . ' added.';
	}

	// Pages.
	$ids   = array();
	$count = 0;
	foreach ( riverton_page_defs() as $slug => $p ) {
		++$count;
		$parent  = ! empty( $p[4] ) ? $ids[ $p[4] ] : 0;
		$content = riverton_setup_content( $p[1], $media );
		$found   = get_posts( array( 'post_type' => 'page', 'name' => $slug, 'post_parent' => $parent, 'post_status' => 'any', 'numberposts' => 1 ) );
		if ( $found ) {
			$id = $found[0]->ID;
			if ( $replace_pages ) {
				wp_update_post( array( 'ID' => $id, 'post_content' => wp_slash( $content ) ) );
				$log[] = 'Page "' . $p[0] . '": content replaced.';
			}
		} else {
			$id    = wp_insert_post(
				array(
					'post_type'     => 'page',
					'post_status'   => 'publish',
					'post_title'    => $p[0],
					'post_name'     => $slug,
					'post_parent'   => $parent,
					'post_content'  => wp_slash( $content ),
					'page_template' => ! empty( $p[5] ) ? $p[5] : '',
					// Top-level pages: their phone-tab position (others 10). Section pages: their place in the section menu.
					'menu_order'    => ! empty( $p[4] ) ? $count : ( $p[3] ? $p[3] : 10 ),
				)
			);
			$log[] = 'Page "' . $p[0] . '" created.';
		}
		$ids[ $slug ] = $id;
		update_post_meta( $id, 'rb_icon', $p[2] );
		update_post_meta( $id, 'rb_tab_bar', (bool) $p[3] );
		foreach ( ! empty( $p[6] ) ? $p[6] : array() as $k => $v ) {
			update_post_meta( $id, $k, $v );
		}
	}
	if ( $trash_old ) {
		$old = get_posts( array( 'post_type' => 'page', 'post_status' => array( 'publish', 'draft', 'private', 'pending' ), 'numberposts' => -1, 'post__not_in' => array_values( $ids ), 'fields' => 'ids' ) );
		foreach ( $old as $old_id ) {
			wp_trash_post( $old_id );
		}
		$log[] = count( $old ) . ' old pages moved to the Trash.';
	}
	update_option( 'show_on_front', 'page' );
	update_option( 'page_on_front', $ids['home'] );
	if ( ! get_option( 'permalink_structure' ) ) {
		update_option( 'permalink_structure', '/%postname%/' );
		flush_rewrite_rules();
	}
	$log[] = 'Home is the front page.';
	return $log;
}

/** Page content from content/<file>.html, with image and page links pointed at this site. */
function riverton_setup_content( $file, $media ) {
	$html = file_get_contents( RIVERTON_LEAGUE_DIR . 'content/' . $file . '.html' );
	foreach ( $media as $name => $id ) {
		$url  = wp_get_attachment_url( $id );
		$html = str_replace( array( '/images/' . $name, '/files/' . $name ), $url, $html );
	}
	$home = untrailingslashit( home_url() );
	$html = preg_replace( '#(href=")/(?!/)#', '$1' . $home . '/', $html );
	$html = preg_replace( '#("url":")/(?!/)#', '$1' . $home . '/', $html );
	return $html;
}

/** Uploads the bundled images once; returns file name => attachment ID. */
function riverton_setup_images() {
	require_once ABSPATH . 'wp-admin/includes/file.php';
	require_once ABSPATH . 'wp-admin/includes/media.php';
	require_once ABSPATH . 'wp-admin/includes/image.php';
	$map = get_option( 'riverton_media', array() );
	// The Dick's logo is an SVG; allow that one upload.
	$allow_svg = function ( $data, $file, $filename ) {
		if ( str_ends_with( $filename, '.svg' ) ) {
			$data['ext']  = 'svg';
			$data['type'] = 'image/svg+xml';
		}
		return $data;
	};
	add_filter( 'wp_check_filetype_and_ext', $allow_svg, 10, 3 );
	add_filter( 'upload_mimes', fn( $m ) => $m + array( 'svg' => 'image/svg+xml' ) );
	foreach ( glob( RIVERTON_LEAGUE_DIR . 'images/*' ) as $path ) {
		$name = basename( $path );
		if ( isset( $map[ $name ] ) && get_post( $map[ $name ] ) ) {
			continue;
		}
		$tmp = wp_tempnam( $name );
		copy( $path, $tmp );
		$id = media_handle_sideload( array( 'name' => $name, 'tmp_name' => $tmp ), 0 );
		if ( ! is_wp_error( $id ) ) {
			$map[ $name ] = $id;
		}
	}
	remove_filter( 'wp_check_filetype_and_ext', $allow_svg, 10 );
	update_option( 'riverton_media', $map );
	return $map;
}

if ( defined( 'WP_CLI' ) && WP_CLI ) {
	WP_CLI::add_command(
		'riverton setup',
		function ( $args, $assoc ) {
			foreach ( riverton_run_setup( ! empty( $assoc['replace-pages'] ), ! empty( $assoc['trash-old-pages'] ) ) as $line ) {
				WP_CLI::log( $line );
			}
			WP_CLI::success( 'Site set up.' );
		}
	);
}
