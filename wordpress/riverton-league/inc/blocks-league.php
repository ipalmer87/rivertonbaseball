<?php
/**
 * Blocks that show league data (dates, sponsors, divisions, tournaments, board, pitching tools).
 * The markup and classes match the original React pages.
 */

defined( 'ABSPATH' ) || exit;

function riverton_render_important_dates( $a ) {
	$items = '';
	foreach ( riverton_items( 'rb_date' ) as $d ) {
		if ( ! $d['show_on_home'] ) {
			continue;
		}
		$items .= '<div class="relative pl-6 before:absolute before:left-0 before:top-2 before:bottom-[-20px] before:w-[2px] before:bg-gray-200 dark:before:bg-[#2a2a2a] last:before:hidden">'
			. '<div class="absolute left-[-4px] top-1.5 w-2.5 h-2.5 rounded-full bg-riverton-purple ring-4 ring-white dark:ring-[#151515]"></div>'
			. '<div class="text-riverton-purple font-bold text-sm tracking-wide mb-1 flex items-center gap-2">' . esc_html( $d['date'] ) . '</div>'
			. '<h4 class="text-gray-900 dark:text-white font-bold leading-tight">' . esc_html( $d['title'] ) . '</h4>'
			. '<p class="text-sm text-gray-500 dark:text-riverton-silver mt-1 leading-snug">' . esc_html( $d['desc'] ) . '</p></div>';
	}
	return '<div class="' . riverton_cls( $a, 'bg-white dark:bg-[#151515] rounded-3xl border border-gray-200 dark:border-[#2a2a2a] overflow-hidden relative shadow-sm' ) . '">'
		. '<div class="absolute top-0 right-0 w-32 h-32 bg-riverton-purple/5 rounded-bl-full -mr-8 -mt-8"></div>'
		. '<div class="p-6 relative z-10 space-y-6"><div class="flex items-center gap-3 mb-2">' . riverton_icon( 'calendar-days', 'w-6 h-6 text-riverton-purple' )
		. '<h3 class="text-lg font-bold text-gray-900 dark:text-white uppercase tracking-wider">' . esc_html( riverton_setting( 'season' ) ) . ' Season</h3></div>'
		. '<div class="space-y-5">' . $items . '</div></div></div>';
}

function riverton_render_sponsors( $a ) {
	$sponsors = riverton_items( 'rb_sponsor' );
	if ( 'full' === riverton_attr( $a, 'variant' ) ) {
		$out = '';
		foreach ( $sponsors as $s ) {
			$out .= '<div class="bg-white dark:bg-[#151515] rounded-3xl border border-gray-200 dark:border-[#2a2a2a] p-8 flex flex-col md:flex-row gap-8 items-center md:items-start group hover:border-riverton-purple/30 transition-all duration-300 shadow-sm">'
				. '<div class="w-48 h-48 shrink-0 flex items-center justify-center bg-gray-50 dark:bg-black/20 rounded-2xl p-6 group-hover:scale-105 transition-transform duration-500">'
				. ( $s['logo'] ? '<img src="' . esc_url( $s['logo'] ) . '" alt="' . esc_attr( $s['title'] ) . '" class="max-h-full max-w-full object-contain grayscale group-hover:grayscale-0 transition-all duration-500">' : '' ) . '</div>'
				. '<div class="flex-1 space-y-4 text-center md:text-left"><h3 class="text-2xl font-bold text-gray-900 dark:text-white uppercase tracking-wide">' . esc_html( $s['title'] ) . '</h3>'
				. '<p class="text-gray-600 dark:text-riverton-silver leading-relaxed">' . esc_html( do_shortcode( $s['description'] ) ) . '</p>'
				. ( $s['website'] ? '<div class="pt-2"><a href="' . esc_url( $s['website'] ) . '" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 text-riverton-purple font-bold hover:gap-3 transition-all">Visit Website <span class="text-xl">→</span></a></div>' : '' )
				. '</div></div>';
		}
		return '<div class="' . riverton_cls( $a, 'space-y-8' ) . '">' . $out . '</div>';
	}
	$out = '';
	foreach ( $sponsors as $s ) {
		if ( ! $s['show_on_home'] ) {
			continue;
		}
		$out .= '<a href="' . esc_url( $s['website'] ) . '" target="_blank" rel="noopener noreferrer" class="bg-white dark:bg-[#151515] rounded-2xl border border-gray-200 dark:border-[#2a2a2a] p-4 flex items-center justify-center grayscale hover:grayscale-0 hover:border-riverton-purple/50 transition-all duration-300 group shadow-sm">'
			. ( $s['logo'] ? '<img src="' . esc_url( $s['logo'] ) . '" alt="' . esc_attr( $s['title'] ) . '" class="max-h-16 w-auto object-contain group-hover:scale-105 transition-transform">' : esc_html( $s['title'] ) ) . '</a>';
	}
	return '<div class="' . riverton_cls( $a, 'grid grid-cols-2 sm:grid-cols-3 gap-6' ) . '">' . $out . '</div>';
}

