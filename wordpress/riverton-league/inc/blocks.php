<?php
/**
 * Block registration, plus the general-purpose blocks used inside page content
 * (icon, button, link box, shape, embed, tabs, copy email, register button).
 */

defined( 'ABSPATH' ) || exit;

/**
 * Every Riverton block. fields = what an editor can change in the block's sidebar.
 * inner = the block holds other blocks.
 */
function riverton_block_defs() {
	$icon_field = fn( $key, $label ) => array( $key, $label, 'icon' );
	return array(
		'icon'                => array( 'Icon', 'An icon.', array( 'icon' => 'string' ), array( $icon_field( 'icon', 'Icon' ) ) ),
		'shape'               => array( 'Shape', 'A decorative shape (line, dot, background).', array( 'tag' => 'string' ), array() ),
		'button'              => array(
			'Link button',
			'A button that links somewhere.',
			array( 'text' => 'string', 'url' => 'string', 'newTab' => 'boolean', 'download' => 'string', 'icon' => 'string', 'iconClass' => 'string', 'iconAfter' => 'string', 'iconAfterClass' => 'string', 'textClass' => 'string' ),
			array( array( 'text', 'Button text' ), array( 'url', 'Link (web address)' ), array( 'newTab', 'Open in a new tab', 'toggle' ), $icon_field( 'icon', 'Icon before the text' ), $icon_field( 'iconAfter', 'Icon after the text' ) ),
		),
		'link-box'            => array( 'Link box', 'A box whose whole area is a link.', array( 'url' => 'string', 'newTab' => 'boolean', 'download' => 'string' ), array( array( 'url', 'Link (web address)' ), array( 'newTab', 'Open in a new tab', 'toggle' ) ), true ),
		'embed-frame'         => array( 'Embedded page', 'Shows another web page inside this one (e.g. Instagram).', array( 'src' => 'string', 'title' => 'string' ), array( array( 'src', 'Web address to embed' ), array( 'title', 'Title (for screen readers)' ) ) ),
		'register-button'     => array(
			'Registration button',
			'Shows a button when the link is set in League Settings, otherwise a "coming soon" label.',
			array( 'setting' => 'string', 'text' => 'string', 'closedText' => 'string', 'variant' => 'string' ),
			array( array( 'text', 'Button text' ), array( 'closedText', 'Text while there is no link yet' ) ),
		),
		'copy-email'          => array( 'Copy email button', 'A button that copies an email address.', array( 'email' => 'string', 'variant' => 'string' ), array( array( 'email', 'Email address' ) ) ),
		'tabs'                => array( 'Tabs', 'Tabs. Each tab holds its own blocks.', array(), array(), true ),
		'tab'                 => array( 'Tab', 'One tab.', array( 'label' => 'string', 'icon' => 'string' ), array( array( 'label', 'Tab name' ), $icon_field( 'icon', 'Icon' ) ), true ),
		'rules-search'        => array( 'Rules search box', 'Filters the collapsible items on the page as you type.', array( 'placeholder' => 'string' ), array( array( 'placeholder', 'Placeholder text' ) ) ),
		// League data.
		'important-dates'     => array( 'Important dates', 'The dates marked "Show on Home page" in League > Important Dates.', array( 'variant' => 'string' ), array() ),
		'sponsors'            => array( 'Sponsors', 'Sponsors from League > Sponsors.', array( 'variant' => 'string' ), array( array( 'variant', 'Style', 'select', array( 'logos' => 'Logo strip (Home page)', 'full' => 'Full list with descriptions' ) ) ) ),
		'divisions-grid'      => array( 'Division cards', 'One card per division, from League > Divisions.', array(), array() ),
		'tournaments'         => array( 'Tournament cards', 'One card per tournament, from League > Tournaments.', array(), array() ),
		'board-members'       => array( 'Board members', 'From League > Board Members.', array(), array() ),
		'division-finder'     => array( 'Division finder', 'Birthdate in, recommended division out (uses League > Divisions).', array(), array() ),
		'pitching-calculator' => array( 'Pitching rest calculator', 'Uses the pitch counts in League > Divisions.', array(), array() ),
		'pitch-table'         => array( 'Pitch count table', 'Pitch counts and rest days from League > Divisions.', array(), array() ),
		'division-matrix'     => array( 'Division matrix', 'Field sizes and rules per division, from League > Divisions.', array(), array() ),
		// Site layout (used by the theme).
		'site-sidebar'        => array( 'Site sidebar', 'Logo, page menu and light/dark switch (computers).', array(), array() ),
		'site-header'         => array( 'Site header', 'Breadcrumb bar (computers) and logo bar (phones).', array(), array() ),
		'site-tabbar'         => array( 'Phone tab bar', 'Bottom tabs and the More menu (phones).', array(), array() ),
		'section-nav'         => array( 'Section menu', 'Menu of this section\'s pages (e.g. About Us).', array( 'heading' => 'string' ), array( array( 'heading', 'Heading' ) ) ),
	);
}

