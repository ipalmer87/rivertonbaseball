<?php
/**
 * Riverton Baseball theme.
 */

defined( 'ABSPATH' ) || exit;

add_action(
	'after_setup_theme',
	function () {
		add_theme_support( 'editor-styles' );
		add_editor_style( 'assets/css/site.css' );
		remove_theme_support( 'core-block-patterns' );
	}
);

add_action(
	'wp_enqueue_scripts',
	function () {
		$ver = filemtime( get_theme_file_path( 'assets/css/site.css' ) );
		wp_enqueue_style( 'riverton-site', get_theme_file_uri( 'assets/css/site.css' ), array(), $ver );
	}
);

// Light or dark mode before the page draws: the visitor's last choice, else their device setting.
add_action(
	'wp_head',
	function () {
		echo "<script>(function(){try{var t=localStorage.getItem('theme');if(!t){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.classList.add(t);}catch(e){}})();</script>\n";
		$img = get_theme_file_uri( 'assets/images/' );
		echo '<meta name="theme-color" content="#582C83">' . "\n";
		echo '<link rel="icon" type="image/png" href="' . esc_url( $img . 'icon-192.png' ) . '">' . "\n";
		echo '<link rel="apple-touch-icon" href="' . esc_url( $img . 'apple-touch-icon.png' ) . '">' . "\n";
		echo '<link rel="manifest" href="' . esc_url( get_theme_file_uri( 'assets/manifest.webmanifest' ) ) . '">' . "\n";
		echo '<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Riverton">' . "\n";
		// Link previews (GroupMe, texts, Facebook).
		$desc = 'Youth recreation baseball in Riverton, Utah: registration, divisions, schedules, rules, and tournaments.';
		echo '<meta name="description" content="' . esc_attr( $desc ) . '">' . "\n";
		echo '<meta property="og:type" content="website"><meta property="og:site_name" content="Riverton Baseball">' . "\n";
		echo '<meta property="og:title" content="' . esc_attr( wp_get_document_title() ) . '">' . "\n";
		echo '<meta property="og:description" content="' . esc_attr( $desc ) . '">' . "\n";
		echo '<meta property="og:url" content="' . esc_url( is_front_page() ? home_url( '/' ) : get_permalink() ) . '">' . "\n";
		echo '<meta property="og:image" content="' . esc_url( $img . 'og-image.png' ) . '"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">' . "\n";
		echo '<meta name="twitter:card" content="summary_large_image">' . "\n";
	},
	1
);

// Logos used by the Riverton League plugin's sidebar and header.
add_filter(
	'riverton_logos',
	fn() => array(
		'light' => get_theme_file_uri( 'assets/images/RivertonBaseball.webp' ),
		'dark'  => get_theme_file_uri( 'assets/images/RivertonBaseballDark.webp' ),
	)
);

// The home page hero picture.
add_action(
	'wp_head',
	function () {
		echo '<style>.rb-hero{background-image:linear-gradient(to right,rgba(0,0,0,.8),rgba(0,0,0,.3)),url(' . esc_url( get_theme_file_uri( 'assets/images/fields.jpg' ) ) . ')}</style>' . "\n";
	}
);
add_action(
	'enqueue_block_assets',
	function () {
		if ( is_admin() ) {
			wp_add_inline_style( 'wp-block-library', '.rb-hero{background-image:linear-gradient(to right,rgba(0,0,0,.8),rgba(0,0,0,.3)),url(' . esc_url( get_theme_file_uri( 'assets/images/fields.jpg' ) ) . ')}' );
		}
	}
);

// Tell admins if the plugin is missing.
add_action(
	'admin_notices',
	function () {
		if ( ! function_exists( 'riverton_icon' ) && current_user_can( 'activate_plugins' ) ) {
			echo '<div class="notice notice-error"><p>The Riverton Baseball theme needs the <strong>Riverton League</strong> plugin. Please install and activate it.</p></div>';
		}
	}
);

// "Riverton" table style: purple first column, light header, rounded border.
add_action(
	'init',
	function () {
		register_block_style( 'core/table', array( 'name' => 'riverton', 'label' => 'Riverton' ) );
		register_block_style( 'core/details', array( 'name' => 'riverton', 'label' => 'Riverton' ) );
	}
);