function riverton_render_divisions_grid( $a ) {
	$show = (bool) riverton_setting( 'show_gamechanger' );
	$out  = '';
	foreach ( riverton_items( 'rb_division' ) as $d ) {
		$comp  = (bool) $d['gc_widget_id'];
		$extra = '';
		if ( $comp && ! $show ) {
			$extra = '<p class="mt-6 text-sm text-gray-500 dark:text-gray-400 italic">Schedules and standings will be posted when the season starts.</p>';
		} elseif ( $comp ) {
			$extra = '<div class="space-y-3 mt-6"><button type="button" data-rb-schedule="' . esc_attr( $d['gc_widget_id'] ) . '" data-rb-org="' . esc_attr( $d['gc_org_id'] ) . '" data-rb-name="' . esc_attr( $d['title'] ) . '" class="w-full flex items-center justify-center gap-2 py-3 bg-riverton-purple text-white rounded-xl font-bold hover:bg-purple-700 transition-all shadow-lg active:scale-95">'
				. riverton_icon( 'calendar-check', 'w-4 h-4' ) . '<span>View Schedule</span></button>'
				. '<a href="https://web.gc.com/organizations/' . esc_attr( rawurlencode( $d['gc_org_id'] ) ) . '/standings" target="_blank" rel="noopener noreferrer" class="w-full flex items-center justify-center gap-2 py-2.5 font-bold text-riverton-purple dark:text-purple-400 hover:bg-riverton-purple/5 dark:hover:bg-riverton-purple/10 rounded-xl transition-colors text-sm">'
				. riverton_icon( 'trophy', 'w-4 h-4' ) . '<span>Full Standings</span>' . riverton_icon( 'external-link', 'w-3 h-3 opacity-50' ) . '</a></div>';
		}
		$out .= '<div class="flex flex-col bg-white dark:bg-gradient-to-br dark:from-[#151515] dark:to-[#111] p-6 rounded-2xl border border-gray-200 dark:border-[#2a2a2a] shadow-sm hover:shadow-xl hover:border-riverton-purple/50 transition-all duration-500 group relative overflow-hidden h-full">'
			. '<div class="flex-1"><div class="flex justify-between items-center mb-0"><h3 class="text-xl font-black text-gray-900 dark:text-white leading-none tracking-tight group-hover:text-riverton-purple transition-colors">' . esc_html( $d['title'] ) . '</h3></div></div>'
			. $extra . '</div>';
	}
	$modal = $show ? '<div data-rb-modal hidden role="dialog" aria-modal="true" class="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm">'
		. '<div class="bg-white dark:bg-[#151515] w-full max-w-5xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] border border-gray-200 dark:border-[#2a2a2a]">'
		. '<div class="p-4 sm:p-6 border-b border-gray-200 dark:border-[#2a2a2a] flex justify-between items-center bg-gray-50 dark:bg-[#1a1a1a]"><div><h2 data-rb-modal-title class="text-xl sm:text-2xl font-black text-gray-900 dark:text-white tracking-tight"></h2>'
		. '<p class="text-xs text-gray-500 dark:text-gray-400 font-bold uppercase tracking-widest mt-1">Powered by GameChanger</p></div>'
		. '<button type="button" data-rb-modal-close aria-label="Close schedule" class="p-2 hover:bg-gray-200 dark:hover:bg-[#2a2a2a] rounded-full transition-colors group">' . riverton_icon( 'x', 'w-6 h-6 text-gray-500 group-hover:text-red-500 transition-colors' ) . '</button></div>'
		. '<div class="flex-1 bg-white relative"><iframe data-rb-modal-frame class="w-full h-full min-h-[500px] border-none" title="GameChanger Schedule"></iframe></div>'
		. '<div class="p-4 bg-gray-50 dark:bg-[#1a1a1a] border-t border-gray-200 dark:border-[#2a2a2a] text-center"><a data-rb-modal-org target="_blank" rel="noopener noreferrer" class="text-xs font-bold text-riverton-purple hover:underline">View full organization page on GameChanger →</a></div>'
		. '</div></div>' : '';
	return '<div class="' . riverton_cls( $a, 'grid sm:grid-cols-2 lg:grid-cols-3 auto-rows-fr gap-6' ) . '">' . $out . '</div>' . $modal;
}