add_action( 'init', 'riverton_register_blocks' );
function riverton_register_blocks() {
	wp_register_script( 'riverton-blocks-editor', RIVERTON_LEAGUE_URL . 'assets/editor.js', array( 'wp-blocks', 'wp-element', 'wp-block-editor', 'wp-components', 'wp-server-side-render', 'wp-i18n' ), RIVERTON_LEAGUE_VERSION, true );
	wp_register_script( 'riverton-view', RIVERTON_LEAGUE_URL . 'assets/view.js', array(), RIVERTON_LEAGUE_VERSION, array( 'in_footer' => true, 'strategy' => 'defer' ) );

	$client = array();
	foreach ( riverton_block_defs() as $slug => $def ) {
		list( $title, $description, $attrs, $fields ) = $def;
		$inner      = ! empty( $def[4] );
		$attributes = array();
		foreach ( $attrs as $key => $type ) {
			$attributes[ $key ] = array( 'type' => $type );
		}
		$fn = 'riverton_render_' . str_replace( '-', '_', $slug );
		register_block_type(
			'riverton/' . $slug,
			array(
				'api_version'     => 3,
				'title'           => $title,
				'description'     => $description,
				'category'        => str_starts_with( $slug, 'site-' ) ? 'theme' : 'riverton',
				'attributes'      => $attributes,
				'supports'        => array( 'html' => false, 'customClassName' => true, 'anchor' => false, 'inserter' => ! in_array( $slug, array( 'shape', 'tab' ), true ) ),
				'parent'          => 'tab' === $slug ? array( 'riverton/tabs' ) : null,
				'render_callback' => $fn,
				'editor_script'   => 'riverton-blocks-editor',
				'view_script'     => 'riverton-view',
			)
		);
		$client[] = array(
			'name'   => 'riverton/' . $slug,
			'inner'  => $inner,
			'fields' => array_map(
				fn( $f ) => array(
					'key'     => $f[0],
					'label'   => $f[1],
					'type'    => isset( $f[2] ) ? $f[2] : 'text',
					'options' => isset( $f[3] ) ? $f[3] : null,
				),
				$fields
			),
		);
	}
	wp_add_inline_script( 'riverton-blocks-editor', 'window.RIVERTON_BLOCKS = ' . wp_json_encode( $client ) . '; window.RIVERTON_ICONS = ' . wp_json_encode( riverton_icon_names() ) . ';', 'before' );
}

add_filter(
	'block_categories_all',
	fn( $cats ) => array_merge( array( array( 'slug' => 'riverton', 'title' => 'Riverton Baseball' ) ), $cats )
);

/** Class string from a block's "Additional CSS class" field. */
function riverton_cls( $attributes, $extra = '' ) {
	return esc_attr( trim( $extra . ' ' . ( isset( $attributes['className'] ) ? $attributes['className'] : '' ) ) );
}

function riverton_attr( $attributes, $key, $default = '' ) {
	return isset( $attributes[ $key ] ) && '' !== $attributes[ $key ] ? $attributes[ $key ] : $default;
}

/** target/rel for links that open in a new tab. */
function riverton_target( $new_tab ) {
	return $new_tab ? ' target="_blank" rel="noopener noreferrer"' : '';
}