function riverton_render_tournaments( $a ) {
	$out = '';
	foreach ( riverton_items( 'rb_tournament' ) as $t ) {
		$d    = riverton_date( $t['date_slug'] );
		$date = $d ? $d['date'] : 'TBA';
		$out .= '<div class="bg-white dark:bg-gradient-to-br dark:from-[#151515] dark:to-[#111] p-6 rounded-3xl border border-gray-200 dark:border-[#2a2a2a] shadow-sm hover:shadow-md group hover:border-riverton-purple/50 transition-all duration-300 flex flex-col h-full">'
			. '<div class="flex justify-between items-start mb-4"><div class="p-3 rounded-2xl bg-riverton-purple/10 dark:bg-riverton-purple/20 text-riverton-purple">' . riverton_icon( 'trophy', 'w-6 h-6' ) . '</div>'
			. ( $t['cost'] ? '<span class="bg-gray-900 dark:bg-black text-white text-xs font-black px-3 py-1 rounded-full border border-gray-700 dark:border-gray-800">' . esc_html( $t['cost'] ) . '</span>' : '' ) . '</div>'
			. '<h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2 leading-tight">' . esc_html( $t['title'] ) . '</h3>'
			. '<div class="space-y-2 mb-6"><div class="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 font-medium">' . riverton_icon( 'calendar-days', 'w-4 h-4 text-riverton-purple/70' ) . esc_html( $date ) . '</div>'
			. ( $t['location'] ? '<div class="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-500 italic">' . riverton_icon( 'map-pin', 'w-4 h-4 text-riverton-purple/70' ) . esc_html( $t['location'] ) . '</div>' : '' ) . '</div>'
			. '<div class="flex-1 text-sm text-gray-600 dark:text-riverton-silver leading-relaxed mb-6">' . esc_html( $t['details'] ) . '</div>'
			. ( $t['link'] ? '<a href="' . esc_url( $t['link'] ) . '" target="_blank" rel="noopener noreferrer" class="mt-auto flex items-center justify-center gap-2 w-full py-3 bg-riverton-purple text-white rounded-xl font-bold hover:bg-purple-700 transition-colors shadow-lg shadow-riverton-purple/20"><span>Register / Details</span>' . riverton_icon( 'external-link', 'w-4 h-4' ) . '</a>' : '' )
			. '</div>';
	}
	return '<section class="' . riverton_cls( $a, 'space-y-8' ) . '"><div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">' . $out . '</div></section>';
}

function riverton_render_board_members( $a ) {
	$out = '';
	foreach ( riverton_items( 'rb_board' ) as $m ) {
		$parts = explode( '@', $m['email'], 2 );
		$addr  = esc_html( $parts[0] ) . ( isset( $parts[1] ) ? '<wbr>@' . esc_html( $parts[1] ) : '' );
		$out  .= '<div class="bg-white dark:bg-[#151515] p-5 rounded-xl border border-gray-200 dark:border-[#2a2a2a] flex flex-col justify-between shadow-sm hover:shadow-md transition-all duration-300">'
			. '<div><h4 class="font-bold text-lg text-gray-900 dark:text-white">' . esc_html( $m['title'] ) . '</h4>'
			. ( $m['role'] ? '<p class="text-riverton-purple text-sm font-semibold mb-3">' . esc_html( $m['role'] ) . '</p>' : '' ) . '</div>'
			. ( $m['email'] ? '<div class="mt-2 flex items-center gap-2 text-xs"><a href="mailto:' . esc_attr( $m['email'] ) . '" class="flex-1 min-w-0 break-words font-medium text-gray-500 dark:text-gray-400 hover:text-riverton-purple dark:hover:text-white transition-colors">' . $addr . '</a>'
				. '<button type="button" data-rb-copy="' . esc_attr( $m['email'] ) . '" class="rb-copy shrink-0 p-1 rounded text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors cursor-pointer" title="Copy email" aria-label="' . esc_attr( 'Copy ' . $m['title'] . '\'s email' ) . '">'
				. '<span class="rb-copy-idle flex">' . riverton_icon( 'copy', 'w-3.5 h-3.5' ) . '</span><span class="rb-copy-done hidden">' . riverton_icon( 'circle-check', 'w-3.5 h-3.5 text-green-600 dark:text-green-500' ) . '</span></button></div>' : '' )
			. '</div>';
	}
	return '<div class="' . riverton_cls( $a, 'grid sm:grid-cols-2 2xl:grid-cols-3 gap-6' ) . '">' . $out . '</div>';
}

/** Divisions as the small data set the front-end tools need. */
function riverton_divisions_json() {
	return wp_json_encode(
		array_map(
			fn( $d ) => array(
				'name'  => $d['title'],
				'short' => $d['short_name'] ? $d['short_name'] : $d['title'],
				'min'   => (int) $d['min_age'],
				'max'   => (int) $d['max_age'],
				'max_p' => '' === $d['pitch_max'] ? null : (int) $d['pitch_max'],
				'r0'    => (int) $d['pitch_r0'],
				'r1'    => (int) $d['pitch_r1'],
			),
			riverton_items( 'rb_division' )
		)
	);
}

function riverton_render_division_finder( $a ) {
	return '<div class="' . riverton_cls( $a, 'rb-finder space-y-6' ) . '" data-rb-finder data-season="' . esc_attr( riverton_registration_year() ) . '" data-divisions="' . esc_attr( riverton_divisions_json() ) . '">'
		. '<div class="max-w-sm"><label for="rb-birthdate" class="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">Player\'s Birthdate</label>'
		. '<input type="date" id="rb-birthdate" class="w-full bg-white dark:bg-[#222] border border-gray-300 dark:border-[#333] text-gray-900 dark:text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-riverton-purple/50 focus:border-riverton-purple transition-all"></div>'
		. '<div class="h-px bg-gray-200 dark:bg-[#333] my-6"></div>'
		. '<div class="min-h-[100px] flex items-center" aria-live="polite">'
		. '<p data-rb-empty class="text-gray-500 italic">Enter a birthdate above to calculate your division.</p>'
		. '<div data-rb-error hidden class="text-red-400 bg-red-400/10 px-4 py-3 rounded-xl border border-red-400/20 w-full">Player age is outside of standard divisions (3-18)</div>'
		. '<div data-rb-result hidden class="w-full"><p class="text-sm text-gray-500 dark:text-riverton-silver uppercase tracking-wider font-bold mb-2">Recommended Division (League Age: <span data-rb-age></span>)</p>'
		. '<div class="flex items-center justify-between bg-white dark:bg-[#222] border-l-4 border-riverton-purple p-6 rounded-xl shadow-lg border border-gray-100 dark:border-[#333] border-l-riverton-purple dark:border-l-riverton-purple"><span data-rb-name class="text-3xl font-extrabold text-gray-900 dark:text-white"></span></div></div>'
		. '</div></div>';
}

function riverton_pitch_divisions() {
	return array_values( array_filter( riverton_items( 'rb_division' ), fn( $d ) => '' !== $d['pitch_max'] ) );
}