function riverton_render_icon( $a ) {
	return riverton_icon( riverton_attr( $a, 'icon', 'circle' ), isset( $a['className'] ) ? $a['className'] : '' );
}

function riverton_render_shape( $a ) {
	$tag = 'span' === riverton_attr( $a, 'tag' ) ? 'span' : 'div';
	return '<' . $tag . ' class="' . riverton_cls( $a ) . '" aria-hidden="true"></' . $tag . '>';
}

function riverton_render_button( $a ) {
	$text = esc_html( do_shortcode( riverton_attr( $a, 'text' ) ) );
	if ( riverton_attr( $a, 'textClass' ) ) {
		$text = '<span class="' . esc_attr( $a['textClass'] ) . '">' . $text . '</span>';
	}
	$html  = riverton_attr( $a, 'icon' ) ? riverton_icon( $a['icon'], riverton_attr( $a, 'iconClass', 'w-5 h-5' ) ) : '';
	$html .= $text;
	$html .= riverton_attr( $a, 'iconAfter' ) ? riverton_icon( $a['iconAfter'], riverton_attr( $a, 'iconAfterClass', 'w-5 h-5' ) ) : '';
	$dl    = riverton_attr( $a, 'download' ) ? ' download="' . esc_attr( $a['download'] ) . '"' : '';
	return '<a href="' . esc_url( riverton_attr( $a, 'url', '#' ) ) . '" class="' . riverton_cls( $a ) . '"' . riverton_target( ! empty( $a['newTab'] ) ) . $dl . '>' . $html . '</a>';
}

function riverton_render_link_box( $a, $content ) {
	$dl = riverton_attr( $a, 'download' ) ? ' download="' . esc_attr( $a['download'] ) . '"' : '';
	return '<a href="' . esc_url( riverton_attr( $a, 'url', '#' ) ) . '" class="' . riverton_cls( $a ) . '"' . riverton_target( ! empty( $a['newTab'] ) ) . $dl . '>' . $content . '</a>';
}

function riverton_render_embed_frame( $a ) {
	if ( ! riverton_attr( $a, 'src' ) ) {
		return '';
	}
	return '<iframe src="' . esc_url( $a['src'] ) . '" title="' . esc_attr( riverton_attr( $a, 'title' ) ) . '" loading="lazy" class="' . riverton_cls( $a ) . '"></iframe>';
}

function riverton_render_register_button( $a ) {
	$link    = riverton_setting( riverton_attr( $a, 'setting', 'registration_link' ) );
	$umpire  = 'umpire' === riverton_attr( $a, 'variant' );
	$text    = esc_html( do_shortcode( riverton_attr( $a, 'text', 'Register Now' ) ) );
	$closed  = esc_html( do_shortcode( riverton_attr( $a, 'closedText', 'Coming Soon' ) ) );
	if ( $link ) {
		$cls = $umpire
			? 'bg-riverton-purple text-white px-8 py-4 rounded-2xl font-black text-center hover:bg-purple-700 transition-all shadow-lg flex items-center gap-2'
			: 'inline-flex items-center gap-2 bg-riverton-purple text-white px-8 py-3 rounded-full font-bold hover:bg-purple-700 transition-all shadow-lg shadow-purple-500/20';
		return '<a href="' . esc_url( $link ) . '" target="_blank" rel="noopener noreferrer" class="' . riverton_cls( $a, $cls ) . '">' . $text . riverton_icon( 'external-link', 'w-5 h-5' ) . '</a>';
	}
	if ( $umpire ) {
		return '<span class="' . riverton_cls( $a, 'bg-gray-700 text-gray-200 px-8 py-4 rounded-2xl font-black text-center shadow-lg cursor-default' ) . '">' . $closed . '</span>';
	}
	return '<span class="' . riverton_cls( $a, 'inline-flex items-center gap-2 bg-gray-100 dark:bg-[#222] text-gray-700 dark:text-gray-200 px-8 py-3 rounded-full font-bold' ) . '">' . riverton_icon( 'calendar-clock', 'w-5 h-5 text-riverton-purple' ) . $closed . '</span>';
}