function riverton_render_pitching_calculator( $a ) {
	$field   = 'bg-gray-50 dark:bg-[#1a1a1a] border border-gray-300 dark:border-[#333] text-gray-900 dark:text-white rounded-lg p-3 xl:p-4 focus:ring-2 focus:ring-riverton-purple focus:border-transparent transition-all outline-none';
	$options = '';
	foreach ( riverton_pitch_divisions() as $d ) {
		$short    = $d['short_name'] ? $d['short_name'] : $d['title'];
		$options .= '<option value="' . esc_attr( $short ) . '" data-max="' . esc_attr( $d['pitch_max'] ) . '" data-r0="' . esc_attr( $d['pitch_r0'] ) . '" data-r1="' . esc_attr( $d['pitch_r1'] ) . '"' . ( 'Minor' === $short ? ' selected' : '' ) . '>' . esc_html( $short . ' (' . $d['pitch_max'] . ' Max)' ) . '</option>';
	}
	$card = 'bg-white dark:bg-[#111] border border-gray-200 dark:border-[#2a2a2a] p-4 rounded-xl flex justify-between items-center transition-all hover:border-riverton-purple/50';
	return '<div class="' . riverton_cls( $a, 'mt-4 bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-[#2a2a2a] rounded-xl p-4 sm:p-6 overflow-hidden relative shadow-inner' ) . '" data-rb-calc>'
		. '<div class="absolute -top-4 -right-4 bg-riverton-purple/5 dark:bg-riverton-purple/10 w-32 h-32 rounded-full blur-3xl pointer-events-none"></div>'
		. '<div class="w-full space-y-8"><div class="grid grid-cols-1 md:grid-cols-2 gap-8">'
		. '<div class="bg-white dark:bg-[#111] border border-gray-200 dark:border-[#2a2a2a] p-6 lg:p-8 rounded-2xl shadow-xl flex flex-col gap-6 transition-colors duration-300"><h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-2">Game Details</h2>'
		. '<div class="flex flex-col gap-2"><label for="rb-calc-div" class="text-gray-500 dark:text-gray-400 font-medium">Age Division</label><select id="rb-calc-div" data-rb-calc-div class="' . $field . '">' . $options . '</select></div>'
		. '<div class="flex flex-col gap-2"><label for="rb-calc-date" class="text-gray-500 dark:text-gray-400 font-medium">Date Pitched</label><input id="rb-calc-date" type="date" data-rb-calc-date class="' . $field . '"></div>'
		. '<div class="flex flex-col gap-2"><label for="rb-calc-count" class="text-gray-500 dark:text-gray-400 font-medium">Pitches Thrown</label><input id="rb-calc-count" type="number" min="1" placeholder="0" data-rb-calc-count class="' . $field . '"></div></div>'
		. '<div class="bg-gray-50 dark:bg-[#151515] border border-gray-200 dark:border-[#2a2a2a] p-6 lg:p-8 rounded-2xl shadow-xl flex flex-col gap-6 relative overflow-hidden transition-colors duration-300">'
		. '<div class="absolute top-0 right-0 p-6 opacity-5 pointer-events-none">' . riverton_icon( 'calendar', 'w-48 h-48 text-gray-900 dark:text-white' ) . '</div>'
		. '<h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-2 z-10">Calculated Results</h2>'
		. '<div data-rb-calc-empty class="flex-1 flex items-center justify-center border-2 border-dashed border-gray-300 dark:border-[#333] rounded-xl p-8 text-center text-gray-400 z-10">Please fill out all the details to calculate rest days.</div>'
		. '<div data-rb-calc-result hidden class="flex flex-col gap-5 z-10 h-full">'
		. '<div class="' . $card . '"><span class="text-gray-500 dark:text-gray-400 font-medium">Daily Max:</span><span class="text-2xl font-bold text-gray-900 dark:text-white"><span data-rb-calc-max></span> Pitches</span></div>'
		. '<div class="' . $card . '"><span class="text-gray-500 dark:text-gray-400 font-medium">Required Rest:</span><span class="text-2xl font-bold text-riverton-purple"><span data-rb-calc-rest></span> Days</span></div>'
		. '<div class="bg-gradient-to-br from-riverton-purple/10 to-transparent dark:from-riverton-purple/20 border border-riverton-purple/20 dark:border-riverton-purple/30 p-5 rounded-xl flex flex-col gap-2 mt-auto">'
		. '<span class="text-riverton-purple font-semibold flex items-center gap-2">' . riverton_icon( 'calendar', 'w-5 h-5' ) . 'Next Eligible Date:</span>'
		. '<span data-rb-calc-next class="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white"></span>'
		. '<span data-rb-calc-note class="text-sm text-gray-500 dark:text-gray-400 italic mt-1 leading-snug"></span></div>'
		. '<div data-rb-calc-over hidden class="bg-red-500/10 border border-red-500/20 p-4 rounded-xl flex items-start gap-3 mt-4 text-red-600 dark:text-red-400">' . riverton_icon( 'shield-alert', 'w-5 h-5 flex-shrink-0 mt-0.5' ) . '<p class="text-sm" data-rb-calc-over-text></p></div>'
		. '</div></div></div>'
		. '<div class="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">'
		. '<div class="bg-gray-50 dark:bg-[#111]/80 border border-gray-200 dark:border-[#2a2a2a] p-5 rounded-xl flex items-start gap-4 transition-colors duration-300">' . riverton_icon( 'triangle-alert', 'w-6 h-6 text-yellow-500 flex-shrink-0 mt-1' )
		. '<p class="text-gray-600 dark:text-gray-300 text-sm leading-relaxed"><strong>Consecutive Rule Note:</strong> This tool cannot enforce "no pitching 3 consecutive days" because it does not track pitch history across multiple games. Please track consecutive days pitched independently.</p></div>'
		. '<div class="bg-gray-50 dark:bg-[#111]/80 border border-gray-200 dark:border-[#2a2a2a] p-5 rounded-xl flex items-start gap-4 transition-colors duration-300">' . riverton_icon( 'info', 'w-6 h-6 text-blue-500 flex-shrink-0 mt-1' )
		. '<p class="text-gray-600 dark:text-gray-300 text-sm leading-relaxed"><strong>Rest Days Definition:</strong> "Rest Days" means full calendar days with no pitching. <br><em>Example:</em> If a player pitches Monday and needs 1 day rest, their next eligible date is Wednesday.</p></div>'
		. '</div></div></div>';
}

function riverton_render_pitch_table( $a ) {
	$th   = 'py-3 px-4 font-bold text-gray-500 dark:text-gray-400';
	$td   = 'py-2 px-4 text-gray-600 dark:text-gray-300 font-medium';
	$bd   = ' border-r border-gray-200 dark:border-[#2a2a2a]';
	$rows = '';
	foreach ( riverton_pitch_divisions() as $d ) {
		$max   = (int) $d['pitch_max'];
		$r0    = (int) $d['pitch_r0'];
		$r1    = (int) $d['pitch_r1'];
		$rows .= '<tr class="hover:bg-gray-50 dark:hover:bg-[#1a1a1a]/50 transition-colors"><td class="py-2 px-4 font-bold text-gray-900 dark:text-white text-left border-r border-gray-200 dark:border-[#2a2a2a] bg-riverton-purple/5 dark:bg-riverton-purple/10">' . esc_html( $d['short_name'] ? $d['short_name'] : $d['title'] ) . '</td>'
			. '<td class="' . $td . $bd . '">' . $max . '</td><td class="' . $td . $bd . '">1-' . $r0 . '</td><td class="' . $td . $bd . '">' . ( $r0 + 1 ) . '-' . $r1 . '</td><td class="' . $td . '">' . ( $r1 + 1 ) . '+</td></tr>';
	}
	return '<div class="' . riverton_cls( $a, 'mt-4 overflow-x-auto border border-gray-200 dark:border-[#2a2a2a] rounded-xl bg-white dark:bg-[#151515] shadow-sm' ) . '"><table class="w-full text-center border-collapse whitespace-nowrap"><thead><tr class="bg-gray-50 dark:bg-[#111] border-b border-gray-200 dark:border-[#2a2a2a]">'
		. '<th class="py-3 px-4 font-bold text-gray-900 dark:text-white border-r border-gray-200 dark:border-[#2a2a2a] text-left">Age Division</th><th class="' . $th . $bd . '">Daily Max</th><th class="' . $th . $bd . '">0 Days Rest</th><th class="' . $th . $bd . '">1 Days Rest</th><th class="' . $th . '">2 Days Rest</th></tr></thead>'
		. '<tbody class="divide-y divide-gray-200 dark:divide-[#2a2a2a]">' . $rows . '</tbody></table></div>';
}