function riverton_render_copy_email( $a ) {
	$email = sanitize_email( riverton_attr( $a, 'email', riverton_setting( 'contact_email' ) ) );
	$copy  = riverton_icon( 'copy', 'w-4 h-4 ml-1 opacity-70' );
	$check = riverton_icon( 'check', 'w-4 h-4 ml-1' );
	if ( 'link' === riverton_attr( $a, 'variant' ) ) {
		return '<button type="button" data-rb-copy="' . esc_attr( $email ) . '" class="' . riverton_cls( $a, 'rb-copy flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors cursor-pointer group' ) . '">'
			. '<span class="rb-copy-idle flex items-center gap-2">' . riverton_icon( 'copy', 'w-3.5 h-3.5 opacity-50 group-hover:opacity-100' ) . '<span class="font-medium">Copy email address</span></span>'
			. '<span class="rb-copy-done hidden items-center gap-2">' . riverton_icon( 'circle-check', 'w-3.5 h-3.5 text-green-600 dark:text-green-500' ) . '<span class="text-green-600 dark:text-green-500 font-bold">Copied!</span></span></button>';
	}
	return '<button type="button" data-rb-copy="' . esc_attr( $email ) . '" class="' . riverton_cls( $a, 'rb-copy flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 border shadow-sm bg-white dark:bg-riverton-purple/10 text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-riverton-purple/20 border-gray-200 dark:border-riverton-purple/30' ) . '">'
		. '<span class="font-semibold tracking-wide">' . esc_html( $email ) . '</span><span class="rb-copy-idle flex">' . $copy . '</span><span class="rb-copy-done hidden">' . $check . '</span></button>';
}

function riverton_render_tabs( $a, $content, $block ) {
	$buttons = '';
	$i       = 0;
	foreach ( $block->parsed_block['innerBlocks'] as $tab ) {
		if ( 'riverton/tab' !== $tab['blockName'] ) {
			continue;
		}
		$label    = isset( $tab['attrs']['label'] ) ? $tab['attrs']['label'] : 'Tab';
		$icon     = isset( $tab['attrs']['icon'] ) ? riverton_icon( $tab['attrs']['icon'], 'w-5 h-5' ) : '';
		$buttons .= '<button type="button" role="tab" data-rb-tab="' . $i . '" aria-selected="' . ( 0 === $i ? 'true' : 'false' ) . '" class="rb-tab-btn flex-1 py-3 px-4 rounded-xl font-bold text-sm sm:text-base transition-all flex items-center justify-center gap-2">' . $icon . esc_html( $label ) . '</button>';
		++$i;
	}
	return '<div class="' . riverton_cls( $a, 'rb-tabs' ) . '"><div role="tablist" class="flex flex-col sm:flex-row bg-gray-100 dark:bg-[#111] p-1.5 rounded-2xl border border-gray-200 dark:border-[#2a2a2a] max-w-3xl mx-auto mb-8 gap-2 sm:gap-1">' . $buttons . '</div><div class="space-y-4">' . $content . '</div></div>';
}

function riverton_render_tab( $a, $content ) {
	return '<div role="tabpanel" class="' . riverton_cls( $a, 'rb-tab-panel' ) . '">' . $content . '<div class="rb-no-results hidden text-center text-gray-500 dark:text-gray-400 py-12 bg-white dark:bg-[#151515] rounded-2xl border border-gray-200 dark:border-[#2a2a2a] shadow-sm">No rules found matching your search.</div></div>';
}

function riverton_render_rules_search( $a ) {
	return '<div class="' . riverton_cls( $a, 'relative max-w-2xl mx-auto mb-8' ) . '"><div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">' . riverton_icon( 'search', 'h-5 w-5 text-gray-400' ) . '</div>'
		. '<input type="search" data-rb-search aria-label="Search rules" class="block w-full pl-12 pr-4 py-4 bg-white dark:bg-[#111] border border-gray-300 dark:border-[#333] rounded-full text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-riverton-purple focus:border-transparent transition-all shadow-lg text-lg" placeholder="' . esc_attr( riverton_attr( $a, 'placeholder', 'Search rules, divisions, pitching...' ) ) . '"></div>';
}