function riverton_matrix_cell( $v ) {
	$l = strtolower( trim( $v ) );
	if ( in_array( $l, array( 'yes', 'y', 'true' ), true ) ) {
		return '<span class="sr-only">Yes</span>' . riverton_icon( 'check', 'w-6 h-6 text-green-500 mx-auto', 3 );
	}
	if ( in_array( $l, array( 'no', 'n', 'false' ), true ) ) {
		return '<span class="sr-only">No</span>' . riverton_icon( 'x', 'w-6 h-6 text-[#ef4444] mx-auto', 3 );
	}
	return '<span class="text-gray-900 dark:text-white text-center block font-medium">' . esc_html( $v ) . '</span>';
}

function riverton_render_division_matrix( $a ) {
	$cols = array( 'bases' => 'Bases', 'mound' => 'Mound', 'innings' => 'Innings', 'runs' => 'Runs', 'drop3' => 'Drop 3rd', 'lead' => 'Lead Offs', 'balks' => 'Balks', 'slash' => 'Slash', 'speed_up' => 'Speed Up', 'metal' => 'Metal Cleats' );
	$rows = array_values( array_filter( riverton_items( 'rb_division' ), fn( $d ) => '' !== $d['bases'] ) );
	$head = '';
	foreach ( $cols as $label ) {
		$head .= '<th class="py-3 px-1 font-bold text-gray-500 dark:text-gray-400 leading-tight align-middle">' . esc_html( $label ) . '</th>';
	}
	$body  = '';
	$cards = '';
	foreach ( $rows as $d ) {
		$name  = esc_html( $d['short_name'] ? $d['short_name'] : $d['title'] );
		$cells = '';
		$dl    = '';
		foreach ( $cols as $key => $label ) {
			$cells .= '<td class="py-3 px-1 text-gray-600 dark:text-gray-300 whitespace-nowrap">' . riverton_matrix_cell( $d[ $key ] ) . '</td>';
			$dl    .= '<div class="flex items-center justify-between gap-2"><dt class="text-gray-500 dark:text-gray-400">' . esc_html( $label ) . '</dt><dd class="font-medium text-gray-900 dark:text-white">' . riverton_matrix_cell( $d[ $key ] ) . '</dd></div>';
		}
		$body  .= '<tr data-rb-row class="hover:bg-gray-50 dark:hover:bg-[#1a1a1a]/50 transition-colors"><td class="py-3 px-1 font-bold text-gray-900 dark:text-white border-r border-gray-200 dark:border-[#2a2a2a] bg-riverton-purple/5 dark:bg-riverton-purple/10">' . $name . '</td>' . $cells . '</tr>';
		$cards .= '<div data-rb-row class="border border-gray-200 dark:border-[#2a2a2a] rounded-xl bg-white dark:bg-[#151515] shadow-sm overflow-hidden"><div class="px-4 py-2 font-bold text-gray-900 dark:text-white bg-riverton-purple/5 dark:bg-riverton-purple/10 border-b border-gray-200 dark:border-[#2a2a2a]">' . $name . '</div><dl class="grid grid-cols-2 gap-x-4 gap-y-2 px-4 py-3 text-sm">' . $dl . '</dl></div>';
	}
	return '<div class="' . riverton_cls( $a, 'mt-4' ) . '"><div class="hidden lg:block border border-gray-200 dark:border-[#2a2a2a] rounded-xl bg-white dark:bg-[#151515] shadow-sm overflow-hidden"><table class="w-full table-fixed text-center border-collapse text-sm"><thead><tr class="bg-gray-50 dark:bg-[#111] border-b border-gray-200 dark:border-[#2a2a2a]"><th class="w-[11%] py-3 px-1 font-bold text-gray-900 dark:text-white border-r border-gray-200 dark:border-[#2a2a2a]">Division</th>' . $head . '</tr></thead>'
		. '<tbody class="divide-y divide-gray-200 dark:divide-[#2a2a2a]">' . $body . '</tbody></table></div><div class="lg:hidden grid gap-4">' . $cards . '</div></div>';
}
